/** Editable site content for the data-driven sections. */

export type Glyph =
  | "naira" | "cal" | "doc" | "clock" | "chat" | "users" | "shield" | "cap" | "phone";

export const MODULES: {
  title: string; body: string; glyph: Glyph; tone: string; tags: string[];
}[] = [
  { title: "Online fees", glyph: "naira", tone: "gold", tags: ["Instalments", "Fee records by class"],
    body: "Parents pay school fees from their phones, in full or in instalments, straight into your account. Receipts arrive right away." },
  { title: "Attendance that counts itself", glyph: "cal", tone: "", tags: ["Attendance", "Records"],
    body: "Registers fill themselves, and parents stop asking because they already know." },
  { title: "Results and report cards", glyph: "doc", tone: "brick", tags: ["Scores", "Release in one click"],
    body: "Scores, grading and report cards in one flow. Release to parents when you are ready." },
  { title: "Timetable and calendar", glyph: "clock", tone: "sky", tags: ["Timetable", "Calendar", "Announcements"],
    body: "One timetable and one school calendar, with announcements that reach everyone." },
  { title: "Parent messaging", glyph: "chat", tone: "", tags: ["Private", "Parent app"],
    body: "Private parent-school messaging, so conversations stay between you and the family." },
  { title: "Campus Safety", glyph: "shield", tone: "ink", tags: ["QR ID cards", "Gate entry"],
    body: "A photo QR ID card, a scan at the gate and a message to the parent. Early departures need approval first." },
  { title: "A new term in minutes", glyph: "users", tone: "gold", tags: ["Bulk import", "Class promotion"],
    body: "Bulk import and end-of-year class promotion mean no weekend of data entry." },
];

export const PLANS: {
  name: string; price: string; tagline: string; glyph: Glyph; tone: string; popular?: boolean; features: string[];
}[] = [
  { name: "Core", price: "₦800", tagline: "Run the school day", glyph: "cal", tone: "",
    features: ["Student records and bulk import", "Attendance", "Results and report cards", "Timetable and school calendar", "Announcements", "Fee records and balances"] },
  { name: "Plus", price: "₦1,500", tagline: "Bring parents in", glyph: "users", tone: "gold", popular: true,
    features: ["Everything in Core", "Online fee payments, in full or in parts", "Parent app", "Private parent-school messaging", "End-of-year class promotion"] },
  { name: "Campus Safety", price: "₦2,500", tagline: "Protect the campus", glyph: "shield", tone: "ink",
    features: ["Everything in Plus", "Photo QR ID cards for every student", "Secure gate entry", "SMS alerts to parents", "Early-departure approvals"] },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "Is our students' data private and safe?",
    a: "Each school's data is kept private and secure, and separate from every other school's." },
  { q: "What about parents without smartphones?",
    a: "Parents can pay fees by bank transfer or USSD as well as by card, and a receipt is ready right away. Campus Safety schools can also alert parents by SMS when a child arrives or leaves." },
  { q: "How long until we are live?",
    a: "It depends on the size of your school. We set it up, bring your students across and train your team, and we give you a clear date on your demo call." },
  { q: "Can we start small?",
    a: "Yes. Switch on only what you need, choose the level that fits today, and move up when you are ready." },
];

/** Set live: true ONLY for what ClassDock really does. Live items appear on the Platform page. */
export const EXTRAS: { title: string; body: string; live: boolean }[] = [
  { title: "Computer-based tests", body: "Set tests that pupils take on a computer, marked automatically.", live: false },
  { title: "Online result checker", body: "Parents check results online with a secure code.", live: false },
  { title: "Online admissions", body: "Families apply online and you review applications in one list.", live: false },
  { title: "School website", body: "A public website for your school.", live: false },
  { title: "Staff payroll", body: "Calculate salaries and produce payslips.", live: false },
  { title: "WhatsApp updates", body: "Send notices and fee reminders to parents on WhatsApp.", live: false },
  { title: "Bus tracking", body: "Parents see where the school bus is.", live: false },
];
