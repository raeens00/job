import React from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job, onApply, showApply = true }) {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col sm:flex-row sm:justify-between gap-3">
      <div>
        <h3 className="text-lg font-semibold">{job.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{job.description?.slice(0, 140)}{job.description && job.description.length>140 ? "..." : ""}</p>
        <div className="mt-2 flex gap-2 flex-wrap">
          {job.skills_required?.map((s, i) => (
            <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">{s}</span>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="text-sm text-gray-500">{job.location || "Remote"}</div>
        <div className="text-sm font-medium">{job.salary || "Not disclosed"}</div>
        <div className="flex gap-2">
          <Link to={`/jobs/${job._id}`} className="text-sm text-blue-600 underline">Details</Link>
          {showApply && <button onClick={() => onApply && onApply(job._id)} className="bg-blue-600 text-white px-3 py-1 rounded">Apply</button>}
        </div>
      </div>
    </div>
  );
}
