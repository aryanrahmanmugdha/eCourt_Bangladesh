const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Loading .env variables
dotenv.config();

// Create Express app
const app = express();

// Middleware to parse JSON, with error handling
app.use(express.json((err, req, res, next) => {
  if (err instanceof SyntaxError) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
  next();
}));

app.use(cors());

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const faqRoutes = require('./routes/faqRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const caseReferenceRoutes = require('./routes/caseReferenceRoutes');
const ratingRoutes = require('./routes/ratingRoutes');
const caseRoutes = require('./routes/caseRoutes');
const courtRoutes = require('./routes/courtRoutes'); // Ensure this is included if added previously

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/references', caseReferenceRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/cases', caseRoutes);
app.use('/api/courts', courtRoutes); // Include if court feature is implemented

// Connect to MongoDB
mongoose.set('strictQuery', true);
mongoose.set('debug', true);

console.log('... Attempting connection ...');
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecourt', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('Connected to MongoDB');
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server is running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });

// Catch-all for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;