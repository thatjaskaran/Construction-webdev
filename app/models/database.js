const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1357',
    database: 'cc_web',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // Connection timeout in milliseconds
    connectTimeout: 60000
});

// Test the connection on startup
pool.getConnection()
    .then(connection => {
        console.log('Database connected successfully');
        connection.release();
    })
    .catch(err => {
        console.error('Database connection failed:', err.message);
        console.error('Please check your MySQL server and database configuration');
    });

async function post_data(name, email, phonenumber, subject, description) {
    try {
        await pool.query(
            'INSERT INTO contact_form (name, email, phonenumber, subject, description) VALUES (?, ?, ?, ?, ?)',
            [name, email, phonenumber, subject, description]
        );
    } catch (err) {
        console.error('Error inserting data:', err);
        throw new Error('Unable to insert new data');
    }
}
async function form_data() {
    try {
        const [rows] = await pool.query('SELECT id, name, email, phonenumber, subject, description, created_at FROM contact_form');
        return rows;
    } catch (err) {
        console.error('Error fetching data:', err);
        throw new Error('Unable to fetch data');
    }
}

async function delete_form_data(id) {
    try {
        await pool.query('DELETE FROM contact_form WHERE id = ?', [id]);
    } catch (err) {
        console.error('Error deleting data:', err);
        throw new Error('Unable to delete data');
    }
}

async function blogdata() {
    try {
        const [rows] = await pool.query('SELECT id, title, content, image, created_at FROM blogs');
        return rows;
    } catch (err) {
        console.error('Error fetching data:', err);
        throw new Error('Unable to fetch data');
    }
}

async function one_blog(id) {
    try {
        const [rows] = await pool.query('SELECT id, title, content, image, created_at FROM blogs WHERE id = ?', [id]);
        return rows;
    } catch (err) {
        console.error('Error fetching data:', err);
        throw new Error('Unable to fetch data');
    }
}

async function add_blog(title, image, content) {
    try {
        await pool.query(
            'INSERT INTO blogs (title, content, image) VALUES (?, ?, ?)',
            [title, content, image]
        );
    } catch (err) {
        console.error('Error inserting data:', err);
        throw new Error('Unable to insert new data');
    }
}

async function edit_blog(id, title, image, content) {
    try {
        await pool.query(
            'UPDATE blogs SET title = ?, image = ?, content = ? WHERE id = ?',
            [title, image, content, id]
        );
    } catch (err) {
        console.error('Error updating data:', err);
        throw new Error('Unable to update data');
    }
}

async function delete_blog(id) {
    try {
        await pool.query('DELETE FROM blogs WHERE id = ?', [id]);
    } catch (err) {
        console.error('Error deleting data:', err);
        throw new Error('Unable to delete data');
    }
}

async function add_portfolio(title, image) {
    try {
        await pool.query(
            'INSERT INTO portfolio (title, image) VALUES (?, ?)',
            [title, image]
        );
    } catch (err) {
        console.error('Error inserting data:', err);
        throw new Error('Unable to insert new data');
    }
}

async function portfolio_data() {
    try {
        const [rows] = await pool.query('SELECT id, title, image, created_at FROM portfolio');
        return rows;
    } catch (err) {
        console.error('Error fetching data:', err);
        throw new Error('Unable to fetch data');
    }    
}

async function delete_portfolio(id) {
    try {
        await pool.query('DELETE FROM portfolio WHERE id = ?', [id]);
    } catch (err) {
        console.error('Error deleting data:', err);
        throw new Error('Unable to delete data');
    }
}

module.exports = {
    pool,post_data, form_data, delete_form_data, blogdata, add_blog, one_blog, edit_blog, 
    delete_blog, add_portfolio, portfolio_data, delete_portfolio
};