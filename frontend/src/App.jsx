import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Login from './assets/pages/login'
import Register from './assets/pages/register'
import Home from './assets/pages/home'
import HallList from './assets/pages/halllist'
import HallDetails from './assets/pages/halldetails'
import Booking from './assets/pages/booking'
import MyBookings from './assets/pages/my bookings'
import Profile from './assets/pages/profile'
import Dashboard from './assets/pages/dashboard'
import AdminLogin from './admin/adminlogin'
import AdminLayout from './admin/adminlayout'
import AdminDashboard from './admin/admindashboard'
import ManageHalls from './admin/managehalls'
import ManageBookings from './admin/managebookings'
import UserDetails from './admin/userdetails'
import Settings from './admin/settings'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/halls" element={<HallList />} />
        <Route path="/hall-details" element={<HallDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="halls" element={<ManageHalls />} />
          <Route path="bookings" element={<ManageBookings />} />
          <Route path="users" element={<UserDetails />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
