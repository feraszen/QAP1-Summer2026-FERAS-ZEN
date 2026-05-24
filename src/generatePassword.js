// src/generatePassword.js

function generatePassword(options) {
  const {
    length = 8,
    useLowercase = true,
    useUppercase = false,
    useNumbers = false
  } = options;

  // 1. Validate length
  if (typeof length !== "number" || isNaN(length)) {
    throw new Error("Invalid length: length must be a number.");
  }

  if (length < 1) {
    throw new Error("Invalid length: length must be at least 1.");
  }

  // 2. Character sets
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";

  // 3. Build the character pool
  let pool = "";

  if (useLowercase) pool += lowercaseChars;
  if (useUppercase) pool += uppercaseChars;
  if (useNumbers) pool += numberChars;

  // 4. Default behavior if no character flags were selected
  if (pool.length === 0) {
    pool = lowercaseChars;
  }

  // 5. Generate password
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    password += pool[randomIndex];
  }

  return password;
}

module.exports = generatePassword;

