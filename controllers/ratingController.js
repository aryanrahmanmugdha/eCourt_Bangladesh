const Rating = require('../models/Rating');

const submitRating = async (req, res) => {
  const { lawyerId, rating, review, suggestion } = req.body;
  const userId = req.user.id;

  try {
    const newRating = new Rating({
      user: userId,
      lawyer: lawyerId,
      rating,
      review,
      suggestion,
    });
    await newRating.save();
    res.status(201).json({ message: 'Feedback submitted', rating: newRating });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getLawyerRatings = async (req, res) => {
  const { lawyerId } = req.params;
  try {
    const ratings = await Rating.find({ lawyer: lawyerId }).populate('user', 'name role');
    res.json(ratings);
  } catch (error) {
    console.error('Error fetching ratings:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const updateRating = async (req, res) => {
  const { ratingId } = req.params;
  const { rating, review, suggestion } = req.body;
  try {
    const updatedRating = await Rating.findByIdAndUpdate(
      ratingId,
      { rating, review, suggestion },
      { new: true }
    );
    res.json(updatedRating);
  } catch (error) {
    console.error('Error updating feedback:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteRating = async (req, res) => {
  const { ratingId } = req.params;
  try {
    await Rating.findByIdAndDelete(ratingId);
    res.json({ message: 'Feedback deleted' });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { submitRating, getLawyerRatings, updateRating, deleteRating };