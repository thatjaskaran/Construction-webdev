const express = require('express');     // Import express framework
const router = express.Router();       // Create a new router instance

const c_admin = require('../controllers/admin_controller');     // Imports the Admin controller

router.get('/login', c_admin.login_page);
router.post('/login', c_admin.login);
router.get('/logout', c_admin.logout);
router.get('/', c_admin.admin_panel);
router.post('/delete/:id', c_admin.delete_form);
router.get('/blogs',c_admin.blogs);
router.get('/add_blog',c_admin.add_blog);
router.get('/edit/:id',c_admin.edit_blog);
router.post('/delete_blog/:id', c_admin.delete_blog);
router.get('/portfolio',c_admin.portfolio_data);
router.post('/delete_portfolio/:id',c_admin.delete_portfolio);

module.exports = router;