const express = require('express'); 
const path = require('path');       
const session = require('express-session'); 

const app = express();  
const port = 4000;      
app.use(express.json());        
app.use(express.urlencoded({ extended: true }));        
// Session configuration
app.use(session({
    secret: 'your-secret-key-change-this-in-production', 
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: false, 
        maxAge: 1 * 60 * 60 * 1000 
    }
}));

app.set('view engine', 'ejs');      
app.set('views', path.join(__dirname, 'app/views'));        
app.use(express.static(path.join(__dirname, 'public')));   

// Web Router
app.use('/',require('./app/routes/web_router'));

//Admin Router
app.use('/admin',require('./app/routes/admin_router'));


//Api Router
app.use('/api',require('./app/routes/api_router'));

// Start the server and listen on the defined port
app.listen(port, () =>{
    console.log(`Server is running on http://localhost:${port}`);       
});