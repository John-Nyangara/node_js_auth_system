const db = require('../config/db');

class UserModel {
    // Look up a single user by their email address
    static async findByEmail(email) {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.execute(sql, [email]);
        return rows[0]; // Returns the user object or undefined if not found
    }

    // Insert a newly registered user into the MySQL table
    static async createUser(fullName, email, passwordHash) {
        const sql = 'INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)';
        const [result] = await db.execute(sql, [fullName, email, passwordHash]);
        return result.insertId; // Returns the newly generated user ID
    }
}

module.exports = UserModel;