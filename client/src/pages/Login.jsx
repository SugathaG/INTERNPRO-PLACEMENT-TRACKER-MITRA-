import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [activeTab, setActiveTab] = useState('student');
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(formData.email, formData.password, activeTab);
            navigate(activeTab === 'student' ? '/student/dashboard' : '/interviewer/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)' }}>
            <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-main)' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--text-scnd)' }}>Login to access the placement portal</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '2rem', background: '#f1f5f9', padding: '0.25rem', borderRadius: '8px' }}>
                    <button
                        onClick={() => setActiveTab('student')}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: activeTab === 'student' ? 'white' : 'transparent',
                            boxShadow: activeTab === 'student' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            fontWeight: 500,
                            color: activeTab === 'student' ? 'var(--primary)' : 'var(--text-scnd)'
                        }}
                    >
                        Student
                    </button>
                    <button
                        onClick={() => setActiveTab('interviewer')}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '6px',
                            background: activeTab === 'interviewer' ? 'white' : 'transparent',
                            boxShadow: activeTab === 'interviewer' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            fontWeight: 500,
                            color: activeTab === 'interviewer' ? 'var(--primary)' : 'var(--text-scnd)'
                        }}
                    >
                        Interviewer
                    </button>
                </div>

                {error && <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label className="label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="input-field"
                            placeholder={activeTab === 'student' ? "example@sece.ac.in" : "name@company.com"}
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="input-field"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                        Login as {activeTab === 'student' ? 'Student' : 'Interviewer'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-scnd)' }}>
                    Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 500 }}>Create Account</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
