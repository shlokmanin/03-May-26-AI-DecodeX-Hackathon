const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  aiResult: {
    topics: [{
      name: String,
      frequency: Number,
      priority: String, // high, medium, low
      difficulty: String // easy, medium, hard
    }],
    studyPlan: [{
      day: Number,
      topics: [String],
      hours: Number
    }],
    trends: {
      yearWise: [Object],
      difficultyDistribution: Object
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Analysis', analysisSchema);

