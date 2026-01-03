const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors'); 
const app = express();
require('dotenv').config();

const jwt = require('jsonwebtoken');
const SECRET_KEY = 'dominion123'; // Use a strong secret key in production

// Middleware to parse JSON requests
app.use(express.json());
app.use(cors({origin:"*"})); // Enable CORS for all routes

// Connect to MongoDB
mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.nflgqcv.mongodb.net/?appName=Cluster0`)
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err.message));

// Define a simple schema and model

const SalesSchema = new mongoose.Schema({
    productName: String,
    pricePerUnit: Number,
    totalPrice: Number,
    itemId: mongoose.Schema.Types.ObjectId,
    quantitySold: Number,
    saleDate: Date,
});     

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    admin: Boolean
}); 
const chickenSchema = new mongoose.Schema({
    breed: String,
    age: Number,
    weight: Number,
});
const feeds = new mongoose.Schema({
    feedType:String,
    nutrients:Array,
    benefits:Array,
    ageGroup:String
});
//data models
const Sales = mongoose.model('Sales', SalesSchema);
const User = mongoose.model("User",UserSchema)
const Chicken = mongoose.model('Chicken', chickenSchema);
const Feed = mongoose.model('Feed', feeds);

app.get('/api/v1/home', async (req, res) => {
    // const sales = await Sales.find();
    const sales = {message:2000}
    if(sales){
        res.status(200).json(sales);
    }else{
        res.status(404).json({message: "No sales data found"});
    }
    
});

app.get('/api/v1/chickens', async (req, res) => {
    // const chickens = await Chicken.find();
    const chickens = {amount:2004}
    if(chickens){
        const chickensfound = chickens.length > 0 ? chickens : {message: "No chicken data found"};
        res.status(200).json(chickensfound);
    }else{
        res.status(404).json({message: "No chicken data found"});
    }
});

app.get('/api/v1/feeds', async (req, res) => {
    // const allFeeds = await Feed.find();
    const allFeeds = {means:9039}
    if(allFeeds){
        const feedsfound = allFeeds.length > 0 ? allfeeds : {message: "No feed data found"};
        res.status(200).json(feedsfound);
    }else{
        res.status(404).json({message: "No feed data found"});
    }
}
)


app.get('/api/v1/sales', async (req, res) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }else{
    // const sales = await Sales.find();
    const sales = [
        {
            month:"Jan",
            sales:3000,

        },
        {
            month:"Feb",
            sales:3300,
            
        },
        {
            month:"Mar",
            sales:1000,
            
        },
        {
            month:"Apr",
            sales:3020,
            
        },
        {
            month:"May",
            sales:200,
            
        },
        {
            month:"Jun",
            sales:3100,
            
        },
        {
            month:"Jul",
            sales:0,
            
        }
    ]
    if(sales){
        const salesfound = sales.length > 0 ? sales : {message: "No sales data found"};
        res.status(200).json(salesfound);
    }else{
        res.status(404).json({message: "No sales data found"});
    }}
});
app.post('/api/v1/login', async (req, res) => {
    const { username, password } = req.body;
    // const user = await User.findOne({ username, password });
    const user = {name:23,password:"hello"}
    if (user) {
        const token = jwt.sign({ id: user._id, admin: user.admin }, SECRET_KEY, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.post('/api/v1/signup', async (req, res) => {
    const { username, password, admin } = req.body;
    // const existingUser = await User.findOne({ username });
    const existingUser ={exists:true}
    if (existingUser) {
        return res.status(409).json({ message: 'Username already exists' });
    }
    // const newUser = new User({ username, password, admin });
    // await newUser.save();
    res.status(201).json({ message: 'User created successfully' });
});
// Start the server
const PORT =  3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 

