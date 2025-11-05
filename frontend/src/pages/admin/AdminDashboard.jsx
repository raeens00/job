import React, { useEffect, useState } from "react";
import { getOverview } from "../../api/adminAPI";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getOverview();
        if (data.success) setOverview(data.data);
        else toast.error(data.message || "Error");
      } catch (err) { toast.error(err.message || "Error"); }
    };
    load();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Admin Overview</h2>
      {overview ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Total Users</div>
            <div className="text-2xl font-bold">{overview.totalUsers}</div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Total Jobs</div>
            <div className="text-2xl font-bold">{overview.totalJobs}</div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Applications</div>
            <div className="text-2xl font-bold">{overview.totalApplications || 0}</div>
          </div>
        </div>
      ) : <div>Loading...</div>}
    </div>
  );
}
