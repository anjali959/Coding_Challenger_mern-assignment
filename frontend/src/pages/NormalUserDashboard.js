import React from 'react';
import Sidebar from '../components/Sidebar';
import RatingStars from '../components/RatingStars';
import './Dashboard.css';

const NormalUserDashboard = () => {
  const links = [
    { name: 'Dashboard', path: '/user' },
    { name: 'Logout', path: '/login' },
  ];

  const stores = [
    { name: 'Store 1', address: 'Address 1', overallRating: 4, userRating: 3 },
    { name: 'Store 2', address: 'Address 2', overallRating: 5, userRating: 4 },
  ];

  return (
    <div className="dashboard">
      <Sidebar links={links} />
      <div className="dashboard-content">
        <h1>User Dashboard</h1>
        {stores.map((store, i) => (
          <div key={i} className="store-card">
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            <RatingStars rating={store.overallRating} />
            <p>Your Rating: <RatingStars rating={store.userRating} /></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NormalUserDashboard;