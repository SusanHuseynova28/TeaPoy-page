const express = require('express');
const app = express();
const PORT = 3001;
require('dotenv').config();
const cors = require('cors');
const path = require('path');
const connection = require('./db/ConnectionDb');
const authRoutes = require('./routes/authRoutes'); 

app.use(express.json());


app.use("/api/auth", authRoutes);

app.get('/api', (req, res) => {
  res.json({ message: 'Backend işləyir!' });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Server running on port ${port}...`));
