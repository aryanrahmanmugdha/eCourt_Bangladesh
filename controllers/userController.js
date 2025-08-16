const User = require('../models/User');

// Update lawyer schedule
const updateSchedule = async (req, res) => {
  try {
    const userId = req.user.id;  // From auth middleware (JWT)
    const { schedule } = req.body;

    if (!Array.isArray(schedule)) {
      return res.status(400).json({ message: 'Schedule must be an array' });
    }

    // Find user by ID
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role !== 'lawyer') {
      return res.status(403).json({ message: 'Only lawyers can update their schedule' });
    }

    user.schedule = schedule;
    await user.save();

    res.json({ message: 'Schedule updated successfully', schedule: user.schedule });
  } catch (error) {
    console.error('Error updating schedule:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  updateSchedule,
};
