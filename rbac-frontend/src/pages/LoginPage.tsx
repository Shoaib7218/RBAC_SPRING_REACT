import { useForm } from "react-hook-form";
import type { LoginRequest, AuthResponse } from "../types/auth";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function LoginPage() {

    const { register, handleSubmit } = useForm<LoginRequest>();
    const navigate = useNavigate();

    const onSubmit = async (data: LoginRequest) => {

        try {
            const response = await api.post<AuthResponse>("/api/auth/login", data);
            const token = response.data.token;
            localStorage.setItem("token", token);
            alert("lOgin success");

            navigate("/dashboard");
        } catch (error) {
            alert("Wrong Email or password");

        }

    };

    return (

        <div className="flex justify-center items-center h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded shadow-md w-96"
            >

                <h2 className="text-2xl font-bold mb-4 text-center">
                    Login
                </h2>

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

                <button
                    type="submit"
                    className="w-full bg-green-500 text-white p-2"
                >
                    Login
                </button>

            <p className="text-center mt-4 text-sm">
                    Don't have an account?{" "}
              <span
                     onClick={() => navigate("/register")}
                      className="text-blue-500 cursor-pointer hover:underline"
                     >
                    Register
             </span>
            </p>

            </form>

        </div>

    );
}

export default LoginPage;