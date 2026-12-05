import { describe, expect, it } from "vitest";
import { phoneCredentials, signupCredentials, toE164 } from "./phone-auth";

describe("phone and password accounts", () => {
  it("joins with full name, phone, university, department and 4-digit password", () => {
    expect(
      signupCredentials(
        "  Student Name  ",
        "0912345678",
        "1234",
        "  Haramaya University ",
        " Software Engineering ",
      ),
    ).toEqual({
      phone: "+251912345678",
      password: "1234",
      fullName: "Student Name",
      university: "Haramaya University",
      department: "Software Engineering",
    });
  });
  it("signs in using only phone and password", () => {
    expect(phoneCredentials("0912345678", "1234")).toEqual({
      phone: "+251912345678",
      password: "1234",
    });
  });
  it("requires a full name to join", () => {
    expect(() => signupCredentials("  ", "0912345678", "1234")).toThrow();
  });
  it("requires signup passwords to be at least four characters", () => {
    expect(() =>
      signupCredentials("Student Name", "0912345678", "123"),
    ).toThrow();
  });
  it("caps passwords at 128 characters", () => {
    expect(() => phoneCredentials("0912345678", "x".repeat(129))).toThrow();
  });
  it("uses the same account for local and international phone formatting", () => {
    expect(toE164("09 1234 5678")).toBe(toE164("+251912345678"));
  });
});
