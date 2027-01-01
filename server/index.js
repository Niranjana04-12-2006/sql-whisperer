require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const askGemini = require('./ai');
const runQuery = require('./db');
const { router, auth } = require('./auth');

const History = mongoose.model('History', new mongoose.Schema({
  userId: String,
  question: String,
  sql: String
}, { timestamps: true }));

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', router);

app.post('/api/ask', auth, async (req, res) => {
  try {
    const { question } = req.body;
    const { sql, explanation } = await askGemini(question);
    const rows = runQuery(sql);
    await History.create({ userId: req.userId, question, sql });
    res.json({ sql, explanation, rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/history', auth, async (req, res) => {
  const items = await History.find({ userId: req.userId }).sort({ createdAt: -1 }).limit(20);
  res.json(items);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () => console.log('Server running on port 5000'));
  })
  .catch(err => console.log(err.message));