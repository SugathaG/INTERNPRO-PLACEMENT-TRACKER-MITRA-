import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [activeTab, setActiveTab] = useState('student');
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [studentData, setStudentData] = useState({ email: '', password: '', confirmPassword: '' });
    const [interviewerData, setInterviewerData] = useState({
        name: '', email: '', password: '', jobRole: '', company: '', employeeId: ''
    });

    const handleChange = (e) => {
        if (activeTab === 'student') {
            setStudentData({ ...studentData, [e.target.name]: e.target.value });
        } else {
            setInterviewerData({ ...interviewerData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (activeTab === 'student') {
                if (studentData.password !== studentData.confirmPassword) {
                    setError("Passwords do not match");
                    return;
                }
                await register({ email: studentData.email, password: studentData.password }, 'student');
                navigate('/student/profile'); // Redirect to profile creation after register
            } else {
                await register(interviewerData, 'interviewer');
                navigate('/interviewer/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed');
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '2rem 0' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Create Account</h2>
                    <p style={{ color: 'var(--text-scnd)' }}>Join the placement community</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '2rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '8px' }}>
                    {['student', 'interviewer'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                padding: '0.5rem',
                                borderRadius: '6px',
                                background: activeTab === tab ? 'white' : 'transparent',
                                boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                                fontWeight: 500,
                                textTransform: 'capitalize',
                                color: activeTab === tab ? 'var(--primary)' : 'var(--text-scnd)'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {error && <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    {activeTab === 'student' ? (
                        <>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">College Email (@sece.ac.in)</label>
                                <input type="email" name="email" className="input-field" placeholder="regno@sece.ac.in" required value={studentData.email} onChange={handleChange} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Password</label>
                                <input type="password" name="password" className="input-field" placeholder="••••••••" required value={studentData.password} onChange={handleChange} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label className="label">Confirm Password</label>
                                <input type="password" name="confirmPassword" className="input-field" placeholder="••••••••" required value={studentData.confirmPassword} onChange={handleChange} />
                            </div>
                        </>
                    ) : (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="label">Full Name</label>
                                    <input type="text" name="name" className="input-field" required value={interviewerData.name} onChange={handleChange} />
                                </div>
                                <div style={{ marginBottom: '1rem' }}>
                                    <label className="label">Employee ID</label>
                                    <input type="text" name="employeeId" className="input-field" required value={interviewerData.employeeId} onChange={handleChange} />
                                </div>
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Company Name</label>
                                <input type="text" name="company" className="input-field" required value={interviewerData.company} onChange={handleChange} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Your Role / Title</label>
                                <input type="text" name="jobRole" className="input-field" placeholder="e.g. HR Manager" required value={interviewerData.jobRole} onChange={handleChange} />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Work Email</label>
                                <input type="email" name="email" className="input-field" required value={interviewerData.email} onChange={handleChange} />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label className="label">Password</label>
                                <input type="password" name="password" className="input-field" required value={interviewerData.password} onChange={handleChange} />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Create Account
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-scnd)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 500 }}>Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
