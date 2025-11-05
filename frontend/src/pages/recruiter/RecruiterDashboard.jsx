import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getMyJobs } from "../../api/recruiterAPI";
import { Link, useNavigate } from "react-router-dom";
import JobCard from "../../components/JobCard";
import toast from "react-hot-toast";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await getMyJobs();
      if (data.success) setJobs(data.data);
      else toast.error(data.message || "Error loading jobs");
    } catch (err) {
      toast.error(err.message || "Error");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 p-6 sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto bg-white/90 backdrop-blur-lg p-6 sm:p-10 rounded-2xl shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-3 sm:mb-0">
            My Posted Jobs
          </h2>
          <Link
            to="/recruiter/post-job"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-lg shadow hover:shadow-xl transition-transform transform hover:scale-105"
          >
            + Post New Job
          </Link>
        </div>

        {jobs.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {jobs.map((j, index) => (
              <motion.div
                key={j._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-5 border border-gray-100"
              >
                <JobCard job={j} showApply={false} />

                <div className="mt-4 flex justify-end">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() =>
                      navigate(`/recruiter/jobs/${j._id}/applicants`)
                    }
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg font-semibold shadow hover:shadow-xl transition-all"
                  >
                    View Applicants
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-600 text-lg mb-4">
              You haven’t posted any jobs yet.
            </p>
            <Link
              to="/recruiter/post-job"
              className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-5 py-2 rounded-lg shadow hover:shadow-xl transition-all"
            >
              Post Your First Job
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
