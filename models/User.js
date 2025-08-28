const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['general', 'lawyer', 'judge', 'admin'],
    default: 'general',
  },
  expertise: {
    type: [String], // multiple expertise
    enum: ['criminal', 'family', 'civil'],
    default: [],
  },
  schedule: {
    // for Lawyers only
    type: [
      {
        day: {
          type: String,
          enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          required: true,
        },
        from: { type: String, required: true },     
        to: { type: String, required: true },       
        location: { type: String, required: true }, 
      },
    ],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('User', userSchema);

