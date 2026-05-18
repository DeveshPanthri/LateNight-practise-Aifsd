const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');

// 1. Add Candidate
// POST /api/candidates
router.post('/', async (req, res) => {
  try {
    const { name, email, skills, experience, bio } = req.body;
    const newCandidate = new Candidate({ name, email, skills, experience, bio });
    await newCandidate.save();
    res.status(201).json(newCandidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Get All Candidates
// GET /api/candidates
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
