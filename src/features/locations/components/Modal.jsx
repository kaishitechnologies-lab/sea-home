import { useEffect } from "react";
import { X } from "lucide-react";
import "./modal.css";

export default function Modal({ title, subtitle, onClose, wide, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="dm-overlay" onClick={onClose}>
      <div
        className={`dm-modal ${wide ? "dm-modal--wide" : ""}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="dm-close" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>
        <h3 className="dm-title">{title}</h3>
        {subtitle && <p className="dm-sub">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}