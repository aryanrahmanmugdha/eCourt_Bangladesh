const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { submitRating, getLawyerRatings, updateRating, deleteRating } = require('../controllers/ratingController');

router.post('/', protect, submitRating);
router.get('/lawyer/:lawyerId', protect, getLawyerRatings);
router.put('/:ratingId', protect, updateRating);
router.delete('/:ratingId', protect, deleteRating);

module.exports = router;