/** Article text. Format: see src/lib/article.ts */
export default `Every useful agent eventually needs to reach something real: a database, a CRM, a calendar, an internal API. The Model Context Protocol gives that connection one shape, so a tool built once works across many clients.

Anthropic released MCP in November 2024. Since December 2025 it has lived at the Linux Foundation, under the Agentic AI Foundation. And with the [2026-07-28 specification](https://blog.modelcontextprotocol.io/posts/2026-07-28/) it went through its largest change so far. If you learned MCP before that date, some of what you know is now out of date.

## What is MCP in simple terms?

MCP is an agreement between two sides. A **client** is the app where the model runs: a chat app, an IDE or your own agent. A **server** sits in front of a system and says what it offers. It is often compared to USB-C: one plug instead of a different cable for each device.

A server can offer three things:

- **Tools:** actions the model may call, such as "create invoice" or "search orders".
- **Resources:** data the client can read, such as a file or a record.
- **Prompts:** ready-made instructions a user can pick.

In practice, tools do most of the work, and tool design decides whether the agent succeeds.

## What changed in the 2026-07-28 specification?

The short version: MCP became stateless. The main points for someone who runs a server are these:

- **No handshake and no session header.** The initialize step and the Mcp-Session-Id header are gone. Each request describes itself, so any server instance can answer it behind a normal load balancer.
- **New headers for routing.** Requests carry Mcp-Method and Mcp-Name, so a gateway can route, meter and authorize without reading the body.
- **Questions back to the user work differently.** Instead of holding a stream open, the server answers that input is required, and the client retries with the answer.
- **Lists can be cached.** Tool and resource lists carry a lifetime.
- **Some features are on the way out.** Roots, Sampling, Logging and the old HTTP+SSE transport are deprecated. They keep working for at least twelve months.

If your server stored something per session, the new pattern is to return an explicit handle from one tool and accept it as an argument in the next. That is easier to debug too, because the state is visible in the call.

## How do you design tools an agent can use?

A person can skim a messy API and guess. An agent reads your names and descriptions literally. The best mental model is a new colleague who is smart, fast and has no context.

### Build for the job, not for the endpoint

Wrapping every REST endpoint as a tool is the most common mistake. The agent then needs five calls and three IDs to do one thing. [Anthropic's advice on writing tools](https://anthropic.com/engineering/writing-tools-for-agents) is to combine steps that always go together, and to offer search instead of "list everything".

~~~ts
server.registerTool(
  "orders_search",
  {
    description:
      "Find orders by customer name, email or order number. " +
      "Returns up to 10 matches, newest first. " +
      "Use this before orders_refund to get the order_number.",
    inputSchema: {
      query: z.string().min(2).describe("Name, email or order number"),
      status: z.enum(["open", "shipped", "refunded"]).optional(),
    },
    annotations: { readOnlyHint: true },
  },
  async ({ query, status }) => {
    const rows = await orders.search({ query, status, limit: 10 });
    if (rows.length === 0) {
      return text("No orders match. Try the email address or a shorter part of the name.");
    }
    return text(rows.map((o) => o.number + " | " + o.customer + " | " + o.status).join("\\n"));
  },
);
~~~

Four things in that example do the heavy lifting:

- The name starts with the area, so related tools sit together.
- The description says what comes back and which tool comes next.
- The result is short and readable, not a dump of the database row.
- The empty result tells the agent what to try instead.

### Make errors useful

"Error 400" ends the attempt. "start_date must be YYYY-MM-DD, you sent 12/03/26" lets the agent fix its own call. Treat every error message as an instruction for the next try.

### Watch the size of the answer

Everything a tool returns takes space in the model's context. Set limits, support paging or filters, and leave out fields nobody reads. A smaller answer is cheaper, and it is also more accurate.

## Do you need MCP at all?

Not always. If you have one agent, one codebase and three functions, plain function calling is simpler. MCP earns its place when:

- More than one client should use the same tools, for example your product, your IDE and a chat app.
- A different team owns the system behind the tools.
- You want one place for access control and logs.

Start inside your own walls. When you control both the server and the client, you can build for what that client supports. Public servers have to work with every client, and support for newer features differs between them.

## How do you keep an MCP server safe?

An MCP server is a door into your systems, opened by something that reads untrusted text. An email, a ticket or a web page can contain instructions aimed at your agent. Assume that will happen, and design for it:

1. **Act as the user, not as an admin.** Use credentials scoped to the person, so the agent can never see more than they can.
2. **Start with read-only tools.** Add write tools once the reading works and you have watched real use.
3. **Put a person in front of anything that is hard to undo.** Payments, deletes and messages to customers need a confirmation.
4. **Check permissions on the server.** A description that says "only for managers" is a hint, not a control.
5. **Log every call** with the user, the tool, the arguments and the result.
6. **Review third-party servers like any dependency.** Installing one gives it a seat inside your agent.

> The hard part is rarely the protocol. It is deciding what the agent should see and what it should be allowed to do.

## The takeaway

Pick one workflow that people repeat every day, build two or three tools around it, and watch what the agent does with them. The transcripts will tell you which description is unclear and which tool is missing. The protocol will keep changing, but that work keeps its value.
`;
