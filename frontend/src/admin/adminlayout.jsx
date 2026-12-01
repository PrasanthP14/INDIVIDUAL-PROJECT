import { Outlet } from 'react-router-dom'

function AdminLayout() {
  return (
    <div>
      <h1>Admin Panel</h1>

      <p>Dashboard</p>
      <p>Manage Halls</p>
      <p>User Details</p>
      <p>Manage Bookings</p>
      <p>Settings</p>

      <Outlet />
      <button>Logout</button>
    </div>
  )
}

export default AdminLayout