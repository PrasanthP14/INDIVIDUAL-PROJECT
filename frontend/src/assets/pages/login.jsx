import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../../Components/api'
import { jwtDecode } from "jwt-decode";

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
        localStorage.setItem("token", response.data.token);
        alert("Login success")
        navigate("/dashboard", { state: response.data.data })
      }
    } catch (error) {
    console.log(error.response.data)

    alert(
        error.response.data.message ||
        error.response.data.error ||
        error.message ||
        "Login failed"
    )
}
  }

  return (
    <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-full max-w-md p-10 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-center mb-7">
          Login Page
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            placeholder="Enter email"
            name="email"
            onChange={handleChange}
            required
            className="w-full border border-black rounded-md px-3 py-3 text-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter password"
            name="password"
            onChange={handleChange}
            required
            className="w-full border border-black rounded-md px-3 py-3 text-lg outline-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md text-lg"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-5">
          <Link to="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login
