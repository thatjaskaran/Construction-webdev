const express = require('express');
const router = express.Router();

const c_api = require('../controllers/api_controller');

router.post('/form', c_api.post_data);
router.post('/add_blog',c_api.add_blog);
router.post('/edit_blog',c_api.edit_blog);
router.post('/add_portfolio',c_api.add_portfolio);

module.exports = router;