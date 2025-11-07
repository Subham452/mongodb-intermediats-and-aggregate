
// const mongoose = require('mongoose');

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGODB_CONNECTION);
//         console.log("Successfully connected mongodb");;
//     }

//     catch (err) {
//         console.log("MONGODB ERROR : ", err);
//     }
// }

// module.exports = connectDB;


const mongoose = require('mongoose');

const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGODB_CONNECTION);
        console.log("Successfully connected to mongodb");
    }
    catch(err){
        console.log("connection error: ", err);
    }
}

module.exports = connectDB;


