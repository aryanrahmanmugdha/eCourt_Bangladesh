const FilingCase = require('../models/FilingCase');
const User = require('../models/User');

// get filed cases
const getUserCases = async (req, res) => {
  try {
    const cases = await FilingCase.find({ userId: req.user._id }).populate('judge lawyer userId', 'name role');
    res.json(cases);
  } catch (error) {
    console.error('Error fetching user cases:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin kaam
const adminUpdateCase = async (req, res) => {
  try {
    const { expenses, judge, courtNumber, lawyer } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });

    caseData.expenses = expenses || caseData.expenses;
    caseData.judge = judge || caseData.judge;
    caseData.courtNumber = courtNumber || caseData.courtNumber;
    caseData.lawyer = lawyer || caseData.lawyer;
    caseData.status = 'Under Review';
    await caseData.save();
    res.json(caseData);
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin hearing dates
const adminSetHearingDates = async (req, res) => {
  try {
    const { hearingDates } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });

    caseData.hearingDates = hearingDates;
    caseData.status = 'Scheduled';
    await caseData.save();
    res.json(caseData);
  } catch (error) {
    console.error('Error setting hearing dates:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Edit hearing dates (judge)
const judgeEditHearingDates = async (req, res) => {
  try {
    const { hearingDates } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (caseData.judge && caseData.judge.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });

    caseData.hearingDates = hearingDates;
    await caseData.save();
    res.json(caseData);
  } catch (error) {
    console.error('Error editing hearing dates:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add verdict, notes, judgement
const judgeAddVerdict = async (req, res) => {
  try {
    const { verdicts, notes, judgement } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (caseData.judge && caseData.judge.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });

    caseData.verdicts = verdicts || caseData.verdicts;
    caseData.notes = notes || caseData.notes;
    caseData.judgement = judgement || caseData.judgement;
    caseData.status = 'Verdict Issued';
    await caseData.save();
    res.json(caseData);
  } catch (error) {
    console.error('Error adding verdict:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// get lawyers 
const getLawyersByExpertise = async (req, res) => {
  try {
    const { caseType } = req.params;
    const lawyers = await User.find({ role: 'lawyer', expertise: caseType });
    res.json(lawyers);
  } catch (error) {
    console.error('Error fetching lawyers:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getUserCases, adminUpdateCase, adminSetHearingDates, judgeEditHearingDates, judgeAddVerdict, getLawyersByExpertise };