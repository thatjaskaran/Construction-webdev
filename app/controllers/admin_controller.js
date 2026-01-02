const Admin = require('../models/Admin');
const database = require('../models/database');
async function login_page(req, res) {
    res.render('admin/login');
}

async function login(req, res) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.render('admin/login', { error: 'Username and password are required' });
        }

        const admin = await Admin.verifyPassword(username, password);

        if (admin) {
            req.session.adminId = admin.idadmin;
            req.session.username = admin.username;
            res.redirect('/admin');
        } else {
            res.render('admin/login', { error: 'Invalid username or password' });
        }
    } catch (error) {
        console.error('Login error:', error.message);

        // Check if it's a database connection error
        if (error.message === 'Database connection failed') {
            res.render('admin/login', { error: 'Database connection failed. Please try again later.' });
        } else {
            res.status(500).render('admin/login', { error: 'Internal server error' });
        }
    }
}

async function admin_panel(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.redirect('/admin/login');
    }
    const formdata = await database.form_data();
    res.render('admin/admin_panel', {formdata});
}

async function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            console.error('Session destruction error:', err);
            return res.status(500).send('Could not log out');
        }
        res.redirect('/admin/login');
    });
}

async function delete_form(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.status(401).json({success: false, message: 'Unauthorized'});
    }
    const { id } = req.params;
    const idNum = parseInt(id);
    if (isNaN(idNum) || idNum <= 0) {
        return res.json({success: false, message: 'Invalid id'});
    }
    try {
        await database.delete_form_data(idNum);
        res.json({success: true}); 
    } catch (error) {
        console.error('Delete error:', error);
        res.json({success: false, message: 'Failed to delete'});
    }
}

async function blogs(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.redirect('/admin/login');
    }
    const blogdata = await database.blogdata();
    res.render('admin/blog', {blogdata});
}

async function add_blog(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.redirect('/admin/login');
    }
    res.render('admin/add_blog');
}

async function edit_blog(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.redirect('/admin/login');
    }
    const blog_id = req.params.id;
    const blog_data = await database.one_blog(blog_id);
    res.render('admin/edit_blog', {blog_data: blog_data[0]});
}

async function delete_blog(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.status(401).json({success: false, message: 'Unauthorized'});
    }
    const { id } = req.params;
    const idNum = parseInt(id);
    if (isNaN(idNum) || idNum <= 0) {
        return res.json({success: false, message: 'Invalid id'});
    }
    try {
        await database.delete_blog(idNum);
        res.json({success: true}); 
    } catch (error) {
        console.error('Delete error:', error);
        res.json({success: false, message: 'Failed to delete'});
    }
}

async function portfolio_data(req,res) {
    if (!req.session || !req.session.adminId) {
        return res.redirect('/admin/login');
    }
    const portfolio_data = await database.portfolio_data();
    res.render('admin/portfolio', {portfolio_data});
}

async function delete_portfolio(req, res) {
    if (!req.session || !req.session.adminId) {
        return res.status(401).json({success: false, message: 'Unauthorized'});
    }
    const { id } = req.params;
    const idNum = parseInt(id);
    if (isNaN(idNum) || idNum <= 0) {
        return res.json({success: false, message: 'Invalid id'});
    }
    try {
        await database.delete_portfolio(idNum);
        res.json({success: true}); 
    } catch (error) {
        console.error('Delete error:', error);
        res.json({success: false, message: 'Failed to delete'});
    }
}

module.exports = {
    login_page, login, logout, admin_panel, delete_form, blogs, add_blog, 
    edit_blog, delete_blog, portfolio_data, delete_portfolio
};