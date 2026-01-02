const mysql2 = require('mysql2/promise');
const database = require('../models/database');


async function post_data(req, res) {
    try {
        const { name, email, phonenumber, subject, description } = req.body;
        console.log('Received data:', req.body);
        await database.post_data(name, email, phonenumber, subject, description);
        console.log('Data inserted successfully');
        // Return success JSON for AJAX
        res.json({ success: true, message: 'Data submitted successfully' });
    } catch (error) {
        console.error('Error submitting data:', error.message);
        console.error('Full error:', error);

        res.status(500).json({ success: false, error: 'Internal server error' });
    }
}

async function add_blog(req, res) {
    try {
        const { title, image, content } = req.body;
        await database.add_blog(title, image, content);
        console.log('Data inserted successfully');
        res.redirect('/admin/blogs');
    } catch (error) {
        console.error('Error submitting data:', error.message);
        console.error('Full error:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
}

async function edit_blog(req, res) {
    try {
        const { id, title, image, content } = req.body;
        await database.edit_blog(id, title, image, content);
        console.log('Data inserted successfully');
        res.redirect('/admin/blogs');
    } catch (error) {
        console.error('Error submitting data:', error.message);
        console.error('Full error:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
}

async function add_portfolio(req,res) {
    try {
        const {title, image} = req.body;
        await database.add_portfolio(title, image);
        console.log('Data inserted successfully');
        res.redirect('/admin/portfolio');
    } catch (error) {
        console.error('Error submitting data:', error.message);
        console.error('Full error:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
}

module.exports = {
    post_data, add_blog, edit_blog, add_portfolio
}