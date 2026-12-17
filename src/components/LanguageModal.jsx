import { useState } from "react";
import Modal from "./Modal";

export default function LanguageModal({ onClose }) {
  const [language, setLanguage] = useState(localStorage.getItem("language") || "English");

  function save() {
    localStorage.setItem("language", language);
    onClose();
  }

  return (
    <Modal title="Change Language" onClose={onClose}>
      {["English", "Arabic", "Spanish"].map((l) => (
        <button key={l} className={language === l ? "md-option on" : "md-option"} onClick={() => setLanguage(l)}>{l}</button>
      ))}
      <button className="md-main" onClick={save}>Change</button>
    </Modal>
  );
}
