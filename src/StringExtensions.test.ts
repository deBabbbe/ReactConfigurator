import "./StringExtensions.ts";

describe("contains", () => {
  it("value", () => {
    const text = "abcdef";
    const substring = "cde";

    expect(text.contains(substring)).toBeTruthy();
  });

  it("value, case not ignored", () => {
    const text = "AbCdEf";
    const substring = "CdE";

    expect(text.contains(substring, false)).toBeTruthy();
  });

  it("value not", () => {
    const text = "abcdef";
    const substring = "xyz";

    expect(text.contains(substring)).toBeFalsy();
  });

  it("value not, case not ignored", () => {
    const text = "abc";
    const substring = "ABC";

    expect(text.contains(substring, false)).toBeFalsy();
  });
});
