/** Article text. Format: see src/lib/article.ts */
export default `Implicit caching was the part of the App Router that surprised people most. Data stayed old when it should have been fresh, and pages became dynamic without anyone noticing. Next.js 16.4 is the release where that story changes for good.

[Next.js 16.4](https://nextjs.org/blog/next-16-4) came out on 6 October 2026. From this version the Next.js team recommends Cache Components for every app, turns it on by default in new projects, and says it will become the default in Next.js 17.

## What are Cache Components?

Cache Components is a model where nothing is cached until you say so. You mark a component or a function with the "use cache" directive, choose how long it may live, and everything else renders at request time.

~~~tsx
import { Suspense } from "react";
import { cacheLife } from "next/cache";

async function PopularCourses() {
  "use cache";
  cacheLife("hours");

  const courses = await db.course.findMany({ orderBy: { sales: "desc" }, take: 6 });
  return <CourseList items={courses} />;
}

export default function Page() {
  return (
    <>
      <Suspense fallback={<HeaderSkeleton />}>
        <UserMenu /> {/* reads cookies, renders for each request */}
      </Suspense>
      <PopularCourses /> {/* cached for hours */}
    </>
  );
}
~~~

The Next.js team describes it as a component-level version of the Cache-Control header. That comparison helps: you already know how to think about how long a response may be reused. Now you decide it per component.

## Why is this better than the old model?

In earlier App Router versions, caching was a side effect. A fetch might be cached, a route might be static, and reading a cookie three components down could turn the whole page dynamic. You had to know the rules to predict the result.

With Cache Components the decision is in the code, next to the data it affects. One page can mix three kinds of content in a single response:

| Content | How you write it | Example |
|---|---|---|
| Static | Plain component | Page heading, layout |
| Cached | "use cache" with cacheLife | Product list, blog post |
| Per request | Inside Suspense | Cart, user menu, notifications |

The visitor gets the static and cached parts at once, and the personal parts stream in when they are ready.

## How do you turn it on?

New apps from create-next-app already have it. In an existing app you set two flags. Partial prefetching is now considered part of the same model:

~~~ts
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
~~~

## What is new in 16.4?

### ensureStatic: a guard for pages that must stay static

Marketing pages and blogs should cost almost nothing to serve. One component that reads a cookie can break that without any warning. Now you can make the build fail instead:

~~~tsx
// app/blog/layout.tsx
export const ensureStatic = "navigation";
~~~

"navigation" is the strictest setting: any dynamic content in the route fails the build. "prefetch" and "shell" are softer versions that only protect those stages. Put it in a layout and it covers every page below.

### navigation() and prefetch(): control what loads early

Prefetching makes links feel instant, but it can also load far more than the user will ever open. The new functions let you hold back the heavy part:

~~~tsx
import { navigation } from "next/cache";

async function Reviews({ id }: { id: string }) {
  await navigation(); // skipped during prefetch, loads on the real click
  const reviews = await getReviews(id);
  return <ReviewList items={reviews} />;
}
~~~

The product page can be prefetched with its title and price, while two hundred reviews wait for a real visit. Its sibling, prefetch(), keeps content out of the route's shell until an explicit prefetch.

### Upgrades that a coding agent can run

The command below checks your version and prepares the migration guides, codemods and verification steps for your agent:

~~~bash
npx next@canary upgrade --agent=latest
~~~

### Everything else

- React 19.3, with stable View Transitions and Fragment Refs.
- A Turbopack disk cache that uses 20 to 25% less space.
- Smaller production bundles, through shorter CSS Module names and export mangling.
- Server updates in development that compile only when a request needs them.

## How would I migrate an existing app?

I would not switch a large app in one pull request. This order keeps each step small enough to review:

1. **Upgrade first, change nothing else.** Get to the current 16.4 patch release and make sure the app works as before.
2. **Turn the flags on in a branch and build.** The errors are your to-do list. They point to components that read request data outside Suspense.
3. **Wrap the personal parts in Suspense** with a fallback that has the right size, so the page does not jump.
4. **Add "use cache" to slow, shared reads.** Start with lists that are the same for everyone.
5. **Protect the static sections** with ensureStatic in the blog and marketing layouts.
6. **Compare before and after.** Look at server time and database load, not only at how fast the page feels.

## What to watch out for

- **Do not share personal data by accident.** If a cached function depends on the user, the user ID must be one of its arguments, because arguments are part of the cache key.
- **You cannot read cookies or headers inside a cached function.** Read them outside and pass the value in.
- **Pick a lifetime on purpose.** "How old may this be before someone complains?" is a product question. Ask it for each list.
- **Plan how content gets refreshed.** Tag cached data and clear the tag when it changes, so an editor does not wait an hour to see a correction.

> Explicit caching is more typing on day one and far less debugging on day ninety.

## Should you upgrade now?

For a new project, yes: the defaults already point this way. For an existing app, upgrade to 16.4 for the fixes and smaller bundles, then adopt Cache Components section by section. Since it becomes the default in Next.js 17, time spent on it now is not wasted.
`;
