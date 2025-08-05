import React from 'react';
import './UserCard.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Address: {user.address}</p>
      <p>Role: {user.role}</p>
      {user.role === 'store_owner' && <p>Rating: {user.rating}</p>}
    </div>
  );
};

export default UserCard;