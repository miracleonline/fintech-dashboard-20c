const mongoose = require('mongoose'); 
const connectDB = async () => { 
try { 
await mongoose.connect('mongodb+srv://medi:passcode1470@cluster0.dcm7f2d.mongodb.net/?appName=Cluster0', { 
/*useNewUrlParser: true, 
useUnifiedTopology: true, */
}); 
console.log('Connected to MongoDB'); 
} catch (err) { 
console.error('MongoDB connection error:', err.message); 
process.exit(1); // Exit on failure 
} 
}; 
module.exports = connectDB; 