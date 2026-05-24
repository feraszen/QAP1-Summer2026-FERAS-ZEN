// passwordGenerator.js

const parseArgs = require("./src/parseArgs");
const generatePassword = require("./src/generatePassword");

function showHelp() {
  console.log(`
Password Generator CLI
----------------------

Usage:
  node passwordGenerator.js [options]

Options:
  --help            Show this help message
  --length <num>    Set password length (default: 8)
  --lowercase       Include lowercase letters
  --uppercase       Include uppercase letters
  --numbers         Include numbers

Examples:
  node passwordGenerator.js --length 12 --uppercase --numbers
  node passwordGenerator.js --lowercase
  node passwordGenerator.js --help
`);
}

try {
  const options = parseArgs(process.argv);

  if (options.showHelp) {
    showHelp();
    process.exit(0);
  }

  const password = generatePassword(options);
  console.log(`Generated Password: ${password}`);

} catch (error) {
  console.error("Error:", error.message);
  console.log("Use --help to see available options.");
  process.exit(1);
}

