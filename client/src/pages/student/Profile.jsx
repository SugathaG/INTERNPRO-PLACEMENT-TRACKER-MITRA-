import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Save } from 'lucide-react';

const StudentProfile = () => {
    const { user, updateProfile } = useAuth();
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', regNo: '', department: '',
        cgpa: '', backlogs: 0, linkedin: '', interests: ''
    });
    const [msg, setMsg] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || '',
                lastName: user.lastName || '',
                regNo: user.regNo || '',
                department: user.department || '',
                cgpa: user.cgpa || '',
                backlogs: user.backlogs || 0,
                linkedin: user.linkedin || '',
                interests: user.interests ? user.interests.join(', ') : ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const interestsArray = formData.interests.split(',').map(i => i.trim());
            await updateProfile({ ...formData, interests: interestsArray });
            setMsg('Profile Updated Successfully');
            setTimeout(() => setMsg(''), 3000);
        } catch (err) {
            console.error(err);
            setMsg('Error updating profile');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>My Profile</h1>
                    {msg && <span className="badge badge-green">{msg}</span>}
                </div>

                <form onSubmit={handleSubmit} className="grid-layout" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <div>
                        <label className="label">First Name</label>
                        <input type="text" name="firstName" className="input-field" value={formData.firstName} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Last Name</label>
                        <input type="text" name="lastName" className="input-field" value={formData.lastName} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Register Number</label>
                        <input type="text" name="regNo" className="input-field" value={formData.regNo} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Department</label>
                        <select name="department" className="input-field" value={formData.department} onChange={handleChange}>
                            <option value="">Select Department</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="EEE">EEE</option>
                            <option value="MECH">MECH</option>
                            <option value="IT">IT</option>
                            <option value="AIDS">AI & DS</option>
                        </select>
                    </div>
                    <div>
                        <label className="label">CGPA</label>
                        <input type="number" step="0.01" name="cgpa" className="input-field" value={formData.cgpa} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Backlogs</label>
                        <input type="number" name="backlogs" className="input-field" value={formData.backlogs} onChange={handleChange} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <label className="label">LinkedIn Profile URL</label>
                        <input type="url" name="linkedin" className="input-field" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/..." />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                        <label className="label">Areas of Interest (comma separated)</label>
                        <input type="text" name="interests" className="input-field" value={formData.interests} onChange={handleChange} placeholder="React, Python, Machine Learning" />
                    </div>

                    <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Save size={18} /> Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentProfile;
