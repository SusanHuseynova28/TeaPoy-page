require('dotenv').config(); // EN ÜSTE TAŞIYIN
const express = require('express');
const app = express();
const cors = require('cors');
const ConnectionDb = require('./db/ConnectionDb');
const authRoutes = require('./routes/authRoutes'); 

// Önce environment variables'ları kontrol et
console.log('Environment check:');
console.log('PORT:', process.env.PORT);
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✓ Defined' : '✗ Undefined');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✓ Defined' : '✗ Undefined');

// Database connection
ConnectionDb();

// CORS Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.get('/api', (req, res) => {
  res.json({ message: 'Backend işləyir!' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'Server error' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}...`));