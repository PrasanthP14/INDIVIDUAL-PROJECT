import { Outlet, Link } from 'react-router-dom'

function AdminLayout() {
  return (
    <div>
      <h1>Admin Panel</h1>

      <Link to="/admin/halls">Manage Halls</Link>
      <Link to="/admin/bookings">Manage Bookings</Link>
      <Link to="/admin/users">User Details</Link>
      <Link to="/admin/settings">Settings</Link>

      <Outlet />

      <button>Logout</button>
    </div>
  )
}

export default AdminLayout