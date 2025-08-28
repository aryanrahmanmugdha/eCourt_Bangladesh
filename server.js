const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Loading .env variables
dotenv.config();

// Create Express app
const app = express();

// Middleware to parse JSON, with error handling for invalid JSON (skip multipart requests)
app.use((req, res, next) => {
  if (req.method === 'GET' || !req.is('application/json') || req.is('multipart/form-data')) {
    return next();
  }
  express.json()(req, res, (err) => {
    if (err instanceof SyntaxError) {
      return res.status(400).json({ message: 'Invalid JSON payload' });
    }
    next(err);
  });
});

app.use(cors());

// Import routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const faqRoutes = require('./routes/faqRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const caseReferenceRoutes = require('./routes/caseReferenceRoutes');
const ratingRoutes = require('./routes/ratingRoutes');
const caseRoutes = require('./routes/caseRoutes'); // Add this line

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/references', caseReferenceRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/cases', caseRoutes); // Add this line

// Connect to MongoDB
mongoose.set('strictQuery', true); 
mongoose.set('debug', true); 

console.log('... Attempting connection ...');
mongoose.connect(process.env.MONGO_URI, {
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



