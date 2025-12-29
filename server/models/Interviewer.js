const mongoose = require('mongoose');

const InterviewerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    jobRole: { type: String, required: true }, // The role they are hiring for or their title
    company: { type: String, required: true },
    employeeId: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Interviewer', InterviewerSchema);
