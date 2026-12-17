import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import ProfileTabs from "../components/ProfileTabs";
import Icon from "../components/Icon";
import allen from "../assets/allen.png";
import { getJobs, saveJobs } from "../utils/jobStore";
import "./Jobs.css";

const pictures = Object.values(import.meta.glob("../assets/job-*.png", { eager: true, import: "default" }));

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const strip = useRef(null);
  const [jobs, setJobs] = useState(getJobs);
  const [tab, setTab] = useState("Description");
  const job = jobs.find((j) => String(j.id) === id);

  function change(data) {
    const list = jobs.map((j) => (j === job ? { ...j, ...data } : j));
    setJobs(list);
    saveJobs(list);
  }

  const active = job?.status === "Active";
  const second = active ? "Job Offers" : "Jobs History";
  const scroll = (x) => strip.current.scrollBy({ left: x, behavior: "smooth" });

  return (
    <AppLayout title="Job Details" onBack={() => navigate("/jobs")}>
      {!job ? (
        <p className="jb-empty">Job not found</p>
      ) : (
        <>
          <div className="jb-info">
            <dl>
              <div><dt>Job Title</dt><dd>{job.title === "We need a plumber for a kitchen" ? "Water Tapes Changing" : job.title}</dd></div>
              <div><dt>Category</dt><dd>{job.category}</dd></div>
              <div><dt>Location</dt><dd>{job.location || job.zip}</dd></div>
              {!active && <div><dt>Price</dt><dd>{typeof job.estimate === "number" ? `$${job.estimate}` : job.estimate}</dd></div>}
              <div><dt>Status</dt><dd><em className={active ? "jb-badge" : job.status === "Completed" ? "jb-badge jb-green" : "jb-badge jb-orange"}>{job.status}</em></dd></div>
            </dl>
            <div className="jb-pictures">
              <header>
                <span>Pictures</span>
                <div>
                  <button onClick={() => scroll(-200)} aria-label="Previous"><Icon name="chevron-left" size={14} /></button>
                  <button onClick={() => scroll(200)} aria-label="Next"><Icon name="chevron-right" size={14} /></button>
                </div>
              </header>
              <div className="jb-strip" ref={strip}>
                {pictures.map((src) => <img key={src} src={src} alt="" />)}
              </div>
            </div>
          </div>

          <ProfileTabs tabs={["Description", second]} active={tab} onChange={setTab} />

          {tab === "Description" ? (
            <div className="jb-table jb-text">{job.description}</div>
          ) : (
            <div className="jb-table">
              <div className="jb-row jb-offer jb-th">
                <span>NAME</span><span>SPECIALITY</span><span>ESTIMATE</span><span>{active ? "ACTION" : "STATUS"}</span>
              </div>
              {job.offers.map((o) => (
                <div key={o.id} className="jb-row jb-offer">
                  <span className="jb-name"><img src={allen} alt="" />{o.name}</span>
                  <span>{o.speciality}</span>
                  <b>{typeof o.estimate === "number" ? `$${o.estimate}` : o.estimate}</b>
                  {active ? (
                    <span className="jb-actions">
                    <button onClick={() => change({ offers: job.offers.filter((x) => x.id !== o.id) })} aria-label="Reject">
                      <Icon name="trash" size={18} />
                    </button>
                    <button onClick={() => change({ status: "In Progress", estimate: o.estimate })} aria-label="Accept">
                      <Icon name="check" size={18} tint="var(--dark)" />
                    </button>
                  </span>
                  ) : (
                    <span><em className="jb-badge jb-orange">Accepted</em></span>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </AppLayout>
  );
}