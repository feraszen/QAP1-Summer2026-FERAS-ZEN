🔐 Password Generator CLI
A customizable command-line password generator built with Node.js.
This tool allows users to generate secure passwords using different character sets and lengths through simple CLI flags.

📦 Features
Generate passwords of any length
Choose character types:
-Lowercase letters
-Uppercase letters
-Numbers
Helpful --help menu
Input validation with clear error messages
Fully tested using Jest
Clean and modular code structure

🚀 How to Run the Application
Make sure you are inside the project folder, then run:
node passwordGenerator.js [options]

⚙️ Available Options
Flag	Description
--help	Show help menu
--length <num>	Set password length (default: 8)
--lowercase	Include lowercase letters
--uppercase	Include uppercase letters
--numbers	Include numbers

📝 Examples
Generate a 12‑character password with uppercase + numbers:
node passwordGenerator.js --length 12 --uppercase --numbers

Generate a lowercase-only password:
node passwordGenerator.js --lowercase

Show help menu:
node passwordGenerator.js --help

🧪 Running Tests
This project uses Jest for unit testing.
Run all tests with:
npm test
Expected output:
Test Suites: 1 passed, 1 total
Tests:       9 passed, 9 total

📁 Project Structure

QAP1-FERAS-ZEN/
├── passwordGenerator.js
├── src/
│   ├── generatePassword.js
│   └── parseArgs.js
├── tests/
│   └── generatePassword.test.js
├── package.json
└── .gitignore

👨‍💻 Author
Feras Zen  
Fullstack Development Student — Keyin College