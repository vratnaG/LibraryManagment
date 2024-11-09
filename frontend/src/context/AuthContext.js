// src/context/AuthContext.js
import React, { createContext, useState } from 'react';
import { useDispatch } from 'react-redux';
import apiCall from '../utils/api';
import { jwtDecode } from 'jwt-decode';
import { baseURL, prefix } from '../setting';
import { userLogin } from '../apiPaths';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const dispatch = useDispatch();

    const login = async (username, password) => {
        const url = `${baseURL}${prefix}${userLogin}`;
        const method = 'POST';
        const data = { username, password };

        const response = await dispatch(apiCall({ url, method, data }));
        const { access, refresh } = response;

        localStorage.setItem('accessToken', access);
        localStorage.setItem('refreshToken', refresh);

        const decoded = jwtDecode(access);
        setUser(decoded);
        console.log(decoded);
        return decoded;
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
