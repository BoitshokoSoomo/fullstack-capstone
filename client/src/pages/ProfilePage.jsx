import { useState } from "react";
import { API_BASE } from "../api";

export default function ProfilePage({ session, onUpdated }) {
  const [form, setForm] = useState({
    name: session.user.name || "",
    location: session.user.location || "",
    bio: session.user.bio || ""
  });
  const [message, setMessage] = useState("");

  async function saveProfile(event) {
    event.preventDefault();
    setMessage("");

    const response = await fetch(`${API_BASE}/auth/users/${session.user._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.token}`
      },
      body: JSON.stringify(form)
    });

    const data = await response.json();
    if (!response.ok) {
      setMessage(data.message || "Profile update failed");
      return;
    }

    onUpdated({ token: session.token, user: data.user });
    setMessage("Profile updated.");
  }

  return (
    <main className="auth-panel">
      <form onSubmit={saveProfile}>
        <h1>Edit profile</h1>
        <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        <input placeholder="Location" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
        <textarea placeholder="Bio" value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} />
        {message && <p>{message}</p>}
        <button className="primary" type="submit">Save Profile</button>
      </form>
    </main>
  );
}
