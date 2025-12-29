import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const PostJob = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '', company: '', description: '', requirements: '', minCgpa: 0, eligibleDepartments: '', type: 'Full Time'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const reqs = formData.requirements.split(',').map(s => s.trim());
            const depts = formData.eligibleDepartments.split(',').map(s => s.trim());

            await api.post('/jobs', {
                ...formData,
                requirements: reqs,
                eligibleDepartments: depts
            });
            navigate('/interviewer/dashboard');
        } catch (err) {
            console.error(err);
            alert('Failed to post job');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>Post a New Job</h1>

                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                        <label className="label">Job Title</label>
                        <input type="text" name="title" className="input-field" required value={formData.title} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Company Name</label>
                        <input type="text" name="company" className="input-field" required value={formData.company} onChange={handleChange} />
                    </div>
                    <div>
                        <label className="label">Description</label>
                        <textarea name="description" className="input-field" rows="4" required value={formData.description} onChange={handleChange}></textarea>
                    </div>
                    <div>
                        <label className="label">Job Type</label>
                        <select name="type" className="input-field" value={formData.type} onChange={handleChange}>
                            <option value="Full Time">Full Time</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label className="label">Min CGPA</label>
                            <input type="number" step="0.1" name="minCgpa" className="input-field" value={formData.minCgpa} onChange={handleChange} />
                        </div>
                        <div>
                            <label className="label">Eligible Depts (Comma sep)</label>
                            <input type="text" name="eligibleDepartments" className="input-field" placeholder="CSE, ECE" value={formData.eligibleDepartments} onChange={handleChange} />
                        </div>
                    </div>
                    <div>
                        <label className="label">Skills / Tools (Comma sep)</label>
                        <input type="text" name="requirements" className="input-field" placeholder="Java, React, Figma" value={formData.requirements} onChange={handleChange} />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Publish Job</button>
                </form>
            </div>
        </div>
    );
};

export default PostJob;
