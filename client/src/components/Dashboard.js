import React from 'react';

const Dashboard = ({ logout }) => {
    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Dashboard</h2>
                <p>Welcome! You have successfully logged in.</p>
                <button onClick={logout} className="btn-primary">
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;