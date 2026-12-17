import { useLocation, useNavigate } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { terms, privacy } from "../data/legal";
import "./Legal.css";

export default function Legal({ type }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const blocks = type === "terms" ? terms : privacy;
  const title = type === "terms" ? "Terms & Use" : "Privacy Policy";

  const content = (
    <article className="lg">
      {blocks.map(([kind, text], i) => (kind === "h" ? <h3 key={i}>{text}</h3> : <p key={i}>{text}</p>))}
    </article>
  );

  if (state?.auth) {
    return (
      <div className="lg-public">
        <button onClick={() => navigate(-1)}>‹ Back</button>
        {content}
      </div>
    );
  }

  return <AppLayout title={title}>{content}</AppLayout>;
}