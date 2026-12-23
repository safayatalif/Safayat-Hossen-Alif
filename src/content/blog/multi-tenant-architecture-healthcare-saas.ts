/** Article text. Format: see src/lib/article.ts */
export default `Building SaaS for hospitals means two things are always true at once. Every client wants it to feel like their own system, and none of them may ever see another client's data. Multi-tenancy is how you deliver both from a single codebase.

I came to this from hospital ERP, where each deployment is effectively its own install. That works for a handful of sites. It does not scale: every fix has to be rolled out by hand, and onboarding a new client stays expensive. A multi-tenant design turns that around, with one application, one deployment and many isolated tenants.

## What is multi-tenant architecture?

A tenant is one customer organization, in this case a hospital or a clinic group. In a multi-tenant system, all tenants use the same running application, and the software keeps their data, users, settings and branding apart.

The hard part is not serving many hospitals. It is proving that the walls between them hold, on every query, export and background job.

## Which isolation model should you choose?

There are three common models. AWS calls them [silo, bridge and pool](https://aws.amazon.com/blogs/database/multi-tenant-data-isolation-with-postgresql-row-level-security), and the names are useful shorthand:

| Model | How it works | Strong side | Weak side |
|---|---|---|---|
| Silo: a database per tenant | Each hospital has its own database | Strongest separation, easy restore per client | Highest cost, slow onboarding, many migrations |
| Bridge: a schema per tenant | One database, one schema each | Good separation on shared hardware | Migrations multiply with every tenant |
| Pool: shared tables | A tenant_id column on every row | Cheapest, simplest to run and to update | One missing filter can leak data |

For most new healthcare products I would start with the pool model, enforce the isolation in the database, and keep the option to move a large or strictly regulated hospital to its own database later. Two decisions make that move possible: use IDs that are unique across all tenants, and never write a query that joins data between tenants.

## How do you stop one tenant from seeing another's data?

By not relying on developers to remember. A where clause that everyone must type will be forgotten once, and once is enough.

> The safest tenant filter is the one a developer cannot forget to write.

PostgreSQL can enforce it with row-level security. Each table gets a policy, and the database applies it to every query:

~~~sql
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients FORCE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON patients
  USING (tenant_id = current_setting('app.current_tenant')::uuid);
~~~

The application then sets the tenant at the start of each transaction:

~~~ts
export function withTenant<T>(tenantId: string, work: (tx: Tx) => Promise<T>) {
  return db.$transaction(async (tx) => {
    // the third argument makes the setting local to this transaction
    await tx.$executeRaw\`SELECT set_config('app.current_tenant', \${tenantId}, true)\`;
    return work(tx);
  });
}
~~~

### Three details that quietly break this

- **The table owner skips the policy.** By default, the role that owns a table is not subject to its policies. FORCE ROW LEVEL SECURITY fixes that, but superusers and roles with BYPASSRLS still skip it. Your app should connect with a plain role that has neither.
- **Connection pools reuse sessions.** If you set the tenant for the whole session, the next request on that connection may inherit it. Keep the setting local to a transaction, as above.
- **Silence looks like success.** A blocked read returns zero rows, not an error. Log when a request has no tenant, or you will chase "missing data" bugs that are really configuration bugs.

## Where does the tenant come from?

From something the user cannot change. Resolve it on the server from the signed-in session, and check that the user is a member of that tenant. A tenant ID in a URL or a request body is only a hint about what the user wants to open. It is never proof.

The same rule covers the places that are easy to forget:

- **Background jobs:** put the tenant ID in the job and set the context before any query.
- **File storage:** start each path with the tenant and hand out short-lived signed links.
- **Cache keys:** always include the tenant.
- **Search indexes and analytics:** filter at the source, not in the interface.
- **Exports and reports:** the most common way large amounts of data leave a system.

## What do healthcare rules add?

Rules differ by country, so check with someone qualified for the market you sell to. As a reference point, the technical safeguards in the US [HIPAA Security Rule](https://www.law.cornell.edu/cfr/text/45/164.312) ask for things that make sense in any hospital system:

1. **Access control:** only people and software with granted rights get in.
2. **Unique user identification:** no shared logins at the front desk, so each action belongs to a person.
3. **Audit controls:** record and be able to examine activity. Log who viewed a patient record, not only who changed it.
4. **Integrity:** protect records from improper changes. Correct a clinical note with a new version, not an overwrite.
5. **Transmission security:** protect data while it moves between systems.

Build the audit log on day one. Adding it later means the first year of history does not exist.

## How do you handle hospitals that work differently?

Every hospital has its own bill format, department names and approval steps. If each difference becomes an if statement, the product turns back into many installs hidden in one repository.

Keep differences in data:

- **Settings** for formats, currencies, tax and working hours.
- **Feature flags** for modules a hospital has not bought.
- **Templates** for bills, prescriptions and discharge papers.
- **Configurable steps** for approvals.

When a request does not fit any of these, that is a product decision and not a quick patch.

## How do you test isolation?

Treat it as a feature with its own tests:

~~~ts
it("does not return another hospital's patient", async () => {
  const patient = await withTenant(hospitalA, (tx) => createPatient(tx, { name: "Test" }));
  const found = await withTenant(hospitalB, (tx) =>
    tx.patient.findUnique({ where: { id: patient.id } }),
  );
  expect(found).toBeNull();
});
~~~

Add a check in CI that fails when a new table has no tenant_id column and no policy. That one check protects you on the day someone is in a hurry.

## The takeaway

Start with shared tables, let the database enforce the walls, take the tenant only from a trusted session, and log every access. Build that into the framework once, and every feature after it inherits the safety for free.
`;
