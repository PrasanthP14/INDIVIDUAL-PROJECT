
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate();
    const location = useLocation();

    const [logindata, setFormdata] = useState({
        email: "",
        password: ""
    })

    function handleChange(e) {
        setFormdata({
            ...logindata,
            [e.target.name]: e.target.value
        })
    }

    function handlesubmit(event) {
        event.preventDefault();

        const registerdata = location.state;

        console.log("Login Data", logindata);
        console.log("Register Data", registerdata);

        if (
            registerdata &&
            logindata.email === registerdata.email &&
            logindata.password === registerdata.password
        ) {
            alert("Login Successful");
            navigate("/halllist", {
                state: logindata
            });
        }
        else {
            alert("Invalid Email or Password");
        }
    }

    return (
        <div>
            <h1>Function Hall Booking - Login</h1>

            <form onSubmit={handlesubmit}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    name="email"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    name="password"
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">Login</button>

            </form>

            <p>
                Don't have an account?
                <button onClick={() => navigate("/register")}>
                    Register
                </button>
            </p>

        </div>
    )
}

export default Login
