import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fetchJobs, getRecommendations } from "../../api/userAPI";
import JobCard from "../../components/JobCard";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadJobs = async () => {
    setLoading(true);
    try {
      const { data } = await fetchJobs();
      if (data.success) setJobs(data.data);
      else toast.error(data.message || "Failed to load jobs");
    } catch (err) {
      toast.error(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendations = async () => {
    try {
      const { data } = await getRecommendations();
      if (data.success) setRecommended(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadJobs();
    loadRecommendations();
  }, []);

  const handleApply = (jobId) => {
    navigate(`/user/apply/${jobId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-violet-600 to-fuchsia-600 p-6 sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto bg-white/90 backdrop-blur-lg p-6 sm:p-10 rounded-2xl shadow-2xl"
      >
        
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Jobs for You
          </h2>

          {loading ? (
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-center text-gray-600 text-lg"
            >
              Loading jobs...
            </motion.div>
          ) : jobs.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {jobs.map((job, index) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-5 border border-gray-100"
                >
                  <JobCard job={job} onApply={() => handleApply(job._id)} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-gray-600">No jobs available at the moment.</div>
          )}
        </div>

   
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Recommended for You
          </h3>

          {recommended.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {recommended.map((job, index) => (
                <motion.div
                  key={job._id || job.job_id || job.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all p-5 border border-gray-100"
                >
                  <JobCard
                    job={job}
                    showApply={!!job._id}
                    onApply={() => handleApply(job._id)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-gray-600 text-center">
              No recommendations yet — apply to some jobs to get personalized suggestions 
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
