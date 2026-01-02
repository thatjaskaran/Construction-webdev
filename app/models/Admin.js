const { pool } = require('./database');
const bcrypt = require('bcrypt');

class Admin {
    static async findByUsername(username) {
        try {
            const [rows] = await pool.execute('SELECT * FROM admin WHERE username = ?', [username]);
            return rows[0] || null;
        } catch (error) {
            console.error('Database query error in findByUsername:', error.message);
            console.error('Error code:', error.code);
            throw new Error('Database connection failed');
        }
    }

    // Hash a plain text password
    static async hashPassword(password) {
        try {
            const saltRounds = 12; // Recommended salt rounds for bcrypt
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            return hashedPassword;
        } catch (error) {
            console.error('Password hashing error:', error);
            throw error;
        }
    }

    // Verify password against stored hash
    static async verifyPassword(username, password) {
        try {
            const admin = await this.findByUsername(username);
            if (!admin) {
                return null;
            }

            // Check if password is hashed (bcrypt hashes start with $2a$, $2b$, or $2y$)
            const isHashed = admin.password.startsWith('$2a$') || admin.password.startsWith('$2b$') || admin.password.startsWith('$2y$');

            let isValid = false;

            if (isHashed) {
                // Password is already hashed, use bcrypt.compare
                isValid = await bcrypt.compare(password, admin.password);
            } else {
                // Password is plain text (legacy), compare directly
                isValid = (admin.password === password);

                // If valid, hash the password for future use
                if (isValid) {
                    try {
                        const hashedPassword = await this.hashPassword(password);
                        await this.updatePassword(username, hashedPassword);
                        admin.password = hashedPassword; // Update in memory
                        console.log(`Password migrated to hash for user: ${username}`);
                    } catch (migrationError) {
                        console.warn(`Password migration failed for user ${username}:`, migrationError.message);
                        console.warn('User can still login, but password remains in plain text until column is fixed');
                        // Don't fail the login if migration fails - user can still authenticate
                    }
                }
            }

            return isValid ? admin : null;
        } catch (error) {
            console.error('Password verification error:', error.message);
            throw error;
        }
    }

    // Update password in database (used for migration)
    static async updatePassword(username, hashedPassword) {
        try {
            await pool.execute('UPDATE admin SET password = ? WHERE username = ?', [hashedPassword, username]);
        } catch (error) {
            console.error('Password update error:', error);
            throw error;
        }
    }
}

module.exports = Admin;