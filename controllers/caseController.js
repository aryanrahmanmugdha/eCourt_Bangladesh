const FilingCase = require('../models/FilingCase');
const User = require('../models/User');
const fs = require('fs');
const path = require('path');

// Get user's filed cases
const getUserCases = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    const cases = await FilingCase.find({ userId: req.user._id })
      .populate({
        path: 'judge prosecutionLawyer defenseLawyer userId',
        select: 'name role',
        match: { _id: { $exists: true } }
      })
      .sort({ lastUpdated: -1 });
    if (!cases || cases.length === 0) {
      return res.status(404).json({ message: 'No cases found for this user' });
    }
    res.json(cases);
  } catch (error) {
    console.error('Error fetching user cases:', error);
    res.status(500).json({ message: 'Server error while fetching cases', error: error.message });
  }
};

// File a new case with simple case ID
const fileCase = async (req, res) => {
  try {
    const { caseType, details, fullName, address, contactNumber, causeOfAction, reliefSought, defendantNames, defendantAddress, defendantContact, preferredCourt, district } = req.body;
    if (!caseType || !details || !req.user._id) {
      return res.status(400).json({ message: 'Case type, details, and user authentication are required' });
    }

    const year = new Date().getFullYear();
    const count = await FilingCase.countDocuments({ caseId: new RegExp(`^BD-${year}-\\d{4}$`) });
    const caseId = `BD-${year}-${(count + 1).toString().padStart(4, '0')}`;

    const newCase = new FilingCase({
      userId: req.user._id,
      caseType,
      details,
      fullName,
      address,
      contactNumber,
      causeOfAction,
      reliefSought,
      defendantNames,
      defendantAddress,
      defendantContact,
      preferredCourt,
      district,
      documents: [],
      caseId,
    });

    await newCase.save();
    res.status(201).json({ message: 'Case filed successfully', case: newCase });
  } catch (error) {
    console.error('Error filing case:', error);
    res.status(500).json({ message: 'Server error during case filing', error: error.message });
  }
};

