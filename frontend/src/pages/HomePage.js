import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="text-center p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to Vehicle Rental System</h1>
      <Link to="/login" className="bg-green-500 text-white p-2 rounded">Login</Link>
      <Link to="/dashboard" className="bg-blue-500 text-white p-2 rounded ml-4">Dashboard</Link>
    </div>
  );
}

export default HomePage;