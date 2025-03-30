const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const expressLayout = require('express-ejs-layouts')
const connectDB = require('./server/config/db.js');  
const port = 3000
require('dotenv').config()
//database connection 
connectDB();


//middleware 
app.use(express.static('public'))
app.use(expressLayout)
app.set('layout','./layout/main')
app.set('view engine','ejs')

app.get('/',require('./server/routes/index'))
app.get('/about',require('./server/routes/index'))
app.get('/create', require('./server/routes/index'))
app.get('/profile', require('./server/routes/index'))
app.listen(port , ()=>{
    console.log(`your app is running on port ${port}`)
})



