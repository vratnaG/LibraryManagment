import React, { useState } from 'react';
import { baseURL, prefix } from '../setting';
import {userRegister} from '../apiPaths'
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import apiCall from '../utils/api';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { internalServerError, userRegisterd } from '../constant';


const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('user');
    const navigate = useNavigate(); // Initialize useNavigate hook
    const dispatch = useDispatch();
    const { loading, data, error } = useSelector(state => state.api);


    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('d', loading, data, error);
        try {
            const url = `${baseURL}${prefix}${userRegister}`;
            const method = 'POST';
            const requestData = { username, password, email };
            const response = await dispatch(apiCall({ url, method, data: requestData }));
            toast.success('Registration success: '+ userRegisterd);
            console.log('rr',response, loading, data, error);
        } catch (error) {
            console.log('rt',loading, data, error);
            toast.error('Registration failed: '+ (error.detail? error.detail: internalServerError));
            console.error('Registration failed', error);
            // Optionally handle Registration failure (e.g., show an error message)
        }
    };

    const handleLogin = async (e) => {
        navigate('/login');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="organization">Organization</option>
                <option value="admin">Admin</option>
            </select>
            <button type="submit">Register</button>
            <button onClick={handleLogin}>Login</button>
        </form>
    );
};

export default Register;
