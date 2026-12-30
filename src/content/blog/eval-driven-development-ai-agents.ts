/** Article text. Format: see src/lib/article.ts */
export default `An agent can fail while everything looks healthy: the code compiles, the API returns 200, and the answer is wrong. Evals catch that before your users do.

Most teams are still early. [Gartner expects](https://www.gartner.com/en/newsroom/press-releases/2026-11-18-gartner-identifies-the-top-strategic-technology-trends-in-software-engineering-for-2026-and-beyond) eval-driven development to grow from less than 20% of software engineering teams in 2026 to 70% by 2028. As soon as an agent does something that matters, somebody asks how you know it still works after the last prompt change.

## What is eval-driven development?

It means you write the evaluation before, or together with, the agent behavior, and you let the score decide whether a change ships. It is test-driven development for systems whose output is not the same twice.

A few words are worth fixing first. [Anthropic's guide to agent evals](https://anthropic.com/engineering/demystifying-evals-for-ai-agents) uses these, and they are a good shared vocabulary:

- **Task:** one case with a defined input and a definition of success.
- **Trial:** one attempt at that task. You run several, because results vary.
- **Grader:** the logic that scores some part of the result.
- **Transcript:** the full record of what the agent said, called and received.
- **Outcome:** the real state at the end. If the agent says "I booked it", the outcome is whether the booking exists in the database.

The outcome matters most, because an agent can say the right thing and do nothing.

::draw said-done

## How is an eval different from a unit test?

| | Unit test | Eval |
|---|---|---|
| Input | Fixed | Realistic, often messy |
| Expected result | One exact value | Any result that meets the criteria |
| Runs | Once is enough | Several trials per task |
| Result | Pass or fail | A rate you track over time |
| Protects | The code around the model | The model's decisions |

You need both. If a tool has a bug, a unit test should find it in milliseconds. Do not spend model calls to discover that a date parser is broken.

## How many test cases do you need to start?

Anthropic suggests starting with 20 to 50 simple tasks drawn from real failures, and warns against waiting until you have hundreds.

Good places to find them:

- Support messages where the agent gave a wrong or useless answer.
- The manual checks you already do before a release.
- Requests the agent should refuse or hand to a person.
- The awkward ones: missing data, two people with the same name, a date like "next Friday".

Include cases in both directions. If you only test that the agent searches when it should, you will end up with an agent that searches every time.

## A small eval you can write today

You do not need a framework for the first version. A list of cases, a loop and a few checks will do:

~~~ts
type Case = {
  name: string;
  input: string;
  check: (r: RunResult) => boolean;
};

const cases: Case[] = [
  {
    name: "books the slot the user asked for",
    input: "Book a cleaning for Sara on 12 March at 10:00",
    // look at the database, not at what the agent said
    check: (r) => r.db.bookings.some((b) => b.at === "2026-03-12T10:00" && b.name === "Sara"),
  },
  {
    name: "asks when the date is missing",
    input: "Book a cleaning for Sara",
    check: (r) => r.db.bookings.length === 0 && r.reply.includes("?"),
  },
];

for (const c of cases) {
  const results = await Promise.all(Array.from({ length: 5 }, () => runAgent(c.input)));
  const passed = results.filter(c.check).length;
  console.log(c.name, passed + "/5");
}
~~~

Each trial needs a clean environment. If trial two can see the booking from trial one, the numbers mean nothing.

## Which grader should you use?

Start with the cheapest grader that can judge the case.

1. **Code.** Did the record get created? Was the right tool called with valid arguments? Is the JSON valid? Code graders are fast, cheap and repeatable.
2. **A model.** Useful for tone, completeness or whether an answer is supported by its sources. Give it a clear rubric, ask one question at a time, and compare its grades with your own on a sample.
3. **A person.** Slow and expensive, and still the reference. Use people to calibrate the model grader and to look at the cases that matter most.

Grade the result and leave the path open. If you insist on one exact order of tool calls, you will fail an agent that found a better way.

## One pass is not enough: pass@k and pass^k

Because runs vary, a single green result says little. Two numbers help:

- **pass@k** is the chance that at least one of k attempts succeeds. It fits work where a person picks the best draft.
- **pass^k** is the chance that all k attempts succeed. It fits anything customer-facing, where every run has to work.

An agent that succeeds 75% of the time will pass three times in a row only about 42% of the time. Your users notice the second number.

::draw three-in-a-row

## Where evals fit in the release process

Keep two sets:

- **Capability evals** cover what the agent cannot do reliably yet. A low score is fine. It shows where to work.
- **Regression evals** cover what already works. The score should stay close to 100%, and a drop blocks the release.

When a capability eval becomes reliable, move it to the regression set. Then run that set on every change to a prompt, a [tool description](/blog/mcp-connecting-agents-to-real-systems) or a model version, the way CI runs tests on every commit.

::draw two-sets

## Common mistakes

- **Trusting the score without reading transcripts.** A failing case is sometimes a broken grader, and a passing one is sometimes luck. Read both.
- **Tasks with an unclear answer.** If two people on your team disagree on what is correct, the agent cannot win.
- **Optimizing for the eval set.** Keep some cases hidden and add new real failures every week.
- **Waiting for the perfect tool.** Your cases will work in any framework, so write them first.

## What to do this week

Write down twenty cases from real use, run them once, and save the score. Run them again after your next prompt change. If the score drops, you find out before your users do.
`;
