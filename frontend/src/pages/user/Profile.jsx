import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getProfile } from "../../api/userAPI";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState(user || {});
  useEffect(() => setForm(user || {}), [user]);

  const save = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/users/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${JSON.parse(localStorage.getItem("user"))?.token}` },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Profile updated");
        setUser(data.data);
        localStorage.setItem("user", JSON.stringify(data.data));
      } else toast.error(data.message || "Error");
    } catch (err) {
      toast.error(err.message || "Error");
    }
  };

  return (
    <div className="max-w-2xl bg-white rounded shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
      <form onSubmit={save} className="space-y-3">
        <input name="name" value={form.name || ""} onChange={(e)=>setForm({...form,name:e.target.value})} className="w-full p-2 border rounded" required />
        <input name="email" value={form.email || ""} disabled className="w-full p-2 border rounded bg-gray-50" />
        <input name="location" value={form.location || ""} onChange={(e)=>setForm({...form,location:e.target.value})} className="w-full p-2 border rounded" />
        <input name="experience" value={form.experience || ""} onChange={(e)=>setForm({...form,experience:e.target.value})} className="w-full p-2 border rounded" />
        <input name="skills" value={(form.skills||[]).join(", ")} onChange={(e)=>setForm({...form,skills:e.target.value.split(",").map(s=>s.trim())})} className="w-full p-2 border rounded" placeholder="Comma separated skills" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}
