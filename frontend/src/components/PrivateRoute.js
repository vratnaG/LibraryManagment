import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PrivateRoute = ({ roles, children }) => {
    const { user } = useContext(AuthContext);
    
    if (!user){
        return <Navigate to="/login" />;
    }

    const validRole = user.roles.some(role => roles.includes(role));
    if (!validRole) {
        toast.error('You do not have permission to view this page.');
        return null;
        // return <Navigate to="/unauthorized" />;
    }

    return children ? children : <Outlet />;
};

export default PrivateRoute;
