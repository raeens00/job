import React, { useState, useContext } from "react";
import { authLogin } from "../../api/userAPI";
import { AuthContext } from "../../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authLogin(form);
      if (data.success) {
        login(data.data);
        toast.success("Login successful");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-screen flex items-center justify-center 
                 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 
                 bg-fixed bg-cover bg-center px-4"
    >
      <div className="w-full max-w-md bg-white/95 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          Welcome Back 
        </h2>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handle}
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handle}
              placeholder="Enter your password"
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-pink-500 focus:border-pink-500 
                         transition-all outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white 
                       bg-gradient-to-r from-indigo-600 to-pink-500 
                       shadow-md hover:shadow-xl transition-all 
                       ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-sm text-gray-700 mt-6 text-center">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Register
          </a>
        </div>
      </div>
    </div>
  );
}
