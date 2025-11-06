import React, { useState } from "react";
import { authRegister } from "../../api/userAPI";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate",
  });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authRegister(form);
      if (data.success) {
        toast.success("Registered successfully Please login.");
        window.location.href = "/login";
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
          Create Your Account 
        </h2>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Full Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handle}
              placeholder="Enter your full name"
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handle}
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-pink-500 focus:border-pink-500 
                         transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Password
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handle}
              placeholder="Enter your password"
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 
                         transition-all outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handle}
              className="w-full p-3 border border-gray-300 rounded-xl 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition-all outline-none"
            >
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-semibold text-white 
                        bg-indigo-600 hover:bg-indigo-700 shadow-md 
                        hover:shadow-xl transition-all 
                        ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="text-sm text-gray-700 mt-6 text-center">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
}
