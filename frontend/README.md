# Vehicle Rental System

This is a full-stack MERN (MongoDB, Express, React, Node.js) application for vehicle rental. Users can view available vehicles, book them with availability checks, and manage bookings. This project follows best practices and is built for educational purposes.

## Features
- **Vehicle List:** Display available vehicles with details like make, model, year, price per day, and description.
- **Booking Form:** Create bookings by entering vehicle ID, start date, end date, and user ID.
- **Availability Check:** Ensure the vehicle is available before booking.
- **Date Conflict Prevention:** Avoid overlapping bookings for the same vehicle.
- **Booking Management:** Fetch all bookings and cancel them if needed.
- **Responsive UI:** Modern, mobile-friendly design using Tailwind CSS.
- **Error Handling:** Proper validation and error messages.

## Tech Stack
- **Frontend:** React.js, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (local or MongoDB Atlas)
- **Tools:** Postman (for API testing), Git (for version control)

## Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local installation or Atlas account)
- Git
- Postman (optional, for testing APIs)

## Installation and Setup

### 1. Clone the Repository


### 2. Backend Setup
1. Navigate to the backend folder:
2. Install dependencies:
3. Create a .env file in the backend folder and add:
- For MongoDB Atlas, change MONGO_URI to: `mongodb+srv://username:password@cluster.mongodb.net/vehicle-rental`
4. Start the server:
- You should see "MongoDB connected successfully" and "Server running on port 5001" in the console.

### 3. Frontend Setup
1. Navigate to the frontend folder:
2. Install dependencies:
3. Start the app:
- The browser will open at http://localhost:3000.

### 4. Add Sample Data
- Use Postman to add vehicles:
- Method: POST
- URL: http://localhost:5001/api/vehicles
- Headers: Key: Content-Type, Value: application/json
- Body (JSON):
 ```
 {
   "make": "Toyota",
   "model": "Camry",
   "year": 2020,
   "pricePerDay": 50,
   "availability": true,
   "description": "Comfortable sedan"
 }
 ```
- Send the request. Add more vehicles like Honda Civic, Ford Mustang, etc.
- Or use curl in terminal:

## API Endpoints
- **GET /api/vehicles** – Fetch all available vehicles.
- **POST /api/vehicles** – Add a new vehicle (for admin).
- **POST /api/bookings** – Create a new booking (with availability and date checks).
- **GET /api/bookings** – Fetch all bookings.
- **PUT /api/bookings/:id/cancel** – Cancel a booking by ID.

## Usage
1. The frontend will display the list of vehicles.
2. Copy a vehicle ID from the console or add it to the code.
3. Fill the booking form with vehicle ID, start date (e.g., 2024-10-20), end date (e.g., 2024-10-22), and user ID (user123).
4. Click "Book Now" – a success alert will appear if everything is correct.
5. Use backend APIs to manage bookings.

## Deployment
- **Backend:** Deploy on Render.com (free tier).
- Connect GitHub repo, set build command to `npm install`, start command to `npm start`.
- Add environment variables from .env.
- **Frontend:** Deploy on Render or Netlify.
- Build command: `npm run build`, publish folder: `build`.
- **Database:** Use MongoDB Atlas for cloud database (free tier available).

## Project Structure
