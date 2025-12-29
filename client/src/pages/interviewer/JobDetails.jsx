import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { Mail, Edit2, Check, X } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [applications, setApplications] = useState([]);
    const [sort, setSort] = useState('date');
    const [loading, setLoading] = useState(true);
    const [editId, setEditId] = useState(null);
    const [editData, setEditData] = useState({ status: '', feedback: '', score: '' });

    useEffect(() => {
        fetchApps();
    }, [id]);

    const fetchApps = async () => {
        try {
            const res = await api.get(`/applications/job/${id}`);
            setApplications(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleSort = (type) => {
        setSort(type);
        const sorted = [...applications].sort((a, b) => {
            if (type === 'cgpa') return b.user.cgpa - a.user.cgpa;
            if (type === 'date') return new Date(b.appliedAt) - new Date(a.appliedAt);
            if (type === 'score') return (b.score || 0) - (a.score || 0);
            return 0;
        });
        setApplications(sorted);
    };

    const startEdit = (app) => {
        setEditId(app._id);
        setEditData({ status: app.status, feedback: app.feedback || '', score: app.score || '' });
    };

    const saveEdit = async () => {
        try {
            await api.put(`/applications/${editId}`, editData);
            setEditId(null);
            fetchApps(); // Refresh
        } catch (err) {
            alert('Failed to update');
        }
    };

    const handleMessage = (email) => {
        window.location.href = `mailto:${email}?subject=Interview Update`;
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Applicants</h1>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleSort('date')} className={`btn ${sort === 'date' ? 'btn-primary' : 'btn-outline'}`}>Recent</button>
                    <button onClick={() => handleSort('cgpa')} className={`btn ${sort === 'cgpa' ? 'btn-primary' : 'btn-outline'}`}>High CGPA</button>
                    <button onClick={() => handleSort('score')} className={`btn ${sort === 'score' ? 'btn-primary' : 'btn-outline'}`}>Score</button>
                </div>
            </div>

            <div className="glass-panel">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
                        <tr>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Student</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Dept/CGPA</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Skills</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Feedback/Score</th>
                            <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ fontWeight: 600 }}>{app.user.firstName} {app.user.lastName}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-scnd)' }}>{app.user.email}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-scnd)' }}>Reg: {app.user.regNo}</div>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div>{app.user.department}</div>
                                    <div style={{ fontWeight: 600 }}>{app.user.cgpa}</div>
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.85rem' }}>
                                    {app.user.interests.join(', ')}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {editId === app._id ? (
                                        <select
                                            value={editData.status}
                                            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                                            className="input-field"
                                            style={{ padding: '0.25rem' }}
                                        >
                                            <option value="Applied">Applied</option>
                                            <option value="Shortlisted">Shortlisted</option>
                                            <option value="Interviewed">Interviewed</option>
                                            <option value="Selected">Selected</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    ) : (
                                        <span className="badge badge-blue">{app.status}</span>
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {editId === app._id ? (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            <input
                                                type="number"
                                                placeholder="Score"
                                                className="input-field"
                                                style={{ padding: '0.25rem' }}
                                                value={editData.score}
                                                onChange={(e) => setEditData({ ...editData, score: e.target.value })}
                                            />
                                            <textarea
                                                placeholder="Feedback"
                                                className="input-field"
                                                style={{ padding: '0.25rem' }}
                                                rows="2"
                                                value={editData.feedback}
                                                onChange={(e) => setEditData({ ...editData, feedback: e.target.value })}
                                            />
                                        </div>
                                    ) : (
                                        <div>
                                            {app.score && <div>Score: {app.score}</div>}
                                            {app.feedback && <div style={{ fontSize: '0.8rem', color: 'var(--text-scnd)' }}>{app.feedback}</div>}
                                        </div>
                                    )}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {editId === app._id ? (
                                            <>
                                                <button onClick={saveEdit} className="btn btn-primary" title="Save" style={{ padding: '0.5rem' }}><Check size={16} /></button>
                                                <button onClick={() => setEditId(null)} className="btn btn-outline" title="Cancel" style={{ padding: '0.5rem' }}><X size={16} /></button>
                                            </>
                                        ) : (
                                            <button onClick={() => startEdit(app)} className="btn btn-outline" title="Edit Status" style={{ padding: '0.5rem' }}><Edit2 size={16} /></button>
                                        )}
                                        <button onClick={() => handleMessage(app.user.email)} className="btn btn-outline" title="Message" style={{ padding: '0.5rem' }}><Mail size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {applications.length === 0 && !loading && <div style={{ padding: '2rem', textAlign: 'center' }}>No applicants yet.</div>}
            </div>
        </div>
    );
};

export default JobDetails;
