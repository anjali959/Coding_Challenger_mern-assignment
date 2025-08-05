import React from 'react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const AdminDashboard = () => {
  const links = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Add User', path: '/add-user' },
    { name: 'Add Store', path: '/add-store' },
    { name: 'Logout', path: '/login' },
  ];

  return (
    <div className="dashboard">
      <Sidebar links={links} />
      <div className="dashboard-content">
        <h1>Admin Dashboard</h1>
        <div className="stats">
          <div className="stat-card">Total Users: 100</div>
          <div className="stat-card">Total Stores: 25</div>
          <div className="stat-card">Total Ratings: 345</div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;