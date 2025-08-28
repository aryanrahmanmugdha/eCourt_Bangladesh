const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { updateSchedule, getLawyerProfile } = require('../controllers/userController');
const { getLawyers } = require('../controllers/lawyerController');

// Existing GET /profile route
router.get('/profile', protect, async (req, res) => {
  try {
    const user = await require('../models/User').findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /schedule - Update lawyer schedule
router.put('/schedule', protect, roleMiddleware(['lawyer']), updateSchedule);

// New GET /lawyers route
router.get('/lawyers', protect, roleMiddleware(['general', 'admin']), getLawyers);

// New GET /profile/:lawyerId route
router.get('/profile/:lawyerId', protect, roleMiddleware(['general', 'admin']), getLawyerProfile);

module.exports = router;


