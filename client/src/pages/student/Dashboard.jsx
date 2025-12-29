import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Search, Filter, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState({ role: '', type: '' });
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        fetchJobs();
    }, [filters]);

    const fetchJobs = async () => {
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await api.get(`/jobs?${query}`);
            setJobs(res.data);
        } catch (err) {
            console.error("Error fetching jobs", err);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        try {
            await api.post('/applications', { jobId });
            setMsg('Applied successfully!');
            setTimeout(() => setMsg(''), 3000);
        } catch (err) {
            setMsg(err.response?.data?.msg || 'Error applying');
            setTimeout(() => setMsg(''), 3000);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>

            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Find Your Dream Job</h1>
                <p style={{ color: 'var(--text-scnd)' }}>Browse open positions and internships tailored for you.</p>
            </div>

            {/* Notifications / Msg */}
            {msg && (
                <div style={{ position: 'fixed', top: '80px', right: '20px', padding: '1rem', background: '#333', color: '#fff', borderRadius: '8px', zIndex: 1000 }} className="animate-fade-in">
                    {msg}
                </div>
            )}

            {/* Filters */}
            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-scnd)' }} size={18} />
                    <input
                        type="text"
                        placeholder="Search by role (e.g. Developer)"
                        className="input-field"
                        style={{ paddingLeft: '2.5rem', marginTop: 0 }}
                        value={filters.role}
                        onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                    />
                </div>
                <div style={{ minWidth: '150px' }}>
                    <select
                        className="input-field"
                        style={{ marginTop: 0 }}
                        value={filters.type}
                        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    >
                        <option value="">All Types</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Internship">Internship</option>
                    </select>
                </div>
            </div>

            {/* Job List */}
            {loading ? <p>Loading jobs...</p> : (
                <div className="grid-layout">
                    {jobs.map(job => (
                        <div key={job._id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.2s', cursor: 'default' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{job.title}</h3>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--text-scnd)', fontWeight: 500 }}>{job.company}</span>
                                </div>
                                <span className={job.type === 'Internship' ? 'badge badge-blue' : 'badge badge-green'}>{job.type}</span>
                            </div>

                            <p style={{ fontSize: '0.9rem', color: 'var(--text-scnd)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {job.description}
                            </p>

                            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-scnd)', marginBottom: '1rem' }}>
                                    <div>Min CGPA: {job.minCgpa}</div>
                                    <div>Depts: {job.eligibleDepartments.join(', ') || 'All'}</div>
                                </div>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                    onClick={() => handleApply(job._id)}
                                >
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                    {jobs.length === 0 && <p style={{ color: 'var(--text-scnd)' }}>No jobs found matching your criteria.</p>}
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
