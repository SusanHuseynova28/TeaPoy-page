const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ message: 'Backend işləyir!' });
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda işləyir`);
});