const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model'); 
const app = express();
const productRoute = require('.routes/product.route');

// Middlewares
app.use(express.json()); 
app.use(express.urlencoded({ extended: false }));



// Routes
app.use('/api/products', productRoute);



app.get('/',(req , res)=>{
    res.send('Hello from node API Updated');
})


mongoose.connect('mongodb+srv://udhayaak2830_db_user:KOVkQ8eOHZktUR58@backenddb.zl5qbl1.mongodb.net/Node-API?retryWrites=true&w=majority').then(()=>{
    console.log('Connected to MongoDB !');
    app.listen(3000 , ()=>{
        console.log('Server is running on port 3000');
    })
})
.catch(()=>{
    console.log('Connection failed');
});