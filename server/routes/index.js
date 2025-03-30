const express = require('express')
const router = express.Router()
const Post = require('../models/post')
//Routes
const locals = {
    title: 'BlogHub'
}
router.get('/', (req, res) => {  
    let page = 'Home'
    res.render('home',{locals , page}); 
});  





async function insertPostData() {
    try {
        const count = await Post.countDocuments();
        if (count === 0) {
            await Post.insertMany([
                { title: 'blog 1', body: 'blog 1 body data' },
                { title: 'blog 2', body: 'blog 2 body data' }
            ]);
            console.log('Sample blog posts inserted.');
        }
    } catch (err) {
        console.error('Error inserting posts:', err);
    }
}
insertPostData()






router.get('/about', (req, res) => {  
    let page = 'About'
    res.render('about',{locals , page}); 
});  
router.get('/create',(req,res)=>{
    let page = 'Create A New Blog'
    res.render('create',{locals , page})
})
router.get('/profile',(req,res)=>{
    let page = 'Your Profile'
    res.render('profile',{locals , page})
})

module.exports = router