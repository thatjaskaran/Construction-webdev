const Admin = require('./app/models/Admin');
const pool = require('./app/models/database');

async function migratePasswords() {
    try {
        console.log('Starting password migration...');

        // Get all admin users
        const [rows] = await pool.execute('SELECT idadmin, username, password FROM admin');

        if (rows.length === 0) {
            console.log('No admin users found in database');
            return;
        }

        console.log(`Found ${rows.length} admin user(s)`);

        for (const admin of rows) {
            // Check if password is already hashed
            const isHashed = admin.password.startsWith('$2a$') || admin.password.startsWith('$2b$') || admin.password.startsWith('$2y$');

            if (!isHashed) {
                console.log(`Hashing password for user: ${admin.username}`);
                const hashedPassword = await Admin.hashPassword(admin.password);
                await Admin.updatePassword(admin.username, hashedPassword);
                console.log(`Password hashed for user: ${admin.username}`);
            } else {
                console.log(` Password already hashed for user: ${admin.username}`);
            }
        }

        console.log('Password migration completed successfully');

    } catch (error) {
        console.error('Password migration failed:', error);
    } finally {
        process.exit();
    }
}

// Run migration if this script is executed directly
if (require.main === module) {
    migratePasswords();
}

module.exports = { migratePasswords };