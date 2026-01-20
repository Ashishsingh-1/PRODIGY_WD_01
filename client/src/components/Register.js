import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Registration Successful! Please Login.');
            navigate('/');
        } catch (err) {
            alert(err.response.data.msg || 'Error registering');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Create Account</h2>
                <p>Sign up to get started.</p>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Username" onChange={(e) => setFormData({...formData, username: e.target.value})} required />
                    <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    <button type="submit" className="btn-primary">Register</button>
                </form>
                <div className="auth-footer">
                    Already have an account? <Link to="/">Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;