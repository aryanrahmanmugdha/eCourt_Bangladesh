const mongoose = require('mongoose');

const filingCaseSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  address: { type: String, required: true },
  contactNumber: { type: String, required: true },
  caseType: { type: String, required: true },
  causeOfAction: { type: String, required: true },
  reliefSought: { type: String, required: true },
  defendantNames: { type: String },
  defendantAddress: { type: String },
  defendantContact: { type: String },
  documents: [{ filename: String, description: String, path: String }],
  preferredCourt: { type: String, required: true },
  district: { type: String, required: true },
  expenses: { type: Number, default: 0 }, // Admin-set court fees
  judge: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  courtNumber: { type: String, default: null },
  lawyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  hearingDates: [{ type: Date, default: null }],
  status: { type: String, default: 'Pending Review' },
  verdicts: [{ type: String, default: '' }], // Judge-added verdicts
  notes: [{ type: String, default: '' }], // Judge-added notes
  judgement: { type: String, default: '' }, // Judge-added judgement
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('FilingCase', filingCaseSchema);