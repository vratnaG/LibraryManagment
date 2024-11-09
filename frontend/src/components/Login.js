import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { internalServerError } from '../constant';


const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate(); // Initialize useNavigate hook
    const { loading } = useSelector(state => state.api);


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const loggedInUser = await login(username, password);
            if (loggedInUser.roles[0] === 'user') {
                navigate('/dashboard'); // Redirect to dashboard on successful login
            } else if (loggedInUser.roles[0] === 'organization') {
                navigate('/organization');
            } else if (loggedInUser.roles[0] === 'admin') {
                navigate('/admin');
            } else {
                navigate('/unauthorized');
            }
        } catch (error) {
            toast.error('Login failed: '+ (error.detail? error.detail: internalServerError));
            console.error('Login failed', error);
            // Optionally handle login failure (e.g., show an error message)
        }
    };
    const handleSignUp = async (e) => {
        navigate('/register');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                required
            />
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
            />
            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>
            <button onClick={handleSignUp}>
                {'Sign Up'}
            </button>
        </form>
    );
};

export default Login;
