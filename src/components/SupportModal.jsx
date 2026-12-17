import { useState } from "react";
import Modal from "./Modal";

export default function SupportModal({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", query: "" });
  const [error, setError] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit() {
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.query.trim()) {
      setError("Please fill all fields with a valid email");
      return;
    }
    const old = JSON.parse(localStorage.getItem("queries")) || [];
    localStorage.setItem("queries", JSON.stringify([...old, form]));
    onClose();
  }

  return (
    <Modal title="Contact Support" onClose={onClose}>
      <input className="md-input" name="name" placeholder="First Name" value={form.name} onChange={change} />
      <input className="md-input" name="email" placeholder="Email address" value={form.email} onChange={change} />
      <textarea className="md-input" name="query" rows="4" placeholder="Type your query here..." value={form.query} onChange={change} />
      {error && <p className="md-error">{error}</p>}
      <button className="md-main" onClick={submit}>Submit</button>
    </Modal>
  );
}
