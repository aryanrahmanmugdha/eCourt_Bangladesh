const express = require('express');
const router = express.Router();
const FilingCase = require('../models/FilingCase');
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const multer = require('multer');
const path = require('path');
const { getUserCases, adminUpdateCase, adminSetHearingDates, judgeEditHearingDates, judgeAddVerdict, getLawyersByExpertise } = require('../controllers/caseController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ storage: storage });

// File case (general user)
router.post('/', protect, roleMiddleware(['general']), upload.array('files', 10), async (req, res) => {
  console.log('Received request at /api/cases');
  console.log('Request body:', req.body);
  console.log('Uploaded files:', req.files);
  try {
    const { fullName, address, contactNumber, caseType, causeOfAction, reliefSought, defendantNames, defendantAddress, defendantContact, preferredCourt, district } = req.body;
    const documentDescriptions = JSON.parse(req.body.documentDescriptions || '[]');
    const files = req.files || [];

    if (!fullName || !address || !contactNumber || !caseType || !causeOfAction || !reliefSought || !preferredCourt || !district) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const documentData = files.length > 0 ? files.map((file, index) => ({
      filename: file.filename,
      description: documentDescriptions[index] || '',
      path: file.path,
    })) : [];

    const newFilingCase = new FilingCase({
      fullName,
      address,
      contactNumber,
      caseType,
      causeOfAction,
      reliefSought,
      defendantNames,
      defendantAddress,
      defendantContact,
      documents: documentData,
      preferredCourt,
      district,
      userId: req.user.id,
    });

    await newFilingCase.save();
    res.status(201).json({ message: 'Case filed successfully', caseId: newFilingCase._id });
  } catch (error) {
    console.error('Error details:', error);
    res.status(500).json({ message: 'Failed to file case. Please try again.', error: error.message });
  }
});

// Get user's cases
router.get('/my-cases', protect, roleMiddleware(['general']), getUserCases);

// Admin: Update case (expenses, assignments)
router.put('/:caseId/update', protect, roleMiddleware(['admin']), adminUpdateCase);

// Admin: Set hearing dates
router.put('/:caseId/hearing-dates', protect, roleMiddleware(['admin']), adminSetHearingDates);

// Judge: Edit hearing dates
router.put('/:caseId/hearing-dates/edit', protect, roleMiddleware(['judge']), judgeEditHearingDates);

// Judge: Add verdict
router.put('/:caseId/verdict', protect, roleMiddleware(['judge']), judgeAddVerdict);

// Get lawyers by expertise (for admin)
router.get('/lawyers/:caseType', protect, roleMiddleware(['admin']), getLawyersByExpertise);

module.exports = router;