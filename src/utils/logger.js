import fs from 'fs';

// LoggerClass - Main class for managing logs
class LoggerClass {
    // Logger class constructor
    constructor(level = 'info') {
      this.level = level;
      this.timestamp = new Date().toISOString();
      this.logFilePath = "./logs/logs.txt";
    }
    
    // Method for logging informational messages
    info(message) {
      fs.appendFileSync(this.logFilePath, `[INFO] - ${this.timestamp} - ${message}\n`);
    }
    
    // Method for logging warning messages
    warn(message) {
       fs.appendFileSync(this.logFilePath, `[WARN] - ${this.timestamp} - ${message}\n`);
    }

    // Method for logging error messages
    error(message) {
      fs.appendFileSync(this.logFilePath, `[ERROR] - ${this.timestamp} - ${message}\n`);
    }
  }
  
  // Variable to hold the unique instance
  let uniqueInstance;
  
  // Function to get the Logger instance
  export const Logger = (level = 'info') => {
    // If the unique instance does not exist, create it
    if (!uniqueInstance) {
      uniqueInstance = new LoggerClass(level);
    }

    // Return the unique instance
    return uniqueInstance;
  };
  