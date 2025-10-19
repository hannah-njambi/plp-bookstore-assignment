const mongoose =require("mongoose"); //commonjs module  ..default
require("dotenv").config();

async function connectDB(){
await mongoose.connect(process.env.MONGODB_URI); 
console.log("Connected to MongoDB"); 
}

module.exports={connectDB,mongoose};
