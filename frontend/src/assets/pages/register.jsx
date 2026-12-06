
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import API from "../../Components/api";

function Register() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const onSubmit1 = async (data) => {
        console.log(data);

        try {
            const response = await API.post("/api/users/register", data);
            console.log(response);

            if (response.data.success === true) {
                alert("Register Success");
                navigate("/");
            }
        } catch (error) {
            console.log(error);
            alert(
                (error.response && error.response.data && error.response.data.message) ||
                error.message ||
                "Registration failed"
            );
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form
                onSubmit={handleSubmit(onSubmit1)}
                className="w-full max-w-sm rounded-lg border bg-white p-6 shadow-md"
            >
                {/* Added Project Title */}
                <h1 className="mb-3 text-center text-2xl font-bold">
                    Function Hall Booking
                    <br />
                    Management System
                </h1>

                <h2 className="mb-6 text-center text-xl font-semibold text-blue-600">
                    Register
                </h2>

                <label className="mb-1 block font-medium">Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name")}
                    className="mb-4 w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <label className="mb-1 block font-medium">Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email")}
                    className="mb-4 w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <label className="mb-1 block font-medium">Password</label>
                <input
                    type="password"
                    placeholder="Enter password"
                    {...register("password")}
                    className="mb-4 w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <label className="mb-1 block font-medium">Age</label>
                <input
                    type="number"
                    placeholder="Enter your age"
                    {...register("age")}
                    className="mb-5 w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="w-full rounded bg-blue-500 p-2 font-semibold text-white hover:bg-blue-600"
                >
                    Register
                </button>

                <p className="mt-4 text-center text-sm">
                    Already registered?{" "}
                    <Link to="/" className="text-blue-500 hover:underline">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Register;
