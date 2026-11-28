
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const { register, handleSubmit } = useForm();

    function onSubmit1(data) {
        console.log(data);
        alert("Register Success");

        navigate("/login", {
            state: data
        });
    }

    return (
        <div>

            <h1>Function Hall Booking - Register</h1>

            <form onSubmit={handleSubmit(onSubmit1)}>

                <label>Name</label>
                <br />
                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                />

                <br /><br />

                <label>Email</label>
                <br />
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                />

                <br /><br />

                <label>Mobile Number</label>
                <br />
                <input
                    type="tel"
                    placeholder="Enter mobile number"
                    {...register("mobile")}
                />

                <br /><br />

                <label>Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Enter password"
                    {...register("password")}
                />

                <br /><br />

                <label>Confirm Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Confirm password"
                    {...register("confirmPassword")}
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;
