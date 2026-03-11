import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const [userContent, setUserContent] = useState("");
       //const [userCon, setUserCon] = useState("");
    const [adminContent, setAdminContent] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        fetchUserContent();
        fetchAdminContent();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const fetchUserContent = async () => {
        try {
            const response = await api.get("/api/user");
            setUserContent(response.data);
        } catch (error) {
            console.log("No access to user");
        }
    };

    const fetchAdminContent = async () => {
        try {
            const response = await api.get("/api/admin");
            setAdminContent(response.data);
        } catch (error) {
            console.log("No acces to admin");
        }
    };

    return (
        <div className="p-10">

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>

            {userContent && (
                <div className="bg-blue-100 p-4 mb-4 rounded">
                    <h2 className="text-xl font-semibold">User Content</h2>
                    <p>{userContent}</p>
                </div>
            )}

            {adminContent && (
                <div className="bg-red-100 p-4 rounded">
                    <h2 className="text-xl font-semibold">Admin Content</h2>
                    <p>{adminContent}</p>
                </div>
            )}

        </div>
    );
}

export default Dashboard;