/** Article text. Format: see src/lib/article.ts */
export default `Live updates are easy to demo with one server and a few users. They get harder with a second server, dropped connections and slow background work.

A reliable real-time stack usually has three parts: a socket layer that pushes updates, a shared layer that keeps several server instances in sync, and a job queue so slow work never blocks a response. In Node.js, Socket.IO, Redis and BullMQ cover these three well. This is how I put them together, and where they tend to break.

## How do Socket.IO, Redis and BullMQ work together?

Follow one event through the system. A user places a bid in a live auction:

1. The bid arrives as a normal API request. The server validates it and saves it in PostgreSQL, inside a transaction.
2. After the commit, the server emits one small event to the room of that auction.
3. Redis carries the event to every other server instance, and each one passes it to its own connected users.
4. Slow work, such as emails and invoices, goes to a BullMQ queue and runs in a separate worker.

::draw one-bid

The database holds the real state. The socket only tells people that something changed, and the queue does the slow work. Many real-time bugs come from mixing these up.

## Keep the socket layer small

Socket.IO handles connections, reconnection and rooms. You decide what goes through it.

- **Send to rooms.** One room per auction, chat or order.
- **Send only what changed.** The new price and the bid count are enough.
- **Join rooms on the server, after a permission check.** Never let the client name any room it likes.
- **Write through your API, listen through the socket.** Validation, rate limits and error handling already exist there.

~~~ts
io.use(async (socket, next) => {
  const user = await verifyToken(socket.handshake.auth.token);
  if (!user) return next(new Error("unauthorized"));
  socket.data.userId = user.id;
  next();
});

io.on("connection", (socket) => {
  socket.on("auction:join", async (auctionId: string, reply) => {
    const allowed = await canView(socket.data.userId, auctionId);
    if (!allowed) return reply({ ok: false });
    await socket.join("auction:" + auctionId);
    // send the current state, so the client starts with fresh data
    reply({ ok: true, state: await getAuctionState(auctionId) });
  });
});
~~~

## What happens when you add a second server?

With one server, everything lives in memory and works. With two, half your users stop seeing half the events, because each instance only knows its own connections. An adapter fixes that by passing events between instances through Redis.

::draw second-server

Socket.IO has two Redis adapters, and the choice matters:

| | Redis adapter (Pub/Sub) | Redis Streams adapter |
|---|---|---|
| How events travel | Published to channels | Written to a stream |
| Short Redis outage | Events in that window are lost | Resumes without losing packets |
| Connection state recovery | Not supported | Supported |

The [Socket.IO docs](https://socket.io/docs/v4/redis-streams-adapter/) list these differences. For a new project I would choose Streams.

You still need sticky sessions on the load balancer when HTTP long-polling is enabled. Without them, requests from the same client reach servers that do not know its session, and you see HTTP 400 errors that look random.

## What about users who lose their connection?

Phones change networks, laptops sleep, trains enter tunnels. [Connection state recovery](https://socket.io/docs/v4/connection-state-recovery/) can restore a short gap: the client gets back its ID, its rooms and the events it missed.

~~~ts
const io = new Server(httpServer, {
  adapter: createAdapter(redisClient),
  connectionStateRecovery: { maxDisconnectionDuration: 2 * 60 * 1000 },
});

io.on("connection", (socket) => {
  if (!socket.recovered) {
    // a new or expired session: the client should load fresh state
    socket.emit("sync:required");
  }
});
~~~

The docs are clear that recovery will not always succeed. So build the full path first: on every connect, the client can fetch the current state from the API. Then recovery only saves a request, and your data does not depend on it.

A sequence number on each event makes this simple. If the client holds number 41 and receives 43, it knows that something is missing and asks for the state again.

## Move slow work to BullMQ

Anything that can fail, takes more than a moment, or talks to another company's server belongs in a queue: emails, PDFs, payment webhooks, image processing, syncs.

~~~ts
await receiptQueue.add(
  "send-receipt",
  { orderId: order.id },
  {
    jobId: "receipt-" + order.id, // the same order cannot be queued twice
    attempts: 5,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 1000,
    removeOnFail: false,
  },
);
~~~

### Make every job safe to run twice

A worker can crash after sending the email and before marking the job as done. The job will then run again. Design for that: store a "receipt sent" record with a unique key, or pass an idempotency key to the payment provider. No queue gives you "exactly once" for free.

### Settings that matter in production

From the [BullMQ production guide](https://docs.bullmq.io/guide/going-to-production), and worth checking before launch:

- **Set maxmemory-policy to noeviction in Redis.** With any other policy, Redis may delete queue data when memory runs low. This is a good reason to keep the queue and the cache in separate Redis instances.
- **Turn on persistence (AOF).** One write per second is usually enough.
- **Set maxRetriesPerRequest to null for workers,** so they wait for Redis to come back.
- **Close workers gracefully** on SIGTERM, so a deploy does not leave jobs half done.
- **Keep sensitive data out of the job.** Store the ID and load the record in the worker.

## How do you handle two bids at the same moment?

In the database. Two bids in the same millisecond may land on two different servers, and the database is the one place both of them go through.

::draw two-bids

~~~sql
UPDATE auctions
SET current_price = $1, highest_bidder = $2, version = version + 1
WHERE id = $3 AND current_price < $1 AND ends_at > now()
RETURNING current_price, version;
~~~

If the update returns a row, the bid won, and you emit the event with that version number. If it returns nothing, someone was faster, and you tell the user so. [BikeBid](/projects/bikebid-realtime-auction), my open-source auction project, protects the same moment with row locks and idempotent bids.

## What should you measure?

- Connected clients per instance, and how many reconnect per minute.
- Time from the database commit to the event arriving in the browser.
- Waiting jobs per queue, and the age of the oldest one.
- Failed jobs, with an alert.

## In which order should you build it?

Build the version without sockets first: save the bid, return the new state, load it again on refresh. Then add the events, the Redis adapter and the queue, one at a time. Each step should work before the next one starts.
`;
