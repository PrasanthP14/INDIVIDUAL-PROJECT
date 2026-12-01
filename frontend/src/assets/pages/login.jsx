
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../../Components/api'

function Login() {
  const navigate = useNavigate()
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  })

  function handleChange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const response = await API.post("/api/users/login", logindata)
      if (response.data.success === true) {
        alert("Login success")
        navigate("/dashboard", { state: response.data.user })
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed")
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter email"
          name="email"
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          name="password"
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>
      <p><Link to="/register">Register</Link></p>
    </div>
  )
}

export default Login
