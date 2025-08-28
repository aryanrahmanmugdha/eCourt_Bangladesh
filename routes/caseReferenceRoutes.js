const express = require('express');
const { fetchCases } = require('../controllers/caseReferenceController');

const router = express.Router();

router.get('/search', fetchCases);

module.exports = router;