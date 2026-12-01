
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const [logindata, setLogindata] = useState({
    name: "",
    password: ""
  })

  function handleChange(e) {
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const registerdata = location.state

    if (registerdata && logindata.name == registerdata.name &&
      logindata.password == registerdata.password) {
      navigate("/dashboard", {
        state: logindata
      })
    } else {
      alert("Invalid Credentials")
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter username"
          name="name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter password"
          name="password"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
