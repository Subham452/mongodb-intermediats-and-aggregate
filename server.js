require("dotenv").config();
const express = require('express');
const connectDB = require('./mongodb/mongodb');
const productRouter = require('./routes/product-routers');
const authorRouter = require('./routes/author-book-router');
const app = express();

// use middlewares
app.use(express.json());
app.use('/products', productRouter);
app.use('/novels', authorRouter);

//call other components
connectDB();

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
});

