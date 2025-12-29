const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    description: { type: String, required: true },
    requirements: { type: [String] }, // e.g. ["Python", "React"]
    minCgpa: { type: Number, default: 0 },
    eligibleDepartments: { type: [String], default: [] }, // e.g. ["CSE", "ECE"]
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Interviewer' },
    createdAt: { type: Date, default: Date.now },
    type: { type: String, enum: ['Full Time', 'Internship'], default: 'Full Time' }
});

module.exports = mongoose.model('Job', JobSchema);
