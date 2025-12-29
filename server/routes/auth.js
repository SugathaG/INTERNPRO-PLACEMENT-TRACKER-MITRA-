const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Interviewer = require('../models/Interviewer');
const auth = require('../middleware/authMiddleware');

const jwtSecret = process.env.JWT_SECRET || 'secret';

// @route   POST api/auth/register/student
// @desc    Register a student
// @access  Public
router.post('/register/student', async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email.endsWith('@sece.ac.in')) {
            return res.status(400).json({ msg: 'Email must end with @sece.ac.in' });
        }

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        user = new User(req.body);

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const payload = {
            id: user.id,
            role: 'student'
        };

        jwt.sign(payload, jwtSecret, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            res.json({ token, role: 'student' });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/login/student
// @desc    Auth student & get token
// @access  Public
router.post('/login/student', async (req, res) => {
    const { email, password } = req.body;

    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            id: user.id,
            role: 'student'
        };

        jwt.sign(payload, jwtSecret, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            res.json({ token, role: 'student' });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/register/interviewer
// @desc    Register an interviewer
// @access  Public
router.post('/register/interviewer', async (req, res) => {
    const { email, password, name, jobRole, company, employeeId } = req.body;

    try {
        let interviewer = await Interviewer.findOne({ email });
        if (interviewer) {
            return res.status(400).json({ msg: 'Interviewer already exists' });
        }

        interviewer = new Interviewer(req.body);

        const salt = await bcrypt.genSalt(10);
        interviewer.password = await bcrypt.hash(password, salt);

        await interviewer.save();

        const payload = {
            id: interviewer.id,
            role: 'interviewer'
        };

        jwt.sign(payload, jwtSecret, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            res.json({ token, role: 'interviewer' });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/auth/login/interviewer
// @desc    Auth interviewer & get token
// @access  Public
router.post('/login/interviewer', async (req, res) => {
    const { email, password } = req.body;

    try {
        let interviewer = await Interviewer.findOne({ email });
        if (!interviewer) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, interviewer.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Invalid Credentials' });
        }

        const payload = {
            id: interviewer.id,
            role: 'interviewer'
        };

        jwt.sign(payload, jwtSecret, { expiresIn: 360000 }, (err, token) => {
            if (err) throw err;
            res.json({ token, role: 'interviewer' });
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', auth, async (req, res) => {
    try {
        if (req.user.role === 'student') {
            const user = await User.findById(req.user.id).select('-password');
            res.json(user);
        } else {
            const interviewer = await Interviewer.findById(req.user.id).select('-password');
            res.json(interviewer);
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   PUT api/auth/profile
// @desc    Update student profile
// @access  Private (Student)
router.put('/profile', auth, async (req, res) => {
    // Only for students in this implementation as per request specificity for user profile fields
    if (req.user.role !== 'student') return res.status(403).json({ msg: 'Not authorized' });

    const { firstName, lastName, regNo, department, cgpa, backlogs, linkedin, interests } = req.body;

    // Build profile object
    const profileFields = {};
    if (firstName) profileFields.firstName = firstName;
    if (lastName) profileFields.lastName = lastName;
    if (regNo) profileFields.regNo = regNo;
    if (department) profileFields.department = department;
    if (cgpa) profileFields.cgpa = cgpa;
    if (backlogs !== undefined) profileFields.backlogs = backlogs;
    if (linkedin) profileFields.linkedin = linkedin;
    if (interests) profileFields.interests = interests;

    try {
        let user = await User.findById(req.user.id);
        if (user) {
            user = await User.findByIdAndUpdate(
                req.user.id,
                { $set: profileFields },
                { new: true }
            );
            return res.json(user);
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
