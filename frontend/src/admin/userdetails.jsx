import { useEffect, useState } from 'react'
import API from '../Components/api'

function UserDetails() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState("")

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await API.get("/api/users/getusers")
        setUsers(response.data.data)
      } catch (error) {
        setError(error.response?.data?.message || "Could not fetch users")
      }
    }
    getUsers()
  }, [])

  return (
    <div>
      <h1>User Details</h1>
      {error && <p>{error}</p>}
      {users.map((user) => (
        <div key={user._id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default UserDetails

