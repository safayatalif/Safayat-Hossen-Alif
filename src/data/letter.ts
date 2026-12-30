/** What the contact form asks for. The form and the server read the same list. */
export const TOPICS = ["A new website", "A SaaS product", "An ERP system", "Something else"];
export const LIMITS = { name: 80, email: 254, message: 5000 };
export type Letter = { name: string; email: string; topic: string; message: string };
