import { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import TextArea from "./TextArea";
import Icon from "./Icon";
import confirmed from "../assets/confirmed.png";
import "./JobPostDrawer.css";

const CATEGORIES = ["Plumbing", "Electrician", "Snow Removal", "Carpenter", "Painter"];
const UNITS = ["Inches", "Feet", "Square Feet"];
const TYPES = ["image/jpeg", "image/png", "video/mp4"];

export default function JobPostDrawer({ onClose }) {
  const [form, setForm] = useState({
    title: "", category: "Plumbing", zip: "", description: "",
    unit: "Inches", width: "", height: "", area: "",
  });
  const [files, setFiles] = useState([]);
  const [hasSize, setHasSize] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [posted, setPosted] = useState(false);

  function set(name, value) {
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }
  const change = (name) => (e) => set(name, e.target.value);

  function addFiles(list) {
    const all = Array.from(list);
    const ok = all.filter((f) => TYPES.includes(f.type) && f.size <= 100 * 1024 * 1024);
    setFiles([...files, ...ok]);
    setErrors({ ...errors, files: ok.length < all.length ? "Only JPEG, PNG or MP4 up to 100MB" : "" });
  }

  function handleContinue() {
    const next = {};
    if (!form.title.trim()) next.title = "Please enter a job title";
    if (!form.zip.trim()) next.zip = "Please enter your zip code";
    if (!form.description.trim()) next.description = "Please enter a description";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const { unit, width, height, area, ...basic } = form;
    let size = null;
    if (hasSize) size = unit === "Square Feet" ? { unit, area } : { unit, width, height };
    const job = { id: Date.now(), ...basic, size, files: files.map((f) => f.name) };
    const jobs = JSON.parse(localStorage.getItem("jobs") || "[]");
    localStorage.setItem("jobs", JSON.stringify([job, ...jobs]));
    setPosted(true);
  }

  return (
    <div className="job-overlay" onClick={onClose}>
      <aside className="job-drawer" onClick={(e) => e.stopPropagation()}>
        {posted ? (
          <div className="job-done">
            <img src={confirmed} alt="" />
            <h2>Job Posted Successfully</h2>
            <p>Your job has been shared with local contractors.</p>
            <Button text="Done" variant="black" onClick={onClose} />
          </div>
        ) : (
          <>
            <header className="job-head">
              <h3>Create A Job Post</h3>
              <button className="job-close" onClick={onClose} aria-label="Close">
                <Icon name="close" size={14} />
              </button>
            </header>

            <p className="job-label">Photos/Videos <span>(Optional)</span></p>
            <label className="job-upload"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
              <input type="file" multiple hidden accept={TYPES.join(",")}
                onChange={(e) => addFiles(e.target.files)} />
              <i><Icon name="upload" size={16} tint="var(--primary)" /></i>
              <span><b>Click to Upload</b> or drag and drop JPEG, PNG or MP4</span>
              <small>(Max size 100MB)</small>
            </label>
            {files.length > 0 && <p className="job-note">{files.map((f) => f.name).join(", ")}</p>}
            {errors.files && <p className="job-error">{errors.files}</p>}

            <Input label="Job Title" placeholder="Type here..." value={form.title}
              onChange={change("title")} error={errors.title} />

            <div className="job-select">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                <span><small>Category</small>{form.category}</span>
                <Icon name="chevron-down" size={16} />
              </button>
              {menuOpen && (
                <ul>
                  {CATEGORIES.map((c) => (
                    <li key={c} onClick={() => { set("category", c); setMenuOpen(false); }}>{c}</li>
                  ))}
                </ul>
              )}
            </div>

            <Input label="Zip Code" placeholder="Type here..." value={form.zip}
              onChange={change("zip")} error={errors.zip} />
            <TextArea label="Description" placeholder="Type here" height={130}
              value={form.description} onChange={change("description")} error={errors.description} />

            <label className="job-toggle">
              <span className="job-label">Have Dimensions? <span>(Optional)</span></span>
              <input type="checkbox" checked={hasSize} onChange={() => setHasSize(!hasSize)} />
            </label>

            {hasSize && (
              <>
                <p className="job-small">Choose Unit of Measurement</p>
                <div className="job-units">
                  {UNITS.map((u) => (
                    <label key={u} className={form.unit === u ? "on" : ""}>
                      <input type="radio" name="unit" checked={form.unit === u}
                        onChange={() => set("unit", u)} />
                      {u}
                    </label>
                  ))}
                </div>
                <div className="job-sizes">
                  {form.unit === "Square Feet" ? (
                    <Input label="Square Feet" type="number" placeholder="Type here"
                      value={form.area} onChange={change("area")} />
                  ) : (
                    <>
                      <Input label="Width" type="number" placeholder="Type here"
                        value={form.width} onChange={change("width")} />
                      <Input label="Height" type="number" placeholder="Type here"
                        value={form.height} onChange={change("height")} />
                    </>
                  )}
                </div>
              </>
            )}

            <div className="job-bottom">
              <Button text="Continue" variant="black" onClick={handleContinue} />
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
