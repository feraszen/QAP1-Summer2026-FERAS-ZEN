// tests/generatePassword.test.js

const generatePassword = require("../src/generatePassword");

describe("generatePassword()", () => {

  test("generates a password with the correct length", () => {
    const password = generatePassword({ length: 12, useLowercase: true });
    expect(password.length).toBe(12);
  });

  test("defaults to length 8 when no length is provided", () => {
    const password = generatePassword({ useLowercase: true });
    expect(password.length).toBe(8);
  });

  test("generates lowercase-only passwords when only lowercase is selected", () => {
    const password = generatePassword({
      length: 10,
      useLowercase: true,
      useUppercase: false,
      useNumbers: false
    });

    expect(/^[a-z]+$/.test(password)).toBe(true);
  });

  test("generates uppercase-only passwords when only uppercase is selected", () => {
    const password = generatePassword({
      length: 10,
      useLowercase: false,
      useUppercase: true,
      useNumbers: false
    });

    expect(/^[A-Z]+$/.test(password)).toBe(true);
  });

  test("generates number-only passwords when only numbers are selected", () => {
    const password = generatePassword({
      length: 10,
      useLowercase: false,
      useUppercase: false,
      useNumbers: true
    });

    expect(/^[0-9]+$/.test(password)).toBe(true);
  });

  test("generates mixed passwords when multiple flags are selected", () => {
    const password = generatePassword({
      length: 20,
      useLowercase: true,
      useUppercase: true,
      useNumbers: true
    });

    expect(password.length).toBe(20);
    expect(/[a-z]/.test(password)).toBe(true);
    expect(/[A-Z]/.test(password)).toBe(true);
    expect(/[0-9]/.test(password)).toBe(true);
  });

  test("throws an error for invalid length (non-number)", () => {
    expect(() => {
      generatePassword({ length: "abc", useLowercase: true });
    }).toThrow("Invalid length");
  });

  test("throws an error for invalid length (< 1)", () => {
    expect(() => {
      generatePassword({ length: 0, useLowercase: true });
    }).toThrow("Invalid length");
  });

  test("defaults to lowercase when no character flags are selected", () => {
    const password = generatePassword({
      length: 10,
      useLowercase: false,
      useUppercase: false,
      useNumbers: false
    });

    expect(/^[a-z]+$/.test(password)).toBe(true);
  });

});

