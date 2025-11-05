import React from "react";

export default function ManageJobs() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Manage Jobs</h2>
      <p className="text-gray-600 mt-4">This page can list all jobs for admin approval. Use /api/admin endpoints to approve/reject.</p>
    </div>
  );
}
