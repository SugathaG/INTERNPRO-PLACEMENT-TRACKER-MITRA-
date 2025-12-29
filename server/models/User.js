const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    firstName: { type: String, required: false },
    lastName: { type: String, required: false },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: function (v) {
                return /@sece\.ac\.in$/.test(v);
            },
            message: props => `${props.value} is not a valid college email! Must end with @sece.ac.in`
        }
    },
    password: { type: String, required: true },
    regNo: { type: String, required: false }, // Used for lookup
    department: { type: String, required: false },
    cgpa: { type: Number, required: false },
    backlogs: { type: Number, default: 0 },
    linkedin: { type: String, required: false },
    interests: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
