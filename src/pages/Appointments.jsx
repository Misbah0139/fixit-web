import { useState } from "react";
import AppLayout from "../components/AppLayout";
import Icon from "../components/Icon";
import photo from "../assets/allen.png";
import "./Appointments.css";

const columns = [["Scheduled", 3], ["In Progress", 1], ["Completed", 254]];

export default function Appointments() {
  const [open, setOpen] = useState("");

  return (
    <AppLayout title="Appointments">
      <div className="ap">
        {columns.map(([name, count], c) => (
          <section key={name}>
            <h3><span className={`ap-tag ap-${c}`}>{name}</span> {count}</h3>
            {Array.from({ length: count }, (_, i) => (
              <div className="ap-card" key={i}>
                <small>CONTRACTORS INFO</small>
                <div className="ap-top">
                  <img src={photo} alt="" />
                  <div className="ap-info">
                    <b>Allen Donald</b>
                    <span><Icon name="pin" size={12} tint="var(--primary)" /> Brooklyn , USA</span>
                    <small>DATE &amp; TIME</small>
                    <span>Fri 25, 2024 • 9:30 PM</span>
                  </div>
                  <em>★ 4.8</em>
                </div>
                {open === name + i && (
                  <p><small>USERS INFO</small>(302) 555-0107, Brooklyn , USA<small>ADDITIONAL NOTES</small>Please check the kitchen pipes.</p>
                )}
                <button onClick={() => setOpen(open === name + i ? "" : name + i)}>
                  {open === name + i ? "SHOW LESS ⌃" : "SHOW MORE ⌄"}
                </button>
              </div>
            ))}
          </section>
        ))}
      </div>
    </AppLayout>
  );
}