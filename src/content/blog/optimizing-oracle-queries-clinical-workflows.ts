/** Article text. Format: see src/lib/article.ts */
export default `Clinical and billing data grows fast, and the queries behind a hospital ERP have to stay quick while tables reach millions of rows. A slow report annoys an accountant. A slow patient search holds up a queue at the front desk.

Most slow queries are not slow because of the database. They are slow because of how they ask for data, or because the optimizer was told something that is not true. This is the order I work through, from the first complaint to a fix that lasts.

## Where do you start with a slow Oracle query?

With the plan that really ran, not with a guess and not with a new index.

Many people use EXPLAIN PLAN, but it only shows what the optimizer would choose in your session. [Oracle's own guide](https://docs.oracle.com/en/database/oracle/oracle-database/23/tgsql/generating-and-displaying-execution-plans.html) warns that with bind variables it might not represent the real plan. The application may be running something else.

Get the real one, with real row counts:

~~~sql
SELECT /*+ GATHER_PLAN_STATISTICS */ b.bill_no, b.net_amount
FROM   bills b
WHERE  b.patient_id = :patient_id
AND    b.bill_date >= :from_date;

SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY_CURSOR(format => 'ALLSTATS LAST'));
~~~

## How do you read the plan?

Look at two columns first: **E-Rows**, what the optimizer expected, and **A-Rows**, what it got.

When they are close, the optimizer understood your data, and the plan is probably reasonable. When it expected 3 rows and got 90,000, you have found the reason. Every choice after that line, such as the join method and the join order, was based on a wrong number.

Then look at **Buffers**. It counts the blocks the query read, and it is a more stable measure than time, because time depends on what else the server is doing.

Three patterns to recognize:

- **A full scan where you need a few rows.** The index is missing or cannot be used.
- **A nested loop that starts many thousands of times.** Fine for ten rows, terrible for a hundred thousand.
- **A sort or hash that spills to disk.** Often the query fetches far more rows or columns than it needs.

A full scan is not always bad. If a monthly report reads a third of the table, scanning is the right choice.

## Why does Oracle ignore my index?

Usually because the query hides the column from it. These are the cases that come up most in hospital data.

### A function around the column

~~~sql
-- a plain index on bill_date cannot be used
WHERE TRUNC(b.bill_date) = :day

-- the same result, and the index works
WHERE b.bill_date >= :day AND b.bill_date < :day + 1
~~~

If you need the function, for example for a search that ignores upper and lower case, create a function-based index on that exact expression.

### A hidden type conversion

This one is common in older systems, where patient or bill numbers are stored as text. If you compare a VARCHAR2 column with a number, Oracle converts the column, row by row. [The Oracle documentation](https://docs.oracle.com/cd/B28359%5F01/server.111/b28286/sql_elements002.htm) recommends explicit conversions and points out the performance cost when the column is the side that gets converted.

~~~sql
-- mrn is VARCHAR2: Oracle runs TO_NUMBER(mrn) on every row
WHERE p.mrn = 104233

-- send the value as text and the index works
WHERE p.mrn = '104233'
~~~

In the plan, look for TO_NUMBER or INTERNAL_FUNCTION in the predicate section. It often comes from the application, when a bind variable is sent with the wrong type.

### A search that starts with a wildcard

A normal index cannot help with a pattern like '%rahman'. Ask whether users need it. Searching from the start of the name, by phone number or by patient ID covers most front desk work. For real text search, use Oracle Text or a separate search engine.

## Which index should you create?

One that matches how the screen filters and sorts, with the equality columns first:

~~~sql
-- the screen: one ward, status "admitted", newest first
CREATE INDEX ix_adm_ward_status_date
  ON admissions (ward_id, status, admitted_at DESC);
~~~

Every index has a price. Each insert and update has to maintain it, and billing tables are written all day. Before you add one, check whether an existing index can be extended. After you add one, confirm in the plan that it is used.

## When the query is fine but the statistics are not

The optimizer makes decisions from statistics about your tables. When they are wrong, a good query gets a bad plan. [Oracle's tuning series](https://blogs.oracle.com/connect/post/a-higher-level-perspective-on-sql-tuning-part-4) lists the common causes:

| Cause | Hospital example | Fix |
|---|---|---|
| Stale statistics | A large import ran after the last gathering | Gather statistics again after big loads |
| Skewed values | 98% of bills are "paid", 2% are "due" | A histogram on the status column |
| Related columns | Ward and department always go together | Extended statistics on the pair |

If a query was fast yesterday and slow today, and nobody deployed anything, look here first.

## Sometimes the fix is in the application

No index can help when the code asks 500 times.

- **One query per row.** A list that loads the doctor's name for each appointment turns one page into hundreds of queries. In Laravel, eager loading with "with" solves it.
- **SELECT * on wide tables.** Clinical tables can have more than a hundred columns. Ask for what the screen shows.
- **No page limit.** Nobody reads 20,000 rows. Use OFFSET and FETCH, or better, continue from the last seen key.
- **Reports on the live system at noon.** Heavy monthly summaries belong in a materialized view or a scheduled job outside busy hours.

~~~php
$appointments = Appointment::query()
    ->select(['id', 'patient_id', 'doctor_id', 'starts_at', 'status'])
    ->with(['patient:id,name,mrn', 'doctor:id,name'])
    ->whereBetween('starts_at', [$from, $to])
    ->orderBy('starts_at')
    ->paginate(50);
~~~

## A checklist you can reuse

1. Find out which screen is slow, for whom, and with which filters.
2. Get the real plan with DISPLAY_CURSOR and compare E-Rows with A-Rows.
3. Check the predicates for functions and hidden conversions.
4. Check when the statistics were last gathered.
5. Change one thing.
6. Measure again, with the same values and with production-sized data.
7. Write down what you changed and why, next to the query.

> Tuning without measuring is only moving the problem.

## The takeaway

Read the real plan, find the line where the expectation and reality part ways, and fix the cause of that gap. The bottleneck is rarely where you first think it is, and the plan will tell you if you ask it.
`;
