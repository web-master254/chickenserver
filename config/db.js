const mongoose = require("mongoose");
const {config} = require("dotenv");

config({path:"../.env"})

 const connectDatabase = async ()=>{
   await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.nflgqcv.mongodb.net/?appName=Cluster0`)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err.message));
}

module.exports = connectDatabase;