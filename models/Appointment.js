const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  lawyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  generalUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  requestedDate: {
    type: Date,
    required: true,
  },
  requestedTimeFrom: {
    type: String, 
    required: true,
  },
  requestedTimeTo: {
    type: String, 
    required: true,
  },
  location: {
    type: String, 
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  respondedAt: Date, 
});

module.exports = mongoose.model('Appointment', appointmentSchema);

