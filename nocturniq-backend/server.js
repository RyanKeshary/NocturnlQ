const express = require('express');
const cors = require('cors');
const path = require('path');
// .env file se PORT aur sensitive data load karne ke liye [cite: 198, 212]
require('dotenv').config(); 

// Routes Import - Ye 'routes/api.js' file ko refer kar raha hai [cite: 198, 212, 213]
const apiRoutes = require('./routes/api');

const app = express();

// .env file se PORT lega, agar wahan nahi mila toh default 5000 use karega [cite: 212]
const PORT = process.env.PORT || 5000;

// --- 1. Middleware Setup ---
// Frontend (Vite/React) se requests allow karne ke liye [cite: 207, 212]
app.use(cors()); 

// Incoming JSON requests ko handle karne ke liye (body-parser) [cite: 212, 220, 221]
app.use(express.json()); 

// Static files (images/logos) serve karne ke liye agar zaroorat ho [cite: 208, 217]
app.use(express.static(path.join(__dirname, 'public')));

// --- 2. API Routes ---
// Sabhi backend endpoints '/api' prefix ke sath access honge [cite: 213, 216]
// Example: http://localhost:5000/api/foods ya http://localhost:5000/api/scan
app.use('/api', apiRoutes); 

// --- 3. Base Endpoints ---
// Root URL check karne ke liye taaki pata chale backend up hai
app.get('/', (req, res) => {
  res.send('NocturnIQ Backend Engine is Running! 🚀');
});

// Server Health check endpoint - system monitoring ke liye [cite: 305, 311]
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Active', 
    timestamp: new Date().toISOString(),
    message: 'NocturnIQ Systems Operational' 
  });
});

// --- 4. Global Error Handling ---
// Kisi bhi unexpected error ko handle karne ke liye centralized middleware
app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err.stack);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message 
  });
});

// --- 5. Start Server ---
app.listen(PORT, () => {
  console.log(`--------------------------------------------------`);
  console.log(`🚀 NocturnIQ Server started on PORT: ${PORT}`);
  console.log(`✅ Health Check: http://localhost:${PORT}/api/health`);
  console.log(`📊 Food Database: http://localhost:${PORT}/api/foods`);
  console.log(`--------------------------------------------------`);
});