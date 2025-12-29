import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const StudentApplications = () => {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await api.get('/applications/my-applications');
                setApplications(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchApps();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Selected': return 'badge-green';
            case 'Rejected': return 'badge-red';
            case 'Shortlisted': return 'badge-blue';
            default: return 'badge-gray'; // default/Application
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>My Applications</h1>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-scnd)' }}>Company</th>
                            <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-scnd)' }}>Role</th>
                            <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-scnd)' }}>Status</th>
                            <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-scnd)' }}>Score</th>
                            <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-scnd)' }}>Feedback</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{app.job.company}</td>
                                <td style={{ padding: '1rem' }}>{app.job.title}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span className={`badge ${getStatusColor(app.status)}`} style={app.status === 'Applied' ? { background: '#f1f5f9', color: '#475569' } : {}}>{app.status}</span>
                                </td>
                                <td style={{ padding: '1rem' }}>{app.score || '-'}</td>
                                <td style={{ padding: '1rem', maxWidth: '300px' }}>{app.feedback || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {applications.length === 0 && <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-scnd)' }}>You haven't applied to any jobs yet.</div>}
            </div>
        </div>
    );
};

export default StudentApplications;
