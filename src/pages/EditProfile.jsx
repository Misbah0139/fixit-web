import { useState } from "react";
import AppLayout from "../components/AppLayout";
import Input from "../components/Input";
import photo from "../assets/alexa.png";
import "./Settings.css";

const start = { first: "Kevin", last: "Backer", email: "kevinbacker436@gmail.com", phone: "+1 (454) 645-6456", photo: "" };

export default function EditProfile() {
  const [form, setForm] = useState(() => ({ ...start, ...JSON.parse(localStorage.getItem("profile") || "{}") }));
  const [message, setMessage] = useState("");
  const [video, setVideo] = useState("");

  function set(name, value) {
    setForm((old) => ({ ...old, [name]: value }));
    setMessage("");
  }
  const change = (name) => (e) => set(name, e.target.value);

  function pick(file) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "video/mp4"].includes(file.type) || file.size > 100 * 1024 * 1024) {
      setMessage("Only JPEG, PNG or MP4 up to 100MB");
      return;
    }
    if (file.type === "video/mp4") {
      setVideo(URL.createObjectURL(file));
      setMessage("Video is shown as preview only");
      return;
    }
    setVideo("");
    if (file.size > 2 * 1024 * 1024) {
      set("photo", URL.createObjectURL(file));
      setMessage("Large photo is shown as preview only");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("photo", reader.result);
    reader.readAsDataURL(file);
  }

  function save() {
    if (!form.first.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setMessage("Please enter first name and a valid email");
      return;
    }
    const photoToSave = form.photo.startsWith("blob:") ? "" : form.photo;
    localStorage.setItem("profile", JSON.stringify({ ...form, photo: photoToSave }));
    setMessage("Saved");
  }

  return (
    <AppLayout title="Settings">
      <section className="st-profile">
        <h3>Edit Profile</h3>
        <div className="st-field">
          <label className="st-photo" onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}>
            {video ? <video src={video} autoPlay muted loop /> : <img src={form.photo || photo} alt="" />}
            <span><b>Click to Upload</b> or drag and drop JPEG, PNG or MP4 <small>(Max size 100MB)</small></span>
            <input type="file" hidden accept="image/jpeg,image/png,video/mp4" onChange={(e) => pick(e.target.files[0])} />
          </label>
          <Input label="First Name" value={form.first} onChange={change("first")} />
          <Input label="Last Name" value={form.last} onChange={change("last")} />
          <Input label="Email address" type="email" value={form.email} onChange={change("email")} />
          <Input label="Phone Number" value={form.phone} onChange={change("phone")} />
          <button className="st-save st-wide" onClick={save}>Save &amp; Update</button>
          {message && <span className="st-message">{message}</span>}
        </div>
      </section>
    </AppLayout>
  );
}