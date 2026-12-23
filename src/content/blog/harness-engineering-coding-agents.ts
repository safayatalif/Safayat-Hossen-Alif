/** Article text. Format: see src/lib/article.ts */
export default `A year ago the first question about any coding agent was which model it ran on. Today I care far more about what surrounds the model: the context it gets, the tools it may call, the checks its work has to pass, and the place it runs.

That surrounding setup now has a name. In November 2026 Gartner listed harness engineering among its [top strategic trends in software engineering](https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond). It predicts that by 2028, organizations with AI coding harness infrastructure will see 60% fewer post-deployment defects than those without. It is a forecast, not a measurement, but the direction is easy to believe if you work with agents every day.

## What is an AI coding harness?

A harness is everything that sits between your prompt and a merged pull request. The model writes the text. The harness decides what the model knows, what it can touch, and how it finds out that it was wrong.

I split it into four layers:

- **Context:** the rules, architecture notes and conventions the agent reads before it starts.
- **Tools:** a small set of well-described actions, such as running tests, reading a schema or opening a pull request.
- **Checks:** type checks, linters, tests and evals that every change must pass.
- **Boundaries:** a sandbox, scoped credentials and hard limits on what can reach production.

None of this is exotic. It is the same discipline we expect from human engineers, written down in a form a machine can follow.

## Why does the harness matter more than the model?

Swapping models changes the voice of the output. A good harness changes whether the output is correct.

Think about what happens after the agent writes its first draft. Without a harness, that draft goes straight to a person, who becomes the test suite. With one, the agent runs the type check, reads the error, fixes it, runs the tests, reads the failure and tries again. By the time a reviewer sees the diff, the cheap mistakes are gone and the review can be about design.

Frontier models are also getting closer to each other. When the gap between the best and the second best is small, the thing you control is the setup, and that setup keeps its value when you change models next quarter.

> An agent is only as reliable as the feedback it gets before it says it is done.

## Layer 1: Context the agent can actually use

The common mistake is to write one huge instruction file and hope. Long files go stale, and an agent that reads two thousand lines of rules has less attention left for the task.

What works better is a short entry file that points to deeper documents:

~~~md
# AGENTS.md
- Stack: Next.js, NestJS, Prisma, PostgreSQL. Package manager: pnpm.
- Run \`pnpm check\` before you finish. It must pass.
- Never edit files in \`prisma/migrations\` by hand.
- Money is stored in cents as integers. See docs/billing.md.
- Tenant rules live in docs/tenancy.md. Read it before touching queries.
~~~

Every line there earns its place. It names a command, a boundary or a fact the agent could not guess from the code. "Write clean code" does not belong, because it changes nothing.

Three habits keep this file healthy:

1. When an agent makes the same mistake twice, add one line that would have prevented it.
2. When a rule can be enforced by a linter or a type, move it there and delete the line.
3. Review the file in pull requests like any other code.

## Layer 2: Fewer tools, described better

Agents choose tools from their names and descriptions. Ten overlapping tools make that choice harder, not easier. [Anthropic's guidance on tool design](https://anthropic.com/engineering/writing-tools-for-agents) says the same: start with a few well-scoped tools for high-impact work, and return the information the agent needs next instead of raw records.

For a typical web product, I would start with these:

- One command that runs the full check, so there is no question about what "tests pass" means.
- Read access to the database schema, not to production data.
- A way to start the app and look at a page.
- The ability to open a draft pull request, but not to merge it.

## Layer 3: Checks that answer in seconds

The speed of your feedback decides how many times the agent can correct itself. A test suite that takes twenty minutes gives it one chance. A focused check that takes twenty seconds gives it many.

| Check | What it catches | When it should run |
|---|---|---|
| Type check | Wrong shapes, missing fields, renamed props | After every edit |
| Linter with custom rules | Broken conventions, forbidden imports | After every edit |
| Unit and integration tests | Wrong behaviour | Before the agent finishes |
| Database migration dry run | Unsafe schema changes | When the schema changes |
| End-to-end test of the main flow | A page that builds but does not work | Before merge |

The error message matters as much as the check. "Import from the data layer is not allowed here, use the service in modules/billing" teaches the agent the fix. A bare rule name does not.

## Layer 4: Boundaries you do not have to think about

An agent with a shell can do anything the shell can do. So the safe default is a place where a mistake costs nothing: a container or a cloud sandbox, a throwaway database with seed data, and credentials that only work there.

Gartner expects this to become normal as well. It predicts that by 2030, 70% of enterprises will sandbox agentic development workflows before production, up from 10% in 2026.

My short list of limits:

- No production credentials in the agent's environment, ever.
- Network access limited to what the task needs.
- Merging and deploying stay with a person, or with CI after a person approved.
- Every action leaves a log you can read later.

## How do you start with an existing codebase?

You do not need a platform team. In a normal product repo, this order gives the most value for the least work:

1. **Make one check command.** Types, lint and tests behind a single script. This helps your human teammates on the same day.
2. **Write the entry file.** Ten to twenty lines: stack, commands, what never to touch, where the deeper docs are.
3. **Give the agent its own environment.** A container with a seeded database is enough.
4. **Pick small, checkable tasks first.** A bug with a failing test is ideal, because "done" is not a matter of opinion.
5. **Write down each failure.** Decide whether it needs a rule, a check or a clearer task, and add that.

After a few weeks the harness is a record of every lesson the team learned, and it applies to every future task.

## What a harness does not solve

It does not choose the right thing to build. It does not turn a vague ticket into a clear one. And green checks are not proof: an agent can write a test that agrees with its own mistake. So read the diff, and read the tests first.

Review the diff, not the chat. The pull request is still the unit of trust, whoever wrote it.

## The takeaway

If your agent results are disappointing, resist the urge to switch models first. Ask what the agent could not see, could not run or was never told. Fix that, and the next model you try will be better too.
`;
