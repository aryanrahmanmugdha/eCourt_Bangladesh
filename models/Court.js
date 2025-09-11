const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  courtNumber: {
    type: String,
    unique: true,
    required: true,
  },
  courtName: {
    type: String,
    required: true,
  },
  judgeName: {
    type: String,
    required: true,
  },
  schedule: [
    {
      day: { type: String, required: true },
      from: { type: String, required: true },
      to: { type: String, required: true },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Court', courtSchema);