import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import BookingManagement from './components/BookingManagement.jsx';
import RoomManagement from './components/RoomManagement.jsx';
import GuestDetails from './components/GuestDetails.jsx';
import StaffManagement from './components/StaffManagement.jsx';
import Settings from './components/Settings.jsx';
import Login from './components/Login.jsx';
import './App.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bookings" element={<BookingManagement />} />
        <Route path="/rooms" element={<RoomManagement />} />
        <Route path="/guests" element={<GuestDetails />} />
        <Route path="/staff" element={<StaffManagement />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;