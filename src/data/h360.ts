import type { IconName } from "@/components/icons";

export type Department = { id: string; name: string; icon: IconName; d: string; modules: { t: string; d: string }[] };

/** Every module of the H360 hospital ERP, by department, from the ground floor up. The list follows the maker's public module page, the words are my own. */
export const H360: Department[] = [
  {
    id: "front-desk", name: "Front desk", icon: "user", d: "Where a patient enters the system.",
    modules: [
      { t: "Registration and appointments", d: "The patient is registered once and gets a time with a doctor." },
      { t: "Referrals", d: "Keeps who sent the patient to the hospital." },
      { t: "Corporate clients", d: "Companies whose staff are treated under an agreement." },
      { t: "Packages", d: "Several tests or services sold together at one price." },
      { t: "Sales and marketing team", d: "The field team and the work it brings in." },
    ],
  },
  {
    id: "clinical", name: "Clinical care", icon: "heart", d: "What doctors and nurses work with.",
    modules: [
      { t: "Outpatients (OPD)", d: "The visit, from the waiting line to the consultation." },
      { t: "Prescriptions", d: "The doctor writes medicine, tests and advice on the screen." },
      { t: "Medical records (EMR)", d: "History, notes and results in one patient file." },
      { t: "Emergency", d: "Patients who arrive without an appointment and can't wait." },
      { t: "Daycare", d: "Patients who are treated and go home the same day." },
      { t: "Nutrition and diet", d: "Meals planned around what a patient may eat." },
    ],
  },
  {
    id: "diagnostics", name: "Diagnostics", icon: "search", d: "From the order to the report.",
    modules: [
      { t: "Laboratory (LIS)", d: "Follows a sample from the doctor's order to the result." },
      { t: "Lab machine connection", d: "The analyzer sends its result to the system, so nobody types it again." },
      { t: "Radiology (RIS)", d: "Imaging orders, schedules and the written report." },
      { t: "Image archive (PACS)", d: "Stores the scans and opens them for the doctor." },
    ],
  },
  {
    id: "inpatient", name: "Inpatient and critical care", icon: "home", d: "For patients who stay.",
    modules: [
      { t: "Inpatients (IPD)", d: "Admission, bed, ward care and discharge." },
      { t: "Operation theatre", d: "Plans the surgery and keeps a record of it." },
      { t: "Critical care units", d: "CCU, ICU, NICU, PACU and HDU." },
      { t: "Sterile supply (CSSD)", d: "Follows instruments through cleaning and back into use." },
    ],
  },
  {
    id: "pharmacy", name: "Pharmacy and supply", icon: "pill", d: "What the hospital buys, stores and hands out.",
    modules: [
      { t: "Pharmacy", d: "Medicine is given out against the prescription and leaves the stock." },
      { t: "Supply chain", d: "Moves goods between the main store and the departments." },
      { t: "Purchase", d: "From a department's request to the order and the delivery." },
      { t: "Inventory", d: "What is in stock and where it is." },
      { t: "Fixed assets", d: "The machines and equipment the hospital owns." },
    ],
  },
  {
    id: "finance", name: "Finance and administration", icon: "card", d: "The office side of the hospital.",
    modules: [
      { t: "Billing", d: "Every charge of a patient ends up on one bill." },
      { t: "Accounting", d: "Income and expenses go into the books." },
      { t: "Financial reports", d: "Income, dues and costs for the management." },
      { t: "HR and payroll", d: "Staff records, attendance and salaries." },
      { t: "Cafeteria", d: "Food orders and sales inside the hospital." },
      { t: "Management dashboard", d: "The numbers of the day on one screen." },
    ],
  },
  {
    id: "patients", name: "Patients and alerts", icon: "phone", d: "What leaves the building.",
    modules: [
      { t: "Patient apps", d: "Appointments, reports and bills on the patient's phone." },
      { t: "Alerts", d: "A message to the right person when something needs attention." },
    ],
  },
];

export const H360_MODULES = H360.reduce((n, x) => n + x.modules.length, 0);
