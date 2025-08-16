const FAQ = require('../models/faqModel');

// Submit question by general user
const submitQuestion = async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    const faq = new FAQ({
      question,
      askedBy: req.user.id,
      status: 'pending',
    });

    await faq.save();
    res.status(201).json({ message: 'Question submitted successfully', question: faq });
  } catch (err) {
    console.error('Submit question error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all answered FAQs (public)
const getAnsweredFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find({ status: 'answered' })
      .populate('askedBy', 'name email')
      .sort({ answeredAt: -1 });
    res.json(faqs);
  } catch (err) {
    console.error('Get answered FAQs error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get own FAQs for general user
const getUserFaqs = async (req, res) => {
  try {
    const faqs = await FAQ.find({ askedBy: req.user.id }).sort({ askedAt: -1 });
    res.json(faqs);
  } catch (err) {
    console.error('Get user FAQs error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update own pending question (general user)
const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const { question } = req.body;

    if (!question || question.trim() === '') {
      return res.status(400).json({ message: 'Question text is required' });
    }

    const faq = await FAQ.findById(id);

    if (!faq) {
      return res.status(404).json({ message: 'Question not found' });
    }

    if (faq.askedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this question' });
    }

    if (faq.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending questions can be edited' });
    }

    faq.question = question;
    await faq.save();

    res.json({ message: 'Question updated successfully', question: faq });
  } catch (err) {
    console.error('Update question error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete own pending question (general user)
const deleteFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FAQ.findById(id);

    if (!faq) {
      return res.status(404).json({ message: 'Question not found' });
    }

    if (faq.askedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this question' });
    }

    if (faq.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending questions can be deleted' });
    }

    await faq.deleteOne();

    res.json({ message: 'Question deleted successfully' });
  } catch (err) {
    console.error('Delete question error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: Get all pending FAQs
const getPendingFaqs = async (req, res) => {
  try {
    const faqs = await FAQ.find({ status: 'pending' }).populate('askedBy', 'name email').sort({ askedAt: -1 });
    res.json(faqs);
  } catch (err) {
    console.error('Get pending FAQs error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: Answer a question
const answerFaq = async (req, res) => {
  try {
    const { id } = req.params;
    const { answer } = req.body;

    if (!answer || answer.trim() === '') {
      return res.status(400).json({ message: 'Answer text is required' });
    }

    const faq = await FAQ.findById(id);

    if (!faq) {
      return res.status(404).json({ message: 'Question not found' });
    }

    if (faq.status === 'answered') {
      return res.status(400).json({ message: 'Question is already answered' });
    }

    faq.answer = answer;
    faq.status = 'answered';
    faq.answeredAt = Date.now();

    await faq.save();

    res.json({ message: 'Question answered successfully', faq });
  } catch (err) {
    console.error('Answer FAQ error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin: Delete any FAQ
const deleteFAQ = async (req, res) => {
  try {
    const { id } = req.params;

    const faq = await FAQ.findById(id);

    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }

    await faq.deleteOne();

    res.json({ message: 'FAQ deleted successfully' });
  } catch (err) {
    console.error('Delete FAQ error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitQuestion,
  getAnsweredFAQs,
  getUserFaqs,
  updateQuestion,
  deleteFaq,
  getPendingFaqs,
  answerFaq,
  deleteFAQ,
};



