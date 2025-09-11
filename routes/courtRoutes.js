const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { getAllCourts, getCourtByNumber } = require('../controllers/courtController');

// Get all courts 
router.get('/', protect, getAllCourts);

// Get court by courtNumber 
router.get('/:courtNumber', protect, getCourtByNumber);

module.exports = router;