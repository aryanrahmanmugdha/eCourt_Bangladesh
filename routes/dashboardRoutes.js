const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// General user dashboard
router.get('/general', protect, roleMiddleware(['general']), (req, res) => {
  res.json({
    message: 'Welcome to the General User Dashboard!',
    user: req.user,
    features: ['File a case', 'View case updates', 'Book a lawyer'],
  });
});

// Lawyer dashboard
router.get('/lawyer', protect, roleMiddleware(['lawyer']), (req, res) => {
  res.json({
    message: 'Welcome to the Lawyer Dashboard!',
    user: req.user,
    features: ['See assigned cases', 'Update case status', 'Chat with clients'],
  });
});

// Judge dashboard
router.get('/judge', protect, roleMiddleware(['judge']), (req, res) => {
  res.json({
    message: 'Welcome to the Judge Dashboard!',
    user: req.user,
    features: ['View pending cases', 'Set hearing dates', 'Close case files'],
  });
});

// Admin dashboard
router.get('/admin', protect, roleMiddleware(['admin']), (req, res) => {
  res.json({
    message: 'Welcome to the Admin Dashboard!',
    user: req.user,
    features: ['Manage users', 'View system stats', 'Assign roles'],
  });
});

module.exports = router;

