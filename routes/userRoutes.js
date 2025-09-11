const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { 
  registerUser, 
  authUser, 
  getUserProfile, 
  updateUserProfile, 
  getUsers, 
  deleteUser, 
  updateUser,
  updateSchedule,
  getLawyerProfile,
  getJudges,
  getLawyers
} = require('../controllers/userController');

// Register a new user
router.post('/', registerUser);

// Authenticate user & get token
router.post('/login', authUser);

// Get user profile
router.get('/profile', protect, getUserProfile);

// Update user profile
router.put('/profile', protect, updateUserProfile);

// Get all users (admin only)
router.get('/', protect, roleMiddleware(['admin']), getUsers);

// Delete user (admin only)
router.delete('/:id', protect, roleMiddleware(['admin']), deleteUser);

// Update user (admin only)
router.put('/:id', protect, roleMiddleware(['admin']), updateUser);

// Update lawyer schedule (lawyer only)
router.put('/schedule', protect, roleMiddleware(['lawyer']), updateSchedule);

// Get lawyer profile by ID
router.get('/lawyers/:lawyerId', protect, getLawyerProfile);

// Get all judges
router.get('/judges', protect, getJudges);

// Get lawyers with optional role filtering
router.get('/lawyers', protect, getLawyers);

module.exports = router;