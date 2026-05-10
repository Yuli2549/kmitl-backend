const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
  res.json({ message: "Hello Backend is Running!" });
});

app.listen(5000, () => {
  console.log('🚀 Server is running on port 5000');
});