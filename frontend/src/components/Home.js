// frontend/src/components/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleRedirect = () => {
        navigate('/login');
    };

    return (
        <div>
            <h1>Welcome</h1>
            <p>Welcome to the home page.</p>
            <button onClick={handleRedirect}>Go to Login</button>
            {/* Alternatively, you can use a clickable text */}
            {/* <p onClick={handleRedirect} style={{ cursor: 'pointer', color: 'blue' }}>Go to Login</p> */}
        </div>
    );
};

export default Home;
