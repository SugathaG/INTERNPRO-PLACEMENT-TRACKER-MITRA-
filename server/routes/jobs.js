const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Job = require('../models/Job');

// @route   POST api/jobs
// @desc    Create a job
// @access  Private (Interviewer)
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'interviewer') {
        return res.status(403).json({ msg: 'Authorization denied. Only interviewers can post jobs.' });
    }

    try {
        const newJob = new Job({
            ...req.body,
            postedBy: req.user.id
        });

        const job = await newJob.save();
        res.json(job);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/jobs
// @desc    Get all jobs (with optional filters)
// @access  Private (Both)
router.get('/', auth, async (req, res) => {
    try {
        const { role, minCgpa, department, type } = req.query;

        let query = {};

        if (role) {
            query.title = { $regex: role, $options: 'i' };
        }
        if (type) {
            query.type = type;
        }

        // Complex filtering for compatibility logic can also happen on frontend, 
        // but let's support basic query filtering here.

        const jobs = await Job.find(query).sort({ createdAt: -1 }).populate('postedBy', 'name company');
        res.json(jobs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
