
import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import API from "../../Components/api"

function Dashboard() {
    const location = useLocation()
    const navigate = useNavigate()
    const userdata = location.state || {}
    const [apiError, setApiError] = useState("")

    useEffect(() => {
    async function checkendpoint() {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/users/getuserbyid",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            console.log(response.data);

         }  catch (error) {
            console.error("Backend API request failed:", error.response?.data || error.message);
            setApiError("Backend API request failed.");
        }
    }

    checkendpoint();
    }, []);

    return (
        <div className="max-w-3xl mx-auto p-6">
            <h1>Dashboard</h1>

            <p>Welcome, {userdata.name || "Guest"}</p>

            {apiError && <p>{apiError}</p>}

            <nav className="flex flex-wrap gap-3 mt-6" aria-label="Dashboard navigation">

                <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => navigate("/halls")}
                >
                    Browse Halls
                </button>

                <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => navigate("/my-bookings")}
                >
                    My Bookings
                </button>

                <button
                    className="px-4 py-2 bg-red-600 text-white rounded"
                    onClick={() => navigate("/login")}
                >
                    Logout
                </button>

            </nav>
        </div>
    )
}

export default Dashboard
