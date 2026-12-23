/** Article text. Format: see src/lib/article.ts */
export default `A full-stack TypeScript codebase is a gift: one language and shared types from the database to the button. But it only pays off if the two halves help each other instead of drifting apart.

This is the structure I use for products with a Next.js frontend and a NestJS API. It is not the only way. It is one that stays understandable when the second and the tenth developer join.

## What is the best folder structure for NestJS and Next.js?

One repository, two apps, and a few small shared packages:

~~~text
apps/
  web/            Next.js: pages, components, forms
  api/            NestJS: modules, jobs, webhooks
packages/
  contracts/      Zod schemas and the types made from them
  db/             Prisma schema, client, migrations
  ui/             shared components
  config/         tsconfig, lint rules
turbo.json
pnpm-workspace.yaml
~~~

The rule that keeps it healthy: apps may import packages, packages never import apps, and the two apps never import each other. If web needs something from api, it goes through the contract.

You do not always need two apps. If the only consumer of your API is your own website, Next.js with server actions may be enough. A separate NestJS API earns its place when you have a mobile app or partner API, long-running jobs, webhooks, or business rules that should outlive the frontend.

## Group by feature, not by layer

A folder called "services" with sixty files tells a new developer nothing. A folder called "invoices" tells them where to look.

~~~text
apps/api/src/modules/invoices/
  invoices.module.ts
  invoices.controller.ts     HTTP only: parse, call, return
  invoices.service.ts        the rules
  invoices.repository.ts     the queries
  invoices.service.spec.ts
~~~

[NestJS modules](https://docs.nestjs.com/modules) support this directly. A module hides its providers by default, and other modules only see what you export. Use that. If orders needs invoices, it imports the module and calls the exported service. It does not reach into the invoice tables.

Keep controllers thin. A controller that contains an if statement about discounts is a business rule in the wrong place, and the background job that needs the same rule will end up copying it.

## How do you share types between backend and frontend?

Share the schema, not only the type. A TypeScript type disappears at runtime, so it cannot protect you from bad input. A Zod schema gives you both:

~~~ts
// packages/contracts/src/invoice.ts
import { z } from "zod";

export const createInvoice = z.object({
  customerId: z.string().uuid(),
  dueDate: z.string().date(),
  lines: z
    .array(
      z.object({
        title: z.string().min(1).max(200),
        quantity: z.number().int().positive(),
        unitPriceCents: z.number().int().nonnegative(),
      }),
    )
    .min(1),
});

export type CreateInvoice = z.infer<typeof createInvoice>;
~~~

The API validates the request with it, and the form validates with the same object:

~~~ts
// apps/api: a small pipe is all NestJS needs
@Post()
create(@Body(new ZodPipe(createInvoice)) body: CreateInvoice) {
  return this.invoices.create(body);
}
~~~

Rename a field in the contract, and both apps fail to compile until they agree again. That is the whole benefit in one sentence.

### Do not share database types

It is tempting to send the Prisma model straight to the browser. Then every new column becomes public, including the ones that should stay private, and every schema change can break the frontend. Define what the API returns, and map to it.

## One shape for errors

If each endpoint fails in its own way, every form needs its own error handling. Agree on one shape early:

~~~ts
export type ApiError = {
  code: "VALIDATION" | "NOT_FOUND" | "FORBIDDEN" | "CONFLICT" | "INTERNAL";
  message: string;                    // safe to show to a user
  fields?: Record<string, string>;    // for forms
  requestId: string;                  // for support and logs
};
~~~

One [exception filter](https://docs.nestjs.com/exception-filters) in NestJS turns every thrown error into this shape. One fetch wrapper in Next.js reads it. After that, a new form gets field errors for free.

## Where should data fetching live in Next.js?

- **Server components read.** They call the API on the server, so tokens never reach the browser.
- **Client components interact.** Filters, forms and anything that reacts to a click.
- **One small API client.** It adds the auth header, sets a timeout and parses errors. No raw fetch calls spread across pages.

~~~ts
// apps/web/src/lib/api.ts
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(env.API_URL + path, {
    ...init,
    headers: { "content-type": "application/json", ...(await authHeader()), ...init?.headers },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new ApiRequestError(await res.json());
  return res.json() as Promise<T>;
}
~~~

## Should shared packages be compiled?

Start without a build step. Turborepo calls these [just-in-time packages](https://turborepo.dev/docs/core-concepts/internal-packages): the package exports its TypeScript source, and the app that uses it compiles it. There is less to configure and nothing to rebuild while you work.

The cost is that Turborepo cannot cache a build that does not exist, and every consumer must be able to handle TypeScript. Next.js can. A NestJS app compiled with plain tsc often cannot, so contracts and db are usually the first packages worth compiling.

## Rules that a machine should enforce

Conventions survive only if something checks them:

1. **Import boundaries** in the linter, so web cannot import from api.
2. **Environment variables** parsed with Zod at startup, so a missing key fails the deploy and not a customer's request.
3. **Type check, lint and tests** on every pull request, only for what changed.
4. **Migrations** reviewed like code and run as their own step in the release.

## What usually goes wrong

- **A package called "utils" or "common".** It collects everything and everyone depends on it. Name packages after what they do.
- **Circular modules.** When orders and invoices need each other, a third concept is usually missing, or one of them should listen to an event.
- **Splitting too early.** Three packages with a clear purpose beat twelve that were created just in case.
- **Two sources of truth.** The same status list in the frontend, the API and the database will differ by the end of the year.

> Good structure is not about where files live. It is about how few places you have to change.

## The takeaway

Put features in modules, put agreements in a contracts package, and let the compiler tell you when the two halves disagree. The payoff is speed: new features have an obvious home, and a backend change rarely surprises the frontend.
`;
