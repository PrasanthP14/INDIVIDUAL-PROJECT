
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Registerschema } from "../../Components/Registerschema";

function Register() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(Registerschema)
    });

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
                {errors.name && <p>{errors.name.message}</p>}

                <br /><br />

                <label>Email</label>
                <br />
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                />
                {errors.email && <p>{errors.email.message}</p>}

                <br /><br />

                <label>Mobile Number</label>
                <br />
                <input
                    type="tel"
                    placeholder="Enter mobile number"
                    {...register("mobile")}
                />
                {errors.mobile && <p>{errors.mobile.message}</p>}

                <br /><br />

                <label>Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Enter password"
                    {...register("password")}
                />
                {errors.password && <p>{errors.password.message}</p>}

                <br /><br />

                <label>Confirm Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Confirm password"
                    {...register("confirmPassword")}
                />
                {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;
