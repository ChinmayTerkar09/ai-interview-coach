const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  question:    { type: String },
  difficulty:  { type: String, enum: ['Easy','Medium','Hard'] },
  userAnswer:  { type: String },
  feedback:    { type: String },
  score:       { type: Number, min: 0, max: 10 },
  timeTaken:   { type: Number }  // seconds
});

const sessionSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jobTitle:    { type: String },
  jobDesc:     { type: String },
  answers:     [answerSchema],
  avgScore:    { type: Number, default: 0 },
  atsScore:    { type: Number, default: 0 },
  atsFeedback: { type: String },
  duration:    { type: Number },  // total seconds
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', sessionSchema);
