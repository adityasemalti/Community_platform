import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Context } from "../context/Context";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(Context);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    setLoading(true)
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await login({ email, password }); 
      setLoading(false)
      navigate('/')
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
      <div className="backdrop-blur-md bg-white/10 rounded-xl p-8 shadow-2xl w-full max-w-md">
        <h2 className="text-white text-3xl font-bold mb-6">Login</h2>

        <form className="flex flex-col space-y-4" onSubmit={handleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="username@gmail.com"
            className="px-4 py-2 rounded-md bg-white text-black placeholder-gray-400 focus:outline-none"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="px-4 py-2 rounded-md bg-white text-black placeholder-gray-400 focus:outline-none"
          />
          <div className="text-right text-sm text-blue-200 hover:underline cursor-pointer">
            Forgot Password?
          </div>
          <button
            type="submit"
            className="bg-blue-900 text-white py-2 rounded-md font-semibold hover:bg-blue-950"
          >
          {
            loading? "Signing in..." : "Sign in"
          }
          </button>
        </form>

        <div className="my-4 text-white text-center">or continue with</div>

        <div className="flex justify-center gap-4">
          <button className="bg-white rounded-full px-4 py-2 text-black shadow">
            <img
              src="https://img.icons8.com/color/24/google-logo.png"
              alt="Google"
            />
          </button>
          <button className="bg-white rounded-full px-4 py-2 text-black shadow">
            <img
              src="https://img.icons8.com/ios-glyphs/24/github.png"
              alt="GitHub"
            />
          </button>
          <button className="bg-white rounded-full px-4 py-2 text-black shadow">
            <img
              src="https://img.icons8.com/fluency/24/facebook-new.png"
              alt="Facebook"
            />
          </button>
        </div>

        <div className="text-white text-center mt-6 text-sm">
          Don’t have an account?{" "}
          <span
            className="underline text-blue-200 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register for free
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
