import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../api/axiosInstance";
import { toast } from "react-hot-toast";

export default function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    experience: "",
    skills: "",
    resume: null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.resume) return toast.error("Please upload your resume");
    setLoading(true);

    const formData = new FormData();
    formData.append("fullName", form.fullName);
    formData.append("email", form.email);
    formData.append("experience", form.experience);
    formData.append("skills", form.skills);
    formData.append("resume", form.resume);

    try {
      const res = await api.post(`/jobs/apply/${jobId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        toast.success("Application submitted successfully!");
        setTimeout(() => navigate("/user/dashboard"), 1500);
      } else {
        toast.error(res.data.message || "Something went wrong");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-screen flex items-center justify-center 
                 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 
                 bg-fixed bg-cover bg-center overflow-hidden px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-xl bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Apply for this Job
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg p-3 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition-all"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                         transition-all"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Experience
            </label>
            <textarea
              name="experience"
              placeholder="Mention your experience (years/details)"
              value={form.experience}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 h-24 
                         focus:ring-2 focus:ring-pink-500 focus:border-pink-500 
                         transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Skills</label>
            <input
              type="text"
              name="skills"
              placeholder="e.g. React, Node.js, MongoDB"
              value={form.skills}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 
                         focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                         transition-all"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Resume</label>
            <input
              type="file"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
              className="w-full border border-gray-300 p-2 rounded-lg file:mr-3 
                         file:py-2 file:px-4 file:rounded-md file:border-0 
                         file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 
                         transition-all"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.03 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-pink-500 
                       text-white py-3 rounded-lg font-semibold 
                       shadow-lg hover:shadow-xl transition-all"
          >
            {loading ? "Submitting..." : "Submit Application"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
