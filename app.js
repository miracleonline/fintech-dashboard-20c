// app.js 
const express = require('express'); 
const app = express(); 
/*const helmet = require('helmet'); 
const rateLimit = require('express-rate-limit'); 
const xss = require('xss-clean'); 
const cors = require('cors'); */
const dotenv = require('dotenv'); 
const connectDB = require('./config/db'); 
const authRoutes = require('./routes/authRoutes'); 
const dashboardRoutes = require('./routes/dashboardRoutes'); 
const transactionRoutes = require('./routes/transactionRoutes'); 
const profileRoutes = require('./routes/profileRoutes'); 
// const adminRoutes = require('./routes/admin'); 
// const errorHandler = require('./middleware/errorHandler'); 
const healthRoute = require('./routes/health'); 
const cors = require('cors'); 


// Load environment variables 
dotenv.config(); 
// Connect DB first 
connectDB(); 
// Middleware to parse JSON 
app.use(express.json()); 
// Security Headers 
// app.use(helmet());

// Only allow frontend from a specific domain 
const allowedOrigins = ['*']; // Frontend URL 

app.use(cors({ 
origin: "*", 
credentials: true, 
})); 

// app.use(errorHandler);

app.use('/api/auth', authRoutes);
app.use('/api', dashboardRoutes);
app.use('/api/transactions', transactionRoutes);
// app.use('/api/admin', adminRoutes);
app.use('/api/profile', profileRoutes); 
app.use('/uploads', express.static('uploads')); // Serve static uploads
app.use('/api', healthRoute);

module.exports = app;