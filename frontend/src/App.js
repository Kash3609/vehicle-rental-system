import React from 'react';
import VehicleList from './components/VehicleList';
import BookingForm from './components/BookingForm';

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-center p-4">Vehicle Rental System</h1>
      <VehicleList />
      <BookingForm />
    </div>
  );
}

export default App;