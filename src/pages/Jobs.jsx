import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import ProfileTabs from "../components/ProfileTabs";
import Button from "../components/Button";
import Icon from "../components/Icon";
import confirmed from "../assets/confirmed.png";
import photo from "../assets/job-1.png";
import { getJobs, saveJobs, formatDate } from "../utils/jobStore";
import "./Jobs.css";

const STATUS = { Posted: "Active", "In Progress": "In Progress", Completed: "Completed" };

export default function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState(getJobs);
  const [tab, setTab] = useState("Posted");
  const [deleteId, setDeleteId] = useState(null);
  const [completeId, setCompleteId] = useState(null);
  const posted = tab === "Posted";

  function update(list) {
    setJobs(list);
    saveJobs(list);
  }

  function complete() {
    update(jobs.map((j) => (j.id === completeId ? { ...j, status: "Completed" } : j)));
    setCompleteId(null);
  }

  function remove() {
    update(jobs.filter((j) => j.id !== deleteId));
    setDeleteId(null);
  }

  const list = jobs.filter((j) => j.status === STATUS[tab]);
  const grid = posted ? "jb-row" : "jb-row jb-six";

  return (
    <AppLayout title="Jobs">
      <ProfileTabs tabs={Object.keys(STATUS)} active={tab} onChange={setTab} />
      <div className="jb-table">
        <div className={`${grid} jb-th`}>
          <span>JOB NAME</span>
          <span>DATE POSTED</span>
          <span>CATEGORY</span>
          {!posted && <span>ESTIMATE</span>}
          <span>STATUS</span>
          <span>{posted && "ACTION"}</span>
        </div>
        {list.map((j) => (
          <div key={j.id} className={grid} onClick={() => navigate(`/jobs/${j.id}`)}>
            <span className="jb-name"><img src={photo} alt="" />{j.title}</span>
            <span>{formatDate(j.id)}</span>
            <span>{j.category}</span>
            {!posted && <b>{typeof j.estimate === "number" ? `$${j.estimate}` : j.estimate}</b>}
            <span><em className={tab === "Completed" ? "jb-badge jb-green" : posted ? "jb-badge" : "jb-badge jb-orange"}>{j.status}</em></span>
            <span className="jb-actions" onClick={(e) => e.stopPropagation()}>
              {posted && (
                <>
                  <button onClick={() => setDeleteId(j.id)} aria-label="Delete">
                    <Icon name="trash" size={18} />
                  </button>
                  <button onClick={() => navigate(`/jobs/${j.id}`)} aria-label="Edit">
                    <Icon name="job-edit" size={18} tint="var(--dark)" />
                  </button>
                </>
              )}
              {tab === "In Progress" && (
                <button className="jb-complete" onClick={() => setCompleteId(j.id)}>Complete Job</button>
              )}
            </span>
          </div>
        ))}
        {list.length === 0 && <p className="jb-empty">No jobs yet</p>}
      </div>

      {deleteId && (
        <div className="jb-overlay" onClick={() => setDeleteId(null)}>
          <div className="jb-modal" onClick={(e) => e.stopPropagation()}>
            <button className="jb-x" onClick={() => setDeleteId(null)} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="#0E0C0B" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
            <i><Icon name="trash" size={34} /></i>
            <h2>Delete Post?</h2>
            <p>Are you sure want to delete this job post?</p>
            <Button text="Done" variant="black" onClick={remove} />
          </div>
        </div>
      )}

      {completeId && (
        <div className="jb-overlay" onClick={() => setCompleteId(null)}>
          <div className="jb-modal" onClick={(e) => e.stopPropagation()}>
            <button className="jb-x" onClick={() => setCompleteId(null)} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="#0E0C0B" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2l10 10M12 2L2 12" />
              </svg>
            </button>
            <img className="jb-done" src={confirmed} alt="" />
            <h2>Job Completed?</h2>
            <p>Are you sure you want to mark this job complete?</p>
            <button className="jb-yes" onClick={complete}>Yes, Complete</button>
          </div>
        </div>
      )}
    </AppLayout>
  );
}