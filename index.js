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

// Show help information
function showHelp() {
    console.log(`
Hasher CLI - String Hashing Tool

COMMANDS:
    hash-string <string>       Hash a string using BCrypt
    help                Show this help message
    exit                Exit the application

OPTIONS:
    --salt-rounds <n>   Number of salt rounds (default: 12)
    --output <format>   Output format: text, json (default: text)

EXAMPLES:
    hash-string "mypassword"
    hash-string "mypassword" --salt-rounds 15
    hash-string "mypassword" --output json
    help
    exit

FEATURES:
    - BCrypt password hashing with configurable salt rounds
    - JSON and text output formats
    - Interactive command-line interface
    - Detailed logging to logs/logs.txt
    `);
}

// Show progress indicator for hashing process
function showProgress(message) {
    const spinner = ['|', '/', '-', '\\'];
    let i = 0;
    
    const interval = setInterval(() => {
        process.stdout.write(`\r${spinner[i % 4]} ${message}`);
        i++;
    }, 100);
    
    return () => {
        clearInterval(interval);
        process.stdout.write('\r' + ' '.repeat(50) + '\r');
    };
}

// Parse command and options
function parseCommand(input) {
    const parts = input.trim().split(' ');
    const command = parts[0];
    const args = parts.slice(1);
    
    const options = {
        saltRounds: 12,
        output: 'text'
    };
    
    // Parse options for the command
    for (let i = 0; i < args.length; i++) {
        if (args[i] === '--salt-rounds' && args[i + 1]) {
            options.saltRounds = parseInt(args[i + 1]);
            i++; // Skip next argument
        } else if (args[i] === '--output' && args[i + 1]) {
            options.output = args[i + 1];
            i++; // Skip next argument
        }
    }
    
    return { command, args, options };
}

// Handle hash command
async function handleHashCommand(args, options) {
    if (args.length === 0) {
        console.log('Error: No string provided to hash.');
        console.log('Usage: hash-string <string> [options]');
        console.log('Tip: Use quotes around your string if it contains spaces.');
        return;
    }

    const input = args.join(' ');
    
    // Show progress indicator
    const stopProgress = showProgress('Hashing your string...');
    
    try {
        const hashedResult = await StringHasher.bcrypt(input, options.saltRounds);
        stopProgress();
        
        if (options.output === 'json') {
            console.log(JSON.stringify({
                success: true,
                input: input,
                hash: hashedResult,
                algorithm: 'bcrypt',
                saltRounds: options.saltRounds
            }, null, 2));
        } else {
            console.log('Hash generated successfully!');
            console.log('Input:', input);
            console.log('Hash:', hashedResult);
            console.log('Algorithm: BCrypt');
            console.log('Salt rounds:', options.saltRounds);
        }
        
        logger.info(`String hashed successfully for input: ${input.substring(0, 10)}...`);
        logger.info(`Hashed Result: ${hashedResult}`);
    } catch (error) {
        stopProgress();
        console.log('Error: Failed to hash string.');
        console.log('Details:', error.message);
        console.log('Tip: Make sure the input is valid and try again.');
        logger.error(`String hashing failed: ${error.message}`);
    }
}

// Handle command execution
async function handleCommand(input) {
    if (!input.trim()) {
        return;
    }

    const { command, args, options } = parseCommand(input);
    
    switch (command) {
        case 'hash-string':
            await handleHashCommand(args, options);
            break;
            
        case 'help':
            showHelp();
            break;
            
        case 'exit':
            console.log('Thank you for using Hasher CLI!');
            console.log('Goodbye!');
            rl.close();
            process.exit(0);
            break;
            
        default:
            console.log(`Error: Unknown command "${command}".`);
            console.log('Tip: Use "help" to see available commands.');
            break;
    }
}

// Main application loop
async function mainLoop() {
    console.log('Hasher CLI - String Hashing Tool');
    console.log('Type "help" for available commands, "exit" to quit.');
    console.log('');
    
    while (true) {
        const input = await new Promise((resolve) => {
            rl.question('hasher> ', resolve);
        });
        
        await handleCommand(input);
        console.log(''); // Add empty line for better readability
    }
}

// Initialize and run the application
async function main() {
    try {
        await mainLoop();
    } catch (error) {
        console.log('An unexpected error occurred.');
        console.log('Error:', error.message);
        console.log('Tip: Try restarting the application or check the logs.');
        logger.error(`Application error: ${error.message}`);
        rl.close();
        process.exit(1);
    }
}

// Run the application
main();