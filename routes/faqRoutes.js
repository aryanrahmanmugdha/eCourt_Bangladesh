const express = require('express');
const router = express.Router();

const {
  submitQuestion,
  getAnsweredFAQs,
  updateQuestion,
  deleteFaq,       // user's delete of their own pending question
  deleteFAQ,       // admin's delete of any FAQ
  getUserFaqs,
  getPendingFaqs,
  answerFaq,
} = require('../controllers/faqController');

const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// Public route to get all answered FAQs
router.get('/answered', getAnsweredFAQs);

// General users routes (protected + role: general)
router.post(
  '/submit',
  protect,
  roleMiddleware(['general']),
  submitQuestion
);

// Get own questions (general user)
router.get(
  '/user',
  protect,
  roleMiddleware(['general']),
  getUserFaqs
);

// Edit own pending question (general user)
router.put(
  '/:id',
  protect,
  roleMiddleware(['general']),
  updateQuestion
);

// Delete own pending question (general user)
router.delete(
  '/:id',
  protect,
  roleMiddleware(['general']),
  deleteFaq
);

// Admin routes (protected + role: admin)

// Get all pending questions (admin)
router.get(
  '/pending',
  protect,
  roleMiddleware(['admin']),
  getPendingFaqs
);

// Answer a question (admin)
router.put(
  '/answer/:id',
  protect,
  roleMiddleware(['admin']),
  answerFaq
);

// Admin delete any FAQ
router.delete(
  '/admin/:id',
  protect,
  roleMiddleware(['admin']),
  deleteFAQ
);

module.exports = router;


