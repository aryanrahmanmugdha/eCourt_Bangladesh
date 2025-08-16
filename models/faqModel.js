const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
    trim: true,
  },
  answer: {
    type: String,
    default: '', 
  },
  status: {
    type: String,
    enum: ['pending', 'answered'],
    default: 'pending',
  },
  askedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  askedAt: {
    type: Date,
    default: Date.now,
  },
  answeredAt: Date,
});

module.exports = mongoose.model('FAQ', faqSchema);

