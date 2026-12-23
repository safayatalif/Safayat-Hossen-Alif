/** Article text. Format: see src/lib/article.ts */
export default `AI tools multiply your output when you treat them as a fast pair, not as an autopilot. The speed goes up. The bar for quality stays exactly where it was.

I use Cursor, Claude and the OpenAI APIs in my daily work, for my own code and in the products I build. This article describes the workflow around them: what I hand over, what I keep, and how to tell whether it really helps.

## Does AI make developers faster?

Often, but not by itself, and the evidence is more mixed than the headlines.

- In the [2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), 90% of nearly 5,000 technology professionals said they use AI at work, and more than 80% believed it made them more productive. 30% had little or no trust in the code it writes.
- The same report found that AI adoption goes together with higher delivery throughput, and also with lower stability.
- In a controlled study from early 2025, METR found that experienced open-source developers took 19% longer with AI. Its [follow-up from February 2026](https://metr.org/blog/2026-02-24-uplift-update/) points towards a speedup, but the authors call that data very weak evidence.

DORA's summary is the one I keep in mind: AI does not fix a team, it amplifies what is already there. With good tests and small changes, you ship more good work. Without them, you ship more problems.

## What should you hand over to AI?

I sort tasks by one question: how quickly can I tell that the result is right?

| Hand it over | Work together | Keep it yourself |
|---|---|---|
| Boilerplate and scaffolding | Refactoring with tests in place | What to build, and what to leave out |
| Test cases for clear rules | Debugging with a real error | Data model and tenant boundaries |
| Types, mappers, small scripts | Comparing two designs | Security, payments, permissions |
| Explaining unfamiliar code | Performance work with measurements | The final review |

The left column is safe because mistakes show up at once. The right column is yours because a mistake there can stay hidden for months.

## A workflow that keeps quality high

### 1. Write the task before the prompt

Two minutes of thinking save twenty minutes of correcting. A good task has a goal, limits, and a way to check the result:

~~~text
Goal: customers can download an invoice as a PDF from the order page.
Limits: use the existing pdf service. No new dependencies.
Do not change the orders API.
Edge cases: refunded order, order without a tax number.
Done when: \`pnpm check\` passes and there is a test for both edge cases.
~~~

If you cannot fill in "done when", the task is not ready for an AI tool. It is not ready for a colleague either.

### 2. Ask for a plan first

For anything larger than one file, ask the tool to describe the change before it writes code: which files, which approach, what it is unsure about. Correcting one wrong sentence in a plan is much cheaper than correcting four hundred lines.

### 3. Keep each change small

AI makes it easy to produce a pull request of two thousand lines. Nobody reviews that properly. One purpose per pull request, small enough to read in one sitting, is still the best rule we have.

### 4. Let it check itself

Give the tool one command for types, lint and tests, and ask it to run that before it stops. Most small mistakes disappear without you. I wrote more about this in [harness engineering](/blog/harness-engineering-coding-agents).

### 5. Review it like code from someone new

The code looks confident, whether it is right or wrong. I look for the same things each time:

- Does it solve the task, or something next to it?
- What happens with empty, missing or very large input?
- Is there a permission check on every new endpoint?
- Did it add a dependency, a setting or a pattern we do not need?
- Do the tests fail when I break the code on purpose?

> If you cannot explain a line, it is not ready to merge.

## Is it safe to paste code into AI tools?

Treat it like sending code to an outside company, because that is what it is.

- Know what your employer and your client allow, and which plan you use. Business plans and personal accounts can have different rules for storage and training.
- Never paste secrets, tokens, or real customer or patient data. Use made-up examples.
- Keep .env files out of the tool's reach, not only out of git.
- Check the licence and the maintenance of any package it suggests. Confirm that the package exists, because models sometimes invent names.

## What about using AI inside the product?

The same thinking applies when your users talk to a model. A demo takes a day. A feature that holds up needs more:

1. **Limits:** a maximum length, a timeout, and a budget per user.
2. **Structured output:** validate the model's answer against a schema before you use it.
3. **A fallback:** what does the user see when the model is slow or down?
4. **Evals:** a set of real cases you run after each prompt change. See [eval-driven development](/blog/eval-driven-development-ai-agents).

## How do you know it is working?

Do not count lines of code or accepted suggestions. Look at the results that mattered before AI:

- Time from starting a task to having it in production.
- How often a release needs a fix.
- How long a pull request waits for review. This one often gets worse first, because writing became faster and reading did not.
- What your team says after a month.

If the first number improves and the second gets worse, you are not faster. You are borrowing time.

## The takeaway

Give AI the work you can check quickly, keep the decisions that are expensive to undo, and hold every change to the same standard. AI removes the friction between an idea and a draft you can review. What ships is still your responsibility.
`;
