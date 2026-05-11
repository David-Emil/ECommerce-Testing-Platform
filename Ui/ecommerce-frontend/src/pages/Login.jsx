import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import Navbar from "../components/Navbar";
import api from "../services/api";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/auth/login", data);
      console.log(response);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);

      navigate("/products");
    } catch (error) {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-white">
      <Navbar />

      <div className="min-h-screen flex justify-center items-center px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-slate-800 p-10 rounded-3xl w-full max-w-md shadow-2xl"
        >
          <h1 className="text-4xl font-bold mb-8 text-center text-cyan-400">
            Login
          </h1>

          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full p-4 rounded-xl bg-slate-700 outline-none"
            />

            <p className="text-red-400 mt-2 text-sm">{errors.email?.message}</p>
          </div>

          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="w-full p-4 rounded-xl bg-slate-700 outline-none"
            />

            <p className="text-red-400 mt-2 text-sm">
              {errors.password?.message}
            </p>
          </div>

          <button className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl font-bold text-lg transition-all duration-300">
            Login
          </button>

          <p className="text-center mt-6 text-slate-300">
            Don't have an account?{" "}
            <Link to="/register" className="text-cyan-400 hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
