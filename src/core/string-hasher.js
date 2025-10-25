// Import
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import argon2 from 'argon2';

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
        }
    }

    // Argon2 hashing
    static async argon2(string) {
        try {
            const hashedString = await argon2.hash(string);
            return hashedString;
        } catch (error) {
            logger.error('Argon2 Error:', error.message);
        }
    }

    // MD5 hashing
    static async md5(string) {
        try {
            const hashedString = crypto.createHash('md5').update(string).digest('hex');
            return hashedString;
        } catch (error) {
            logger.error('MD5 Error:', error.message);
        }
    }

    // SHA-256 hashing
    static async sha256(string) {
        try {
            const hashedString = crypto.createHash('sha256').update(string).digest('hex');
            return hashedString;
        } catch (error) {
            logger.error('SHA-256 Error:', error.message);
        }
    }

    // SHA-512 hashing
    static async sha512(string) {
        try {
            const hashedString = crypto.createHash('sha512').update(string).digest('hex');
            return hashedString;
        } catch (error) {
            logger.error('SHA-512 Error:', error.message);
        }
    }
}