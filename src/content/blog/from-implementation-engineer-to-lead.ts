/** Article text. Format: see src/lib/article.ts */
export default `I started close to the user. As a Software Implementation Engineer I rolled out a hospital ERP across five hospitals, covering everything from outpatient desks to HR, and trained the staff who had to use it.

Today I lead software delivery. The path went from implementation, to software engineer, to Software Engineer L2, to lead. This article is about what changes along that path, what stays the same, and what I would tell someone who wants to make the same move.

## What does a software implementation engineer do?

An implementation engineer takes finished software and makes it part of someone's working day. In a hospital that means setting up departments and roles, moving data, connecting systems, training staff, and being there when something does not fit.

It is sometimes seen as a step below development. I think it is one of the best places to start, because it shows you the part that many developers never see: the moment after the release.

## What the hospital floor teaches you

**Software is judged by the workflow, not by the code.** Nobody at a billing counter cares how elegant the query is. They care whether the queue moves.

**People do not read, they reach.** If the button is not where the hand expects it, the feature does not exist. Training can cover for a confusing screen for a while, but not forever.

**The exception is the normal case.** The patient without an ID, the bill that needs a correction, the doctor who covers two departments. A system that only handles the clean path does not survive a normal day.

**Trust is slow to build and quick to lose.** One wrong total, and people start checking every number by hand.

These lessons belong in every design discussion. "Users will never do that" is a sentence worth checking with someone who has watched them work.

## What changes when you move into development?

You need depth. Knowing what the system should do is different from knowing why it is slow, how a transaction protects a payment, or what happens when two people edit the same record.

Three habits close that gap:

- **Reading existing code with a question in mind.** Not "how does this module work", but "what happens when a bill is cancelled".
- **Fixing bugs before building features.** Bugs take you to the parts nobody explains.
- **Asking why in reviews.** One comment you understand is worth more than ten you simply apply.

The field experience does not become less useful. It is what lets you say "we do not need this" with confidence.

## What actually changes when you become a lead?

The work moves from your keyboard to everything around it.

| As an engineer | As a lead |
|---|---|
| Your task is done | The product is moving |
| You solve the problem | You make sure it is the right problem |
| You write good code | The team ships good code without you in every file |
| You ask when you are blocked | You notice who is blocked |
| You give an estimate | Other people plan around it |

### Breaking down vague requests

"We need a customer portal" is not a task. A large part of leading is turning a sentence like that into pieces that one person can finish in a few days, in an order that shows something useful early. If a piece cannot be explained in two sentences, it is not ready.

### Reviews as teaching

A review has two goals: protect the product, and help the author get better. It helps to keep the two apart. "This will break when the list is empty" must be fixed. "I would name this differently" is a suggestion, and it should say so.

### Saying no with a reason

Every yes takes time from something else. "Yes, and then the payment work moves to next week. Which one matters more?" is a better answer than a silent yes and a late delivery.

### Writing things down

Decisions made in a call are gone by the next week. A few lines about what we chose, and what we decided against, save the same discussion three months later.

## What stays the same

The through-line is simple: understand the real problem, then build the simplest reliable thing that solves it. That is true for a hospital rollout, and it is true for a multi-tenant product.

Writing code stays part of the job too. A lead who never touches the codebase slowly loses the ability to judge how hard something is. The trick is to choose work that does not block other people when a meeting gets in the way.

> The best technical decision is the one the user never has to think about.

## How can you move from implementation or support to development?

1. **Use what you know.** You understand the users and the failures. Offer to fix the bug you have explained to customers ten times.
2. **Learn one stack properly.** One language, one framework, one database. Depth in one place carries over to the next.
3. **Build something complete.** Login, data, errors, deployment. A small finished product teaches more than five tutorials.
4. **Ask for reviews and read other people's.** It is the fastest feedback you will get.
5. **Keep talking to users.** It is your advantage, so do not trade it away for a quiet desk.

## How do you know you are ready to lead?

Not when you know everything. A better sign is that people already come to you: to check an idea, to understand an old decision, to ask what comes first. Leading usually starts before the title does.

If you want to practise, take responsibility for one small thing from start to finish. Write the plan, split the work, keep people informed, and look at the result after release. That is the job at a smaller size.

## The takeaway

Going from implementation to lead is not a change of direction. It is the same question asked from further back: does this work for the person who depends on it? Keep that question, and the title is a detail.
`;
