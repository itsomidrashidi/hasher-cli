import fs from 'fs';

// LoggerClass - Main class for managing logs
class LoggerClass {
    // Logger class constructor
    constructor(level = 'info') {
      this.level = level;
      this.timestamp = new Date().toISOString();
      this.logFilePath = "./logs/logs.txt";
    }
    
  // Method for logging simple messages
  simpleLog(message) { 
    console.log(`${message}`); 
  }

    // Method for logging informational messages
    info(message) { 
      console.info(`[INFO] - ${message}`); 
      fs.appendFileSync(this.logFilePath, `[INFO] - ${this.timestamp} - ${message}\n`);
    }
    
    // Method for logging warning messages
    warn(message) {
       console.warn(`[WARN] - ${message}`);
       fs.appendFileSync(this.logFilePath, `[WARN] - ${this.timestamp} - ${message}\n`);
    }

    // Method for logging error messages
    error(message) { 
      console.error(`[ERROR] - ${message}`);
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
  