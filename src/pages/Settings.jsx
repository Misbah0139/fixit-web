import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import Input from "../components/Input";
import * as hasher from "../utils/hashPassword";
import "./Settings.css";

const hashPassword = hasher.default || hasher["hashPassword"];
const empty = { current: "", next: "", confirm: "" };

export default function Settings() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [notify, setNotify] = useState(localStorage.getItem("notify") !== "off");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const change = (name) => (e) => {
    setForm({ ...form, [name]: e.target.value });
    setErrors({ ...errors, [name]: "" });
    setMessage("");
  };

  async function save() {
    const found = {};
    const account = JSON.parse(localStorage.getItem("account") || "null");
    const key = account && "passwordHash" in account ? "passwordHash" : "password";
    const changing = form.current || form.next || form.confirm;

    if (changing) {
      if (!account || (await hashPassword(form.current)) !== account[key]) found.current = "Invalid Password";
      if (!form.next) found.next = "Please create a password";
      if (form.next !== form.confirm) found.confirm = "Passwords do not match";
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (changing) {
      localStorage.setItem("account", JSON.stringify({ ...account, [key]: await hashPassword(form.next) }));
      setForm(empty);
    }
    localStorage.setItem("notify", notify ? "on" : "off");
    setMessage("Saved");
  }

  function deleteAccount() {
    if (!window.confirm("Are you sure you want to delete your account?")) return;
    localStorage.clear();
    navigate("/");
  }

  return (
    <AppLayout title="Settings">
      <section className="st-row">
        <h3>Change Password</h3>
        <div className="st-field">
          <Input label="Current Password" type="password" value={form.current} onChange={change("current")} error={errors.current} />
          <Input label="Create password" type="password" value={form.next} onChange={change("next")} error={errors.next} />
          <Input label="Confirm password" type="password" value={form.confirm} onChange={change("confirm")} error={errors.confirm} />
        </div>
      </section>
      <section className="st-row">
        <h3>Notifications Settings</h3>
        <label className="st-field st-toggle">
          Notifications Settings
          <input type="checkbox" checked={notify} onChange={() => setNotify(!notify)} />
        </label>
      </section>
      <section className="st-row">
        <h3>Delete Account</h3>
        <button className="st-field st-delete" onClick={deleteAccount}>Yes, Delete Account</button>
      </section>
      <button className="st-save" onClick={save}>Save &amp; Update</button>
      {message && <span className="st-message">{message}</span>}
    </AppLayout>
  );
}
