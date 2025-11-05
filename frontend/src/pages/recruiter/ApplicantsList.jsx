import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getApplicants, updateApplicantStatus } from "../../api/recruiterAPI";
import toast from "react-hot-toast";

export default function ApplicantsList() {
  const { id } = useParams();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch applicants
  const loadApplicants = async () => {
    try {
      const { data } = await getApplicants(id);
      if (data.success) setApps(data.data);
      else toast.error(data.message || "Error fetching applicants");
    } catch (err) {
      toast.error(err.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Update status of applicant (local + server)
  const handleStatusChange = async (appId, status) => {
    try {
      const { data } = await updateApplicantStatus(appId, { status });
      if (data.success) {
        toast.success("Status updated!");
        setApps((prev) =>
          prev.map((a) => (a._id === appId ? { ...a, status } : a))
        );
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (err) {
      toast.error(err.message || "Error updating status");
    }
  };

  useEffect(() => {
    if (id) loadApplicants();
  }, [id]);

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold mb-6 text-center">Applicants List</h2>

      {loading ? (
        <div>Loading applicants...</div>
      ) : apps.length ? (
        <div className="space-y-4">
          {apps.map((a) => {
            const skills =
              Array.isArray(a.skills) ? a.skills.join(", ") : a.skills || "N/A";
            const resumeUrl = a.resume?.startsWith("uploads")
              ? `http://localhost:3000/${a.resume}`
              : a.resume;

            return (
              <div
                key={a._id}
                className="bg-gray-50 p-4 rounded-lg border shadow-sm flex justify-between items-center"
              >
                <div>
                  <h4 className="font-semibold text-lg">{a.fullName}</h4>
                  <div className="text-sm text-gray-600">{a.email}</div>
                  <div className="text-sm mt-1">Skills: {skills}</div>
                  <div className="text-sm text-gray-500">
                    Experience: {a.experience || "N/A"}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  {a.resume && (
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline text-sm"
                    >
                      📄 View Resume
                    </a>
                  )}

                  <select
                    value={a.status || "applied"}
                    onChange={(e) => handleStatusChange(a._id, e.target.value)}
                    className="border rounded-md px-2 py-1 text-sm"
                  >
                    <option value="applied">Applied</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="selected">Selected</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <div className="text-xs text-gray-500">
                    Applied on: {new Date(a.applied_on).toLocaleDateString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-gray-500 text-center">No applicants yet.</div>
      )}
    </div>
  );
}
