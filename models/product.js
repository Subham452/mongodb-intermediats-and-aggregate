
// const mongoose = require('mongoose');

// const productSchema = mongoose.Schema({
//     name: String,
//     category: String,
//     price: Number,
//     inStock: Bollean,
//     tags: [String],
    
// });

// const productModel = mongoose.model("products", productSchema);

// module.exports = {
//     productModel,
// }





const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: {
        type:String,
    },
    category:{
        type: String,
    },
    price:{
        type: Number,
    },
    inStock:{
        type: Boolean,
    },
    tags:{
        type: [String],
    },
    createdOn:{
        type:Date,
        default: Date.now,
    }
},{
    timestamps: true,
});

const products = mongoose.model("products", productSchema);

module.exports={
    products
}



