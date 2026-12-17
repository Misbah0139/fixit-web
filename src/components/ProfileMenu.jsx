import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "./Icon";
import BlockListModal from "./BlockListModal";
import LanguageModal from "./LanguageModal";
import photo from "../assets/alexa.png";
import "./ProfileMenu.css";

export default function ProfileMenu() {
  const navigate = useNavigate();

  const [popup, setPopup] = useState("");

  return (
    <>
    <div className="pm">
      <button className="pm-user" onClick={() => navigate("/edit-profile")}>
        <img src={photo} alt="" />
        <span><b>Alexa Taylor</b><small>Event Manager</small></span>
      </button>
      <button onClick={() => setPopup("block")}><Icon name="block-list" size={16} tint="var(--primary)" />Block List</button>
      <button onClick={() => setPopup("language")}><Icon name="language" size={16} tint="var(--primary)" />Change Language</button>
      <button className="pm-out" onClick={() => navigate("/login")}>
        <Icon name="logout" size={16} tint="var(--primary)" />Log Out
      </button>
    </div>
    {popup === "block" && <BlockListModal onClose={() => setPopup("")} />}
    {popup === "language" && <LanguageModal onClose={() => setPopup("")} />}
    </>
  );
}
