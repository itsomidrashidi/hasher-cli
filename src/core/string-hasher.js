// Import
import bcrypt from 'bcrypt';
import crypto from 'crypto';

import { Logger } from "../utils/logger.js";
const logger = Logger();

// Hasher class for all hashing algorithms
export class StringHasher {
    // BCrypt hashing
    static async bcrypt(string, saltRounds = 12) {
        try {
            const hashedString = await bcrypt.hash(string, saltRounds);
            return hashedString;
        } catch (error) {
            logger.error('BCrypt Error:', error.message);
            throw error;
        }
    }
}