const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/mernapp')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.get('/api', (req, res) => {
  res.send({ message: "Hello from backend!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
