const Court = require('../models/Court');

// Get all courts
const getAllCourts = async (req, res) => {
  try {
    const courts = await Court.find().select('courtNumber courtName judgeName');
    res.json(courts);
  } catch (error) {
    console.error('Error fetching courts:', error);
    res.status(500).json({ message: 'Server error while fetching courts', error: error.message });
  }
};

// Get court by court Number
const getCourtByNumber = async (req, res) => {
  try {
    const { courtNumber } = req.params;
    const court = await Court.findOne({ courtNumber });
    if (!court) return res.status(404).json({ message: 'Court not found' });
    res.json(court);
  } catch (error) {
    console.error('Error fetching court:', error);
    res.status(500).json({ message: 'Server error while fetching court', error: error.message });
  }
};

module.exports = { getAllCourts, getCourtByNumber };