import { useState } from "react";
import Modal from "./Modal";
import Avatar from "./Avatar";
import Icon from "./Icon";
import jerome from "../assets/blocked/jerome.png";
import esther from "../assets/blocked/esther.png";
import jane from "../assets/blocked/jane.png";
import ronald from "../assets/blocked/ronald.png";
import albert from "../assets/blocked/albert.png";
import devon from "../assets/blocked/devon.png";

const samples = [
  ["Jerome Bell", jerome],
  ["Esther Howard", esther],
  ["Jane Cooper", jane],
  ["Ronald Richards", ronald],
  ["Albert Flores", albert],
  ["Devon Lane", devon],
].map(([name, picture]) => ({ id: name, name, picture, sample: true }));
const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) || fallback;

export default function BlockListModal({ onClose }) {
  const [list, setList] = useState(() => [...read("blockedChats", []), ...samples]);
  const [search, setSearch] = useState("");

  function unblock(person) {
    const next = list.filter((p) => p.id !== person.id);
    setList(next);
    localStorage.setItem("blockedChats", JSON.stringify(next.filter((p) => !p.sample)));
    if (!person.sample) localStorage.setItem("chats", JSON.stringify([person, ...read("chats", [])]));
  }

  return (
    <Modal title="Block List" onClose={onClose}>
      <div className="md-search">
        <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Icon name="search" size={16} tint="var(--dark)" />
      </div>
      <ul className="md-list">
        {list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((p) => (
          <li key={p.id}>
            {p.picture ? (
              <img className="md-photo" src={p.picture} alt="" />
            ) : (
              <Avatar name={p.name} avatar={p.avatar} photo={p.photo} size={40} />
            )}
            <span className="md-info">{p.name}<small>Interior Specialist</small></span>
            <button onClick={() => unblock(p)}>Unblock</button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
