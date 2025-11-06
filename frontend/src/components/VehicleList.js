import React, { useEffect, useState } from 'react';

function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5001/api/vehicles')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
        setVehicles(data);
      })
      .catch(error => {
        console.error('Error fetching vehicles:', error);
        setError(error.message);
      });
  }, []);

  if (error) {
    return <div className="text-red-500 p-4">Error: {error}</div>;
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Available Vehicles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles && vehicles.length > 0 ? vehicles.map(vehicle => (
          <div key={vehicle._id} className="bg-white border border-gray-300 rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{vehicle.make} {vehicle.model}</h3>
            <p className="text-gray-600 mb-1">Year: {vehicle.year}</p>
            <p className="text-gray-600 mb-1">Price per day: ${vehicle.pricePerDay}</p>
            <p className="text-gray-600 mb-4">{vehicle.description}</p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors">Book Now</button>
          </div>
        )) : <p className="text-center text-gray-500">No vehicles available</p>}
      </div>
    </div>
  );
}

export default VehicleList;