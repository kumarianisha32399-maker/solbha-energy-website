export const emptyEnquiry = { name: "", email: "", phone: "", service: "", location: "", message: "" };
export type EnquiryForm = typeof emptyEnquiry;

export function validateEnquiry(f: EnquiryForm) {
  const e: Partial<Record<keyof EnquiryForm, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (!/^(\+?\d{1,3}[\s-]?)?\d{10}$/.test(f.phone.replace(/\s/g, ""))) e.phone = "Please enter a valid 10-digit phone number.";
  if (!f.service) e.service = "Please select a service.";
  if (!f.location) e.location = "Please select a location.";
  if (f.message.trim().length < 10) e.message = "Please enter a message (at least 10 characters).";
  return e;
}

export const DEMO_ADMIN = { email: "admin@solbhaenergy.com", password: "Admin@123" };
export const checkDemoLogin = (email: string, password: string) =>
  email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password;
