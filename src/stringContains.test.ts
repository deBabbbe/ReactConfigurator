import { stringContains } from "./stringContains";

describe("stringContains", () => {
  it("value", () => {
    expect(stringContains("abcdef", "cde")).toBeTruthy();
  });

  it("value, case not ignored", () => {
    expect(stringContains("AbCdEf", "CdE", false)).toBeTruthy();
  });

  it("value not", () => {
    expect(stringContains("abcdef", "xyz")).toBeFalsy();
  });

  it("value not, case not ignored", () => {
    expect(stringContains("abc", "ABC", false)).toBeFalsy();
  });
});
