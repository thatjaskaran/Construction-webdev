const express = require('express');     // Import express framework
const router = express.Router();       // Create a new router instance

const c_web = require('../controllers/web_controller');     // Import the website controller

router.get('/',c_web.home_page);      // Get url path from router and call controller function
router.get('/about_us',c_web.about_us);
router.get('/services',c_web.services);
router.get('/residential',c_web.service_1);
router.get('/renovation',c_web.service_2);
router.get('/industrial',c_web.service_3);
router.get('/civil',c_web.service_4);
router.get('/mechanical',c_web.service_5);
router.get('/interior',c_web.service_6);
router.get('/portfolio',c_web.portfolio);
router.get('/blogs',c_web.blogs);
router.get('/blog/:id',c_web.one_blog);
router.get('/testimonial',c_web.testimonial);
router.get('/contact',c_web.contact);


module.exports = router;    // Export the router to be used in index file