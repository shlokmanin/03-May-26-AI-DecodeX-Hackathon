const express = require('express');
const multer = require('multer');
const pdf = require('pdf-parse');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const Analysis = require('../models/Analysis');
const { analyzeWithAI } = require('../controllers/aiAnalysis');
const auth = require('../middleware/auth');

const router = express.Router();

// Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Protected analysis upload
router.post('/upload', auth, upload.single('pastPaper'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Extract PDF text
    const dataBuffer = fs.readFileSync(req.file.path);
    const data = await pdf(dataBuffer);
    const extractedText = data.text;

    // AI Analysis
    const aiResult = await analyzeWithAI(extractedText);

    // Save to database
    const analysis = new Analysis({
      userId: req.user.userId,
      filename: req.file.originalname,
      aiResult
    });
    await analysis.save();

    res.json({ 
      success: true, 
      analysisId: analysis._id,
      aiResult 
    });
  } catch (error) {
    res.status(500).json({ message: 'Analysis failed', error: error.message });
  }
});

// Get user analyses
router.get('/my-analyses', auth, async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name');
    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analyses' });
  }
});

// Get single analysis by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const analysis = await Analysis.findOne({ 
      _id: req.params.id, 
      userId: req.user.userId 
    });
    
    if (!analysis) {
      return res.status(404).json({ message: 'Analysis not found' });
    }
    
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching analysis' });
  }
});

module.exports = router;

