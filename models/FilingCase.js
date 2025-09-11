const mongoose = require('mongoose');

const filingCaseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  caseType: {
    type: String,
    required: true,
  },
  details: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
  },
  address: {
    type: String,
  },
  contactNumber: {
    type: String,
  },
  causeOfAction: {
    type: String,
  },
  reliefSought: {
    type: String,
  },
  defendantNames: [{
    type: String,
  }],
  defendantAddress: {
    type: String,
  },
  defendantContact: {
    type: String,
  },
  preferredCourt: {
    type: String,
  },
  district: {
    type: String,
  },
  documents: [{
    type: String, 
  }],
  caseId: {
    type: String,
    unique: true,
  },
  expenses: {
    type: Number,
    default: 0,
  },
  judge: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  prosecutionLawyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  defenseLawyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  courtNumber: {
    type: String,
  },
  status: {
    type: String,
    default: 'Pending',
  },
  firstHearingDate: {
    type: Date,
  },
  hearingDates: [{
    type: Date,
  }],
  verdicts: [{
    type: String,
  }],
  notes: [{
    text: { type: String },
    date: { type: Date, default: Date.now },
    edited: { type: Boolean, default: false }
  }],
  judgement: {
    type: String,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, {
  strictPopulate: false, 
});

filingCaseSchema.index({ caseId: 1 }, { unique: true, background: true });
filingCaseSchema.index({ caseType: 'text', district: 'text', defendantNames: 'text', status: 'text', caseId: 1, createdAt: -1 }, { background: true });

module.exports = mongoose.model('FilingCase', filingCaseSchema);