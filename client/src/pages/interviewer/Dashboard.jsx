import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Users, Plus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const InterviewerDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const { user } = useAuth(); // We might use user.id to filter client side if API doesn't filter

    useEffect(() => {
        const fetchJobs = async () => {
            // Ideally an endpoint /jobs/my-jobs. Using generic jobs filtered by client for now or depend on backend filter if implemented.
            // But our backend /jobs returns all jobs? Actually we didn't filter by poster in /jobs.
            // Let's just list all jobs for now or assume they see all jobs.
            // Prompt: "enter the homepage where they et to see the profiles of student who applied for the role they arrived for thr interview"
            // Suggests they see what they are hiring for.
            // I'll fetch applications directly or jobs.
            // Let's fetch jobs and filter by `postedBy` equals current user ID (if populated).
            // But postedBy is populated with object, so check `_id` or `postedBy._id`.
            try {
                const res = await api.get('/jobs');
                const myJobs = res.data.filter(j => j.postedBy && j.postedBy._id === user._id);
                setJobs(myJobs);
            } catch (err) {
                console.error(err);
            }
        };
        if (user) fetchJobs();
    }, [user]);

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>My Job Postings</h1>
                <Link to="/interviewer/post-job" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> Post New Job
                </Link>
            </div>

            <div className="grid-layout">
                {jobs.map(job => (
                    <div key={job._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>{job.title}</h3>
                        <p style={{ color: 'var(--text-scnd)', marginBottom: '1rem', fontSize: '0.9rem' }}>{job.company}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                            <span className="badge badge-blue">{job.type}</span>
                            <Link to={`/interviewer/job/${job._id}`} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                                <Users size={16} /> View Applicants
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
            {jobs.length === 0 && <p>You haven't posted any jobs yet.</p>}
        </div>
    );
};

export default InterviewerDashboard;
