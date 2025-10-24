/**
 * Node Hasher CLI - Main entry point
 * This is the main file that gets executed when running the application
 */

// Import required modules
import readline from 'readline';
import { Logger } from "./src/utils/logger.js";
const logger = Logger();

import { StringHasher } from "./src/core/string-hasher.js";

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Main application function
function main() {
    logger.simpleLog("=== Hasher CLI ===\n");
    logger.simpleLog("Welcome to the Node Hasher CLI tool!");
    logger.simpleLog("This tool helps you hash files and strings.");
    logger.simpleLog("===========================================\n");
    logger.simpleLog("For String(Password) Hashing use 1");

    rl.question("\nEnter your option: ", (option) => {
      switch (option) {
        case "1":
          rl.question("Enter your String(Password) to hash: ", (password) => {
            StringHasher.bcrypt(password)
              .then((hashedPassword) => {
                logger.simpleLog("Hashed Password: " + hashedPassword);
              })
              .catch((error) => {
                logger.simpleLog("Error:", error.message);
                logger.error("Error:", error.message);
              });
            });
          break;
          case "2":
            logger.simpleLog("Not implemented yet");
          break;
      default:
        logger.simpleLog("Invalid option");
        break;
    }
  });
}

// Run the application
main();
