/**
 * Node Hasher CLI - Main entry point
 * This is the main file that gets executed when running the application
 */

// Import logger
import { Logger } from './src/utils/logger.js';
const logger = Logger();

// Main application function
function main() {
    try {
        logger.simpleLog('=== Hasher CLI ===\n');
        logger.simpleLog('Welcome to the Node Hasher CLI tool!');
        logger.simpleLog('This tool helps you hash files and strings.\n');



    } catch (error) {
        logger.error('Error:', error.message);
        process.exit(1);
    }
}

// Run the application
main();
