// src/parseArgs.js

function parseArgs(argv) {
  const args = argv.slice(2); // remove "node" and script name

  const options = {
    length: 8,            // default length
    useLowercase: false,  // will be set later
    useUppercase: false,
    useNumbers: false,
    showHelp: false
  };

  // Loop through all arguments
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    switch (arg) {
      case "--help":
        options.showHelp = true;
        break;

      case "--length":
        const value = Number(args[i + 1]);

        if (isNaN(value)) {
          throw new Error("Invalid value for --length. It must be a number.");
        }

        options.length = value;
        i++; // skip next value
        break;

      case "--lowercase":
        options.useLowercase = true;
        break;

      case "--uppercase":
        options.useUppercase = true;
        break;

      case "--numbers":
        options.useNumbers = true;
        break;

      default:
        throw new Error(`Unknown flag: ${arg}`);
    }
  }

  // Default behavior: if no character flags selected → lowercase only
  if (
    !options.useLowercase &&
    !options.useUppercase &&
    !options.useNumbers
  ) {
    options.useLowercase = true;
  }

  return options;
}

module.exports = parseArgs;

