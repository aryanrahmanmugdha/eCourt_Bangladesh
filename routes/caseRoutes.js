const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { 
  getUserCases, 
  fileCase, 
  adminUpdateCase, 
  updateHearingDates, 
  judgeAddVerdict, 
  getLawyersByExpertise, 
  getPendingCases,
  getApprovedCases,
  uploadHearingDocuments,
  editHearingDocuments,
  getCaseById
} = require('../controllers/caseController');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log('Initialized uploads directory:', uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage, 
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only JPEG, PNG, and PDF files are allowed!'));
  }
}).array('documents', 10); // Up to 10 files

// Get user's filed cases
router.get('/my-cases', protect, getUserCases);

// File a new case
router.post('/', protect, fileCase);

// Admin updates case
router.put('/:caseId', protect, roleMiddleware(['admin']), adminUpdateCase);

// Judge updates hearing dates
router.put('/hearing-dates', protect, roleMiddleware(['judge']), updateHearingDates);

// Judge adds verdict
router.put('/:caseId/verdict', protect, roleMiddleware(['judge']), judgeAddVerdict);

// Get lawyers by expertise (for potential future use)
router.get('/lawyers/:caseType', protect, getLawyersByExpertise);

// Get pending cases for admin
router.get('/pending', protect, roleMiddleware(['admin']), getPendingCases);

// Get approved cases for admin
router.get('/approved', protect, roleMiddleware(['admin']), getApprovedCases);

// Upload hearing documents/notes for admin
router.post('/documents', protect, roleMiddleware(['admin']), (req, res, next) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      console.error('Multer error:', err);
      return res.status(400).json({ message: 'File upload error', error: err.message });
    } else if (err) {
      console.error('Upload error:', err);
      return res.status(500).json({ message: 'Server error during upload', error: err.message });
    }
    next();
  });
}, uploadHearingDocuments);

// Edit hearing documents/notes for admin
router.post('/documents/edit', protect, roleMiddleware(['admin']), (req, res, next) => {
  upload(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      console.error('Multer error:', err);
      return res.status(400).json({ message: 'File upload error', error: err.message });
    } else if (err) {
      console.error('Upload error:', err);
      return res.status(500).json({ message: 'Server error during upload', error: err.message });
    }
    next();
  });
}, editHearingDocuments);

// Get case details by caseId for admin
router.get('/:caseId', protect, roleMiddleware(['admin']), getCaseById);

module.exports = router;