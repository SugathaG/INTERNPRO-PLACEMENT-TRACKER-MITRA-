import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut, Briefcase, FileText } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <nav className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
                <Link to={user.role === 'student' ? "/student/dashboard" : "/interviewer/dashboard"} style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primaryIcon)' }}>
                    Campus<span style={{ color: 'var(--primary)' }}>Tracker</span>
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {user.role === 'student' && (
                        <>
                            <Link to="/student/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-scnd)' }}>
                                <Briefcase size={18} /> Jobs
                            </Link>
                            <Link to="/student/applications" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-scnd)' }}>
                                <FileText size={18} /> My Status
                            </Link>
                        </>
                    )}
                    {user.role === 'interviewer' && (
                        <>
                            <Link to="/interviewer/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-scnd)' }}>
                                <Briefcase size={18} /> Dashboard
                            </Link>
                            <Link to="/interviewer/post-job" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                                Post Job
                            </Link>
                        </>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {user.role === 'student' && (
                            <Link to="/student/profile" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} title="Profile">
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                    <User size={20} />
                                </div>
                            </Link>
                        )}
                        {user.role === 'interviewer' && (
                            <div style={{ fontWeight: 600 }}>{user.name}</div>
                        )}
                        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.4rem', border: 'none' }} title="Logout">
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
