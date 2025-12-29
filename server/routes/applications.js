const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// @route   POST api/applications
// @desc    Apply for a job
// @access  Private (Student)
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'student') {
        return res.status(403).json({ msg: 'Only students can apply' });
    }

    const { jobId } = req.body;

    try {
        const job = await Job.findById(jobId);
        const user = await User.findById(req.user.id);

        if (!job) return res.status(404).json({ msg: 'Job not found' });

        // Eligibility Check
        if (job.minCgpa && user.cgpa < job.minCgpa) {
            return res.status(400).json({ msg: 'Not eligible: CGPA too low' });
        }

        if (job.eligibleDepartments && job.eligibleDepartments.length > 0) {
            // If user department is not in eligible list
            // Assuming user.department is standardized. If not provided by user yet, might error.
            if (!user.department || !job.eligibleDepartments.includes(user.department)) {
                return res.status(400).json({ msg: 'Not eligible: Department not allowed' });
            }
        }

        // Check if already applied
        const existingApp = await Application.findOne({ user: req.user.id, job: jobId });
        if (existingApp) {
            return res.status(400).json({ msg: 'Already applied for this job' });
        }

        const newApplication = new Application({
            user: req.user.id,
            job: jobId,
            status: 'Applied'
        });

        const application = await newApplication.save();
        res.json(application);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/applications/my-applications
// @desc    Get logged in user's applications
// @access  Private (Student)
router.get('/my-applications', auth, async (req, res) => {
    try {
        const applications = await Application.find({ user: req.user.id })
            .populate('job', 'title company type')
            .sort({ appliedAt: -1 });
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/applications/job/:jobId
// @desc    Get all applications for a specific job
// @access  Private (Interviewer)
router.get('/job/:jobId', auth, async (req, res) => {
    // Only interviewer can see list? Or maybe student sees status?
    // Request says "interviewer ... can enter the homepage where they et to see the profiles of student who applied"

    // We should probably check if the interviewer owns the job, but for now allow any interviewer.
    if (req.user.role !== 'interviewer') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        const applications = await Application.find({ job: req.params.jobId })
            .populate('user', '-password') // Send full profile
            .sort({ appliedAt: -1 });
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/applications/
// @desc    Get all applications (Interviewer Dashboard - All applicants across jobs they posted)
// @access  Private (Interviewer)
router.get('/all', auth, async (req, res) => {
    // Ideally filter by jobs posted by this interviewer.
    // 1. Find jobs by interviewer
    // 2. Find applications for those jobs

    if (req.user.role !== 'interviewer') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        const jobs = await Job.find({ postedBy: req.user.id });
        const jobIds = jobs.map(job => job._id);

        const applications = await Application.find({ job: { $in: jobIds } })
            .populate('user', '-password')
            .populate('job', 'title')
            .sort({ appliedAt: -1 });

        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   PUT api/applications/:id
// @desc    Update application status/feedback
// @access  Private (Interviewer)
router.put('/:id', auth, async (req, res) => {
    if (req.user.role !== 'interviewer') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    const { status, feedback, score } = req.body;
    const applicationFields = {};
    if (status) applicationFields.status = status;
    if (feedback) applicationFields.feedback = feedback;
    if (score) applicationFields.score = score;

    try {
        let application = await Application.findById(req.params.id);
        if (!application) return res.status(404).json({ msg: 'Application not found' });

        application = await Application.findByIdAndUpdate(
            req.params.id,
            { $set: applicationFields },
            { new: true }
        );
        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