// Admin approves and updates case details
const adminUpdateCase = async (req, res) => {
  try {
    const { expenses, judge, courtNumber, prosecutionLawyer, defenseLawyer, status, firstHearingDate } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    if (caseData.status !== 'Pending') return res.status(400).json({ message: 'Case already processed' });

    if (!judge || !courtNumber || !prosecutionLawyer || !defenseLawyer || !firstHearingDate) {
      return res.status(400).json({ message: 'Judge, court number, prosecution lawyer, defense lawyer, and first hearing date are required for approval' });
    }

    caseData.expenses = expenses || caseData.expenses;
    caseData.judge = judge;
    caseData.courtNumber = courtNumber;
    caseData.prosecutionLawyer = prosecutionLawyer;
    caseData.defenseLawyer = defenseLawyer;
    caseData.status = status || 'Under Review';
    caseData.firstHearingDate = new Date(firstHearingDate);
    caseData.lastUpdated = new Date();
    await caseData.save();

    res.json(caseData);
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update hearing dates (judge only after admin approval)
const updateHearingDates = async (req, res) => {
  try {
    const { caseId, hearingDates, status } = req.body;
    const caseRecord = await FilingCase.findOne({ caseId });
    if (!caseRecord) return res.status(404).json({ message: 'Case not found' });
    const isJudge = req.user.role === 'judge' && caseRecord.judge?.toString() === req.user._id.toString();
    if (!isJudge) return res.status(403).json({ message: 'Only assigned judge can update hearing dates' });
    if (caseRecord.status === 'Pending') return res.status(400).json({ message: 'Case not yet approved by admin' });

    caseRecord.hearingDates = hearingDates || caseRecord.hearingDates;
    caseRecord.status = status || 'In Progress';
    caseRecord.lastUpdated = new Date();
    await caseRecord.save();

    res.json({ message: 'Hearing dates updated', case: caseRecord });
  } catch (error) {
    console.error('Error updating hearing dates:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add verdict, notes, judgement
const judgeAddVerdict = async (req, res) => {
  try {
    const { verdicts, notes, judgement, status } = req.body;
    const caseData = await FilingCase.findById(req.params.caseId);
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (caseData.judge && caseData.judge.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });

    caseData.verdicts = verdicts || caseData.verdicts;
    caseData.notes = notes || caseData.notes;
    caseData.judgement = judgement || caseData.judgement;
    caseData.status = status || 'Verdict Issued';
    caseData.lastUpdated = new Date();
    await caseData.save();

    res.json(caseData);
  } catch (error) {
    console.error('Error adding verdict:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get lawyers by expertise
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

// Get pending cases for admin
const getPendingCases = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    const cases = await FilingCase.find({ status: 'Pending' })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(cases);
  } catch (error) {
    console.error('Error fetching pending cases:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get approved cases for admin
const getApprovedCases = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    const cases = await FilingCase.find({ status: { $ne: 'Pending' } })
      .populate('userId judge prosecutionLawyer defenseLawyer', 'name')
      .sort({ lastUpdated: -1 });
    res.json(cases);
  } catch (error) {
    console.error('Error fetching approved cases:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Upload and update hearing documents/notes for admin
const uploadHearingDocuments = async (req, res) => {
  try {
    const { caseId, notes } = req.body;
    console.log('Upload request:', { caseId, notes, filesReceived: req.files ? req.files.length : 0 });
    const caseData = await FilingCase.findOne({ caseId });
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    if (caseData.status === 'Pending') return res.status(400).json({ message: 'Case must be approved first' });

    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
      console.log('Created uploads directory:', uploadDir);
    }

    let newDocuments = [];
    if (req.files && req.files.length > 0) {
      newDocuments = req.files.map(file => {
        console.log('File saved:', file.path);
        return file.path;
      });
      if (newDocuments.length > 0) {
        caseData.documents = newDocuments;
      }
    } else {
      console.log('No files uploaded');
    }

    if (notes) {
      caseData.notes = [{ text: notes, date: new Date(), edited: false }];
    } else if (newDocuments.length === 0) {
      return res.status(400).json({ message: 'At least notes or documents are required' });
    }

    caseData.lastUpdated = new Date();
    await caseData.save();
    console.log('Case saved successfully:', caseData._id);

    const response = {
      message: 'Documents and notes updated successfully',
      documents: caseData.documents,
      notes: caseData.notes || [],
    };
    res.json(response);
  } catch (error) {
    console.error('Error uploading documents/notes:', error.stack);
    res.status(500).json({ message: 'Server error while uploading documents/notes', error: error.message });
  }
};

// Edit hearing documents/notes for admin
const editHearingDocuments = async (req, res) => {
  try {
    const { caseId, newDocument, newNote } = req.body;
    console.log('Edit request:', { caseId, newDocument, newNote, filesReceived: req.files ? req.files.length : 0 });
    const caseData = await FilingCase.findOne({ caseId });
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    if (caseData.status === 'Pending') return res.status(400).json({ message: 'Case must be approved first' });

    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
      console.log('Created uploads directory:', uploadDir);
    }

    if (req.files && req.files.length > 0) {
      caseData.documents = [req.files[0].path];
      console.log('File saved:', req.files[0].path);
    } else if (newDocument) {
      caseData.documents = [newDocument];
    }

    if (newNote) {
      caseData.notes = [{ text: newNote, date: new Date(), edited: true }];
    } else if (!newDocument && !(req.files && req.files.length > 0)) {
      return res.status(400).json({ message: 'At least new note or document is required for editing' });
    }

    caseData.lastUpdated = new Date();
    await caseData.save();
    console.log('Case edited successfully:', caseData._id);

    const response = {
      message: 'Documents or notes edited successfully',
      documents: caseData.documents,
      notes: caseData.notes || [],
    };
    res.json(response);
  } catch (error) {
    console.error('Error editing documents/notes:', error.stack);
    res.status(500).json({ message: 'Server error while editing documents/notes', error: error.message });
  }
};

// Get case details by caseId for admin
const getCaseById = async (req, res) => {
  try {
    const { caseId } = req.params;
    const caseData = await FilingCase.findOne({ caseId })
      .populate('userId judge prosecutionLawyer defenseLawyer', 'name role');
    if (!caseData) return res.status(404).json({ message: 'Case not found' });
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });

    const response = {
      documents: caseData.documents,
      notes: caseData.notes || [],
      status: caseData.status,
    };
    res.json(response);
  } catch (error) {
    console.error('Error fetching case:', error.stack);
    res.status(500).json({ message: 'Server error while fetching case', error: error.message });
  }
};

module.exports = { getUserCases, fileCase, adminUpdateCase, updateHearingDates, judgeAddVerdict, getLawyersByExpertise, getPendingCases, getApprovedCases, uploadHearingDocuments, editHearingDocuments, getCaseById };