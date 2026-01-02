const database = require('../models/database');

//Create a function to view pages
function home_page(req,res){
    res.render('web/home');
}

function about_us(req,res){
    res.render('web/about_us');
}

function services(req,res){
    res.render('web/services');
}

function service_1(req,res){
    res.render('web/service_1');
}

function service_2(req,res){
    res.render('web/service_2');
}

function service_3(req,res){
    res.render('web/service_3');
}

function service_4(req,res){
    res.render('web/service_4');
}

function service_5(req,res){
    res.render('web/service_5');
}

function service_6(req,res){
    res.render('web/service_6');
}

async function portfolio(req,res){
    const portfolio_data = await database.portfolio_data();
    res.render('web/portfolio', {portfolio_data});
}

function testimonial(req,res){
    res.render('web/testimonial');
}

function contact(req,res){
    res.render('web/contact');
}

async function blogs(req, res) {
    const blogdata = await database.blogdata();
    res.render('web/blogs', {blogdata});
}

async function one_blog(req, res) {
    const blog_id = req.params.id;
    const blog_data = await database.one_blog(blog_id);
    const blogs_data = await database.blogdata();
    const latest_blogs = blogs_data.slice(-3).reverse();
    res.render('web/blog', {blog_data: blog_data[0], latest_blogs});
}


module.exports = {
    home_page, about_us, services,
    service_1, service_2, service_3,
    service_4, service_5, service_6,
    blogs, portfolio, testimonial, 
    contact, one_blog
};