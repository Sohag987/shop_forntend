import React, { createContext, useState, useEffect, useContext } from 'react';
import Cookies from 'js-cookie';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = Cookies.get('access_token');
            if (token) {
                try {
                    const response = await api.get('/userupdate/');
                    setUser(response.data);
                } catch (error) {
                    console.error("Auth error", error);
                    logout();
                }
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.post('/api/token/', { email, password });
            const { access, refresh } = response.data;
            Cookies.set('access_token', access, { expires: 1 }); // 1 day
            Cookies.set('refresh_token', refresh, { expires: 7 }); // 7 days
            
            // Fetch user info after login
            const userResponse = await api.get('/userupdate/');
            setUser(userResponse.data);
            
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.detail || "Login failed" };
        }
    };

    const logout = () => {
        Cookies.remove('access_token');
        Cookies.remove('refresh_token');
        setUser(null);
    };

    const register = async (userData) => {
        try {
            await api.post('/register/', userData);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data || "Registration failed" };
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
