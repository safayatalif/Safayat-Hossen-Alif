/** Article text. Format: see src/lib/article.ts */
export default `Real-time features feel like magic to users and like a scaling problem to engineers. The trick is to keep the live layer thin and push the heavy work off the request path.

A reliable real-time stack usually has three parts: a socket layer that pushes updates, a shared layer that keeps several server instances in sync, and a job queue so slow work never blocks a response. In Node.js, Socket.IO, Redis and BullMQ cover these three well. This is how I put them together, and where they tend to break.

## How do Socket.IO, Redis and BullMQ work together?

Follow one event through the system. A user places a bid in a live auction:

1. The bid arrives as a normal API request. The server validates it and saves it in PostgreSQL, inside a transaction.
2. After the commit, the server emits one small event to the room of that auction.
3. Redis carries the event to every other server instance, and each one passes it to its own connected users.
4. Slow work, such as emails and invoices, goes to a BullMQ queue and runs in a separate worker.

The database is the truth, the socket is the messenger, and the queue is the back office. Most real-time bugs come from mixing up those roles.

## Keep the socket layer small

Socket.IO handles connections, reconnection and rooms. The discipline is in what you send.

- **Send to rooms, not to everyone.** One room per auction, chat or order.
- **Send changes, not whole objects.** The new price and the bid count are enough.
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
    // send the current state, so the client starts from the truth
    reply({ ok: true, state: await getAuctionState(auctionId) });
  });
});
~~~

## What happens when you add a second server?

With one server, everything lives in memory and works. With two, half your users stop seeing half the events, because each instance only knows its own connections. An adapter fixes that by passing events between instances through Redis.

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

The docs are clear that recovery will not always succeed. So build the full path first: on every connect, the client can fetch the current state from the API. Then recovery is an optimization and not something your data depends on.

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

A worker can crash after sending the email and before marking the job as done. The job will then run again. Design for that: store a "receipt sent" record with a unique key, or pass an idempotency key to the payment provider. "Exactly once" is something you build, not something a queue gives you.

### Settings that matter in production

From the [BullMQ production guide](https://docs.bullmq.io/guide/going-to-production), and worth checking before launch:

- **Set maxmemory-policy to noeviction in Redis.** With any other policy, Redis may delete queue data when memory runs low. This is a good reason to keep the queue and the cache in separate Redis instances.
- **Turn on persistence (AOF).** One write per second is usually enough.
- **Set maxRetriesPerRequest to null for workers,** so they wait for Redis to come back.
- **Close workers gracefully** on SIGTERM, so a deploy does not leave jobs half done.
- **Keep sensitive data out of the job.** Store the ID and load the record in the worker.

## How do you handle two bids at the same moment?

Not in the socket layer. Two bids in the same millisecond may land on two different servers, so the decision has to happen where there is only one truth: the database.

~~~sql
UPDATE auctions
SET current_price = $1, highest_bidder = $2, version = version + 1
WHERE id = $3 AND current_price < $1 AND ends_at > now()
RETURNING current_price, version;
~~~

If the update returns a row, the bid won, and you emit the event with that version number. If it returns nothing, someone was faster, and the user gets an honest answer. [BikeBid](/projects/bikebid-realtime-auction), my open-source auction project, protects the same moment with row locks and idempotent bids.

## What should you measure?

- Connected clients per instance, and how many reconnect per minute.
- Time from the database commit to the event arriving in the browser.
- Waiting jobs per queue, and the age of the oldest one.
- Failed jobs, with an alert. A quiet queue is not always a healthy one.

> A queue that nobody watches is a place where work goes to disappear.

## The takeaway

Write to the database first, send small events to specific rooms, let Redis connect the servers, and give slow work to a queue. Keep those roles apart, and going from one server to ten becomes a configuration change instead of a rewrite.
`;
