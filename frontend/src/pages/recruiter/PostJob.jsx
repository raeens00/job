import React, { useState } from "react";
import { postJob } from "../../api/recruiterAPI";
import toast from "react-hot-toast";

export default function PostJob() {
  const [form, setForm] = useState({ title: "", description: "", skills_required: "", location: "", salary: "" });
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
   
      const payload = { ...form, skills_required: form.skills_required.split(",").map(s=>s.trim()) };
      const { data } = await postJob(payload);
      if (data.success) {
        toast.success("Job posted");
        setForm({ title: "", description: "", skills_required: "", location: "", salary: "" });
      } else toast.error(data.message || "Error");
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || "Error");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-2xl bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Post a Job</h2>
      <form onSubmit={submit} className="space-y-3">
        <input name="title" value={form.title} onChange={handle} placeholder="Job title" className="w-full p-2 border rounded" required />
        <textarea name="description" value={form.description} onChange={handle} placeholder="Job description" className="w-full p-2 border rounded" required />
        <input name="skills_required" value={form.skills_required} onChange={handle} placeholder="Skills (comma separated)" className="w-full p-2 border rounded" required />
        <input name="location" value={form.location} onChange={handle} placeholder="Location" className="w-full p-2 border rounded" />
        <input name="salary" value={form.salary} onChange={handle} placeholder="Salary" className="w-full p-2 border rounded" />
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? "Posting..." : "Post Job"}</button>
      </form>
    </div>
  );
}
