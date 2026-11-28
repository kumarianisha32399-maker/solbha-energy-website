import { describe, expect, it } from "vitest";
import { checkDemoLogin, emptyEnquiry, validateEnquiry } from "@/lib/validate";

const ok = { ...emptyEnquiry, name: "A", email: "a@b.co", phone: "9876543210", service: "X", location: "Mumbai", message: "Need a quote please" };

describe("enquiry validation", () => {
  it("accepts a complete form", () => expect(validateEnquiry(ok)).toEqual({}));
  it("rejects a bad email", () => expect(validateEnquiry({ ...ok, email: "nope" }).email).toBeTruthy());
  it("rejects a short phone", () => expect(validateEnquiry({ ...ok, phone: "12345" }).phone).toBeTruthy());
});
describe("demo login", () => {
  it("accepts demo credentials", () => expect(checkDemoLogin("admin@solbhaenergy.com", "Admin@123")).toBe(true));
  it("rejects wrong password", () => expect(checkDemoLogin("admin@solbhaenergy.com", "x")).toBe(false));
});
