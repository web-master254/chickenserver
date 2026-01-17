const connectDatabase = require("./config/db")
const express = require('express');
const cors = require('cors'); 
const app = express();
const chickenRoutes = require('./routes/chickenRoutes');
const salesRoutes = require('./routes/salesRoutes')
const expenseRoutes = require("./routes/expenseRoutes");
const userRoutes = require("./routes/usersRoutes")
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'dominion123'; // Use a strong secret key in production
connectDatabase()
// Middleware to parse JSON requests
app.use(express.json());
app.use(cors({origin:"*"})); // Enable CORS for all routes
app.use('/api/v1', chickenRoutes);
app.use('/api/v1', salesRoutes);
app.use('/api/v1', expenseRoutes);
app.use('/api/v1', userRoutes);



// Start the server
const PORT =  3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 

