import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        if (localStorage.getItem('token')) {
            try {
                const res = await api.get('/auth/me');
                // We depend on the token payload or a separate check to know role, but the endpoint returns the user profile
                // The profile doesn't explicitly have 'role' unless we added it to model.
                // But the login response returned 'role'. We should store role in state or localStorage.
                // Let's rely on the backend response.
                // We should add 'role' to the User/Interviewer response or infer it.
                // For simplicity, let's store role in localStorage on login too for quick access, 
                // but strictly we should check the data.

                // Let's guess role based on fields: 'regNo' means student, 'employeeId' means interviewer.
                const role = res.data.regNo ? 'student' : 'interviewer';
                setUser({ ...res.data, role });
            } catch (err) {
                console.error("Load user error", err);
                localStorage.removeItem('token');
                setUser(null);
            }
        }
        setLoading(false);
    };

    const login = async (email, password, type) => {
        // type: 'student' or 'interviewer'
        const res = await api.post(`/auth/login/${type}`, { email, password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role); // Store role for easy access
        await loadUser();
        return res.data;
    };

    const register = async (formData, type) => {
        const res = await api.post(`/auth/register/${type}`, formData);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        await loadUser();
        return res.data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setUser(null);
    };

    const updateProfile = async (data) => {
        const res = await api.put('/auth/profile', data);
        setUser({ ...user, ...res.data });
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
