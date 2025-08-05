import React from 'react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const OwnerDashboard = () => {
  const links = [
    { name: 'Dashboard', path: '/owner' },
    { name: 'Logout', path: '/login' },
  ];

  const storeRatings = [
    { user: 'Alice', rating: 5 },
    { user: 'Bob', rating: 4 },
  ];

  const averageRating = storeRatings.reduce((a, b) => a + b.rating, 0) / storeRatings.length;

  return (
    <div className="dashboard">
      <Sidebar links={links} />
      <div className="dashboard-content">
        <h1>Store Owner Dashboard</h1>
        <p>Average Store Rating: {averageRating.toFixed(1)}</p>
        <ul>
          {storeRatings.map((entry, i) => (
            <li key={i}>{entry.user} - Rating: {entry.rating}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OwnerDashboard;