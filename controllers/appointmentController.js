const Appointment = require('../models/Appointment');
const User = require('../models/User');

// Get all lawyers with basic info and schedule
const getLawyers = async (req, res) => {
  try {
    const lawyers = await User.find({ role: 'lawyer' }).select('name email expertise schedule');
    res.json(lawyers);
  } catch (error) {
    console.error('Error fetching lawyers:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Request appointment 
const requestAppointment = async (req, res) => {
  try {
    const generalUserId = req.user.id;
    const { lawyerId, requestedDate, requestedTimeFrom, requestedTimeTo, location } = req.body;

    if (!lawyerId || !requestedDate || !requestedTimeFrom || !requestedTimeTo || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if lawyer exists
    const lawyer = await User.findById(lawyerId);
    if (!lawyer || lawyer.role !== 'lawyer') {
      return res.status(400).json({ message: 'Invalid lawyer ID' });
    }

   //lawyer schedule (not implemented)

    const appointment = new Appointment({
      lawyer: lawyerId,
      generalUser: generalUserId,
      requestedDate,
      requestedTimeFrom,
      requestedTimeTo,
      location,
    });

    await appointment.save();

    res.status(201).json({ message: 'Appointment requested successfully', appointment });
  } catch (error) {
    console.error('Error requesting appointment:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Lawyer views appointment requests to them
const getAppointmentRequests = async (req, res) => {
  try {
    if (req.user.role !== 'lawyer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const appointments = await Appointment.find({ lawyer: req.user.id })
      .populate('generalUser', 'name email')
      .sort({ createdAt: -1 });

    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Lawyer accepts or rejects an appointment
const respondToAppointment = async (req, res) => {
  try {
    if (req.user.role !== 'lawyer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { appointmentId } = req.params;
    const { status } = req.body; 

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    if (appointment.lawyer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to respond to this appointment' });
    }

    appointment.status = status;
    appointment.respondedAt = Date.now();

    await appointment.save();

    res.json({ message: `Appointment ${status}`, appointment });
  } catch (error) {
    console.error('Error responding to appointment:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getLawyers,
  requestAppointment,
  getAppointmentRequests,
  respondToAppointment,
};


