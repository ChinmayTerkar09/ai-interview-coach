const express = require('express');
const Session = require('../models/Session');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { jobTitle, jobDesc, answers, atsScore, atsFeedback, duration } = req.body;
    const avgScore = answers?.length
      ? Math.round(answers.reduce((a, b) => a + (b.score || 0), 0) / answers.length * 10) / 10
      : 0;
    const session = await Session.create({
      user: req.user.id, jobTitle, jobDesc, answers, avgScore, atsScore, atsFeedback, duration
    });
    res.status(201).json(session);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/my', auth, async (req, res) => {
  try {
    const sessions = await Session.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(20);
    res.json(sessions);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json(session);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
