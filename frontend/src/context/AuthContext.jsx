import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';
import WebApp from '@twa-dev/sdk';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('token');
                if (token) {
                    const res = await api.get('/auth/me');
                    setUser(res.data);
                } else {
                    // If in Telegram WebApp, try auth
                    if (WebApp.initData) {
                        const res = await api.post('/auth/telegram', {
                            initData: WebApp.initData,
                            start_param: WebApp.initDataUnsafe?.start_param || ''
                        });
                        localStorage.setItem('token', res.data.token);
                        setUser(res.data.user);
                    } else if (import.meta.env.DEV && !token) {
                        // Allow local explicit login without fetching if no token
                        console.log("Local Dev: No TG context found. Login manually.");
                    }
                }
            } catch (err) {
                console.error('Auth error', err);
                localStorage.removeItem('token');
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
