/** Article text. Format: see src/lib/article.ts */
export default `I started on the hospital floor. As a Software Implementation Engineer I rolled out a [hospital ERP](/projects/h360-hospital-erp) at multiple hospitals, covering everything from outpatient desks to HR, and trained the staff who had to use it.

Today I lead software delivery. The [path](/experience) went from implementation, to software engineer, to Software Engineer L2, to lead. This article is about what changes along that path, what stays the same, and what I would tell someone who wants to make the same move.

## What does a software implementation engineer do?

An implementation engineer takes finished software and makes it part of someone's working day. In a hospital that means setting up departments and roles, moving data, connecting systems, training staff, and being there when something does not fit.

Some people see it as a step below development. I think it is a good place to start, because you see what happens after the release.

## What the hospital floor teaches you

**Nobody sees the code.** At a billing counter, people care whether the queue moves.

**People click where they expect the button.** If it is somewhere else, the feature does not exist for them. Training can cover for a confusing screen for a while, but not forever.

**Exceptions happen every day.** A patient has no ID, a bill needs a correction, a doctor covers two departments. The system has to handle all of that before lunch.

**One wrong total costs a lot of trust.** After that, people check every number by hand.

These lessons belong in every design discussion. "Users will never do that" is a sentence worth checking with someone who has watched them work.

## What changes when you move into development?

You need depth. Knowing what the system should do is different from knowing why it is slow, how a transaction protects a payment, or what happens when two people edit the same record.

Three habits close that gap:

- **Reading existing code with a question in mind.** "What happens when a bill is cancelled?" teaches you more than "how does this module work?"
- **Fixing bugs before building features.** Bugs take you to the parts nobody explains.
- **Asking why in reviews.** One comment you understand is worth more than ten you simply apply.

The field experience stays useful. It lets you say "we do not need this" and explain why.

## What actually changes when you become a lead?

The work moves from your keyboard to everything around it.

::draw wider-circle

| As an engineer | As a lead |
|---|---|
| Your task is done | The product is moving |
| You solve the problem | You make sure it is the right problem |
| You write good code | The team ships good code without you in every file |
| You ask when you are blocked | You notice who is blocked |
| You give an estimate | Other people plan around it |

### Breaking down vague requests

"We need a customer portal" is not a task. A large part of leading is turning a sentence like that into pieces that one person can finish in a few days, in an order that shows something useful early. If a piece cannot be explained in two sentences, it is not ready.

::draw vague-request

### Reviews as teaching

A review has two goals: protect the product, and help the author get better. It helps to keep the two apart. "This will break when the list is empty" must be fixed. "I would name this differently" is a suggestion, and it should say so.

### Saying no with a reason

Every yes takes time from something else. "Yes, and then the payment work moves to next week. Which one matters more?" is a better answer than a silent yes and a late delivery.

### Writing things down

Decisions made in a call are gone by the next week. A few lines about what we chose, and what we decided against, save the same discussion three months later.

## What stays the same

You still have to understand the problem and build the simplest thing that solves it, in a hospital rollout and in a [multi-tenant product](/blog/multi-tenant-architecture-healthcare-saas).

Writing code stays part of the job too. A lead who never touches the codebase slowly loses the ability to judge how hard something is. I pick work that does not block other people when a meeting gets in the way.

## How can you move from implementation or support to development?

1. **Use what you know.** You understand the users and the failures. Offer to fix the bug you have explained to customers ten times.
2. **Learn one stack properly.** One language, one framework, one database. Depth in one place carries over to the next.
3. **Build something complete.** Login, data, errors, deployment. A small finished product teaches more than five tutorials.
4. **Ask for reviews and read other people's.** It is the fastest feedback you will get.
5. **Keep talking to users.** Most developers cannot do that as well as you can.

## How do you know you are ready to lead?

A good sign is that people already come to you: to check an idea, to understand an old decision, to ask what comes first. Leading usually starts before the title does.

If you want to practice, take responsibility for one small thing from start to finish. Write the plan, split the work, keep people informed, and look at the result after release. That is the job at a smaller size.
`;
