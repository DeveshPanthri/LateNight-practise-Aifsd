require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const candidatesRoute = require('./routes/candidates');
const matchRoute = require('./routes/match');

const app = express();
app.use(express.json());
app.use(cors());

// Default fallback MongoDB URI if not provided
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/candidate_shortlisting';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/candidates', candidatesRoute);
// The AI route is in match.js and candidate list route
app.use('/api/match', matchRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
