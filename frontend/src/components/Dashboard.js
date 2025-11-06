import React from 'react';
import VehicleList from './VehicleList';
import BookingForm from './BookingForm';

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center p-4">User Dashboard</h1>
      <VehicleList />
      <BookingForm />
    </div>
  );
}

export default Dashboard;