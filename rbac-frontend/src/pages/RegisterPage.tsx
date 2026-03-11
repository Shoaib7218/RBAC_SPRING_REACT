import { useForm } from "react-hook-form";
import api from "../api/api";
import type { RegisterRequest } from "../types/auth";
import { useNavigate } from "react-router-dom";

function RegisterPage() {

    const { register, handleSubmit } = useForm<RegisterRequest>();
    const navigate = useNavigate();
    const onSubmit = async (data: RegisterRequest) => {

        try {
            await api.post("/api/auth/register", data);
            alert("Registration succes");
            navigate("/login");

        } catch (error) {
            alert("Registration FAil");

        }

    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded shadow-md w-96" >

                <h2 className="text-2xl font-bold mb-4 text-center">
                    Register
                </h2>

                <input
                    {...register("name")}
                    placeholder="Name"
                    className="w-full p-2 border mb-3"
             />

                <input
                    {...register("email")}
                    placeholder="Email"
                    className="w-full p-2 border mb-3"
         />

                <input
                    {...register("password")}
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 border mb-3"
                   />

                <select
                    {...register("role")}
                    className="w-full p-2 border mb-3"
         >

                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>

                </select>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2"
                >
                    Register
                </button>

            </form>

        </div>

    );
}

export default RegisterPage;