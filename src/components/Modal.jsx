import "./Modal.css";

export default function Modal({ title, onClose, children }) {
  return (
    <div className="md-back" onClick={onClose}>
      <div className="md" onClick={(e) => e.stopPropagation()}>
        <button className="md-x" onClick={onClose} aria-label="Close">✕</button>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}
