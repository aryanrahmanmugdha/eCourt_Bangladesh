const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const {
  getLawyers,
  requestAppointment,
  getAppointmentRequests,
  respondToAppointment,
} = require('../controllers/appointmentController');

// Public: get all lawyers with schedules
router.get('/lawyers', getLawyers);

// General user requests appointment 
router.post('/request', protect, roleMiddleware(['general']), requestAppointment);

// Lawyer views their appointment requests 
router.get('/requests', protect, roleMiddleware(['lawyer']), getAppointmentRequests);

// Lawyer accepts/rejects an appointment 
router.put('/respond/:appointmentId', protect, roleMiddleware(['lawyer']), respondToAppointment);

module.exports = router;

