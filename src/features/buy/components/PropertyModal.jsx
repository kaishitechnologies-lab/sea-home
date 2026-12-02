import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, MapPin, CheckCircle2, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import "./PropertyModal.css";
import { PROPERTY_IMAGES, FALLBACK_IMAGES } from "./propertyImages";

const DOCS = {
  "Legal Pack (PDF)": [
    "Certified title deed copy",
    "Survey plan and boundary report",
    "Encumbrance certificate",
    "Foreign ownership approval",
  ],
  "Financials & Yields": [
    "10-year rental projection",
    "Operating cost breakdown",
    "Tax and levy summary",
    "Comparable sales in the area",
  ],
  "Title Pack": [
    "Verified title report",
    "Land Registry extract",
    "Tea estate production records",
    "Bank transfer and IIA guidance",
  ],
  "SEZ Incentives": [
    "SEZ tax exemption summary",
    "Multi-currency repatriation guide",
    "Golden Visa eligibility notes",
    "Holding and transfer cost sheet",
  ],
  "Schedule Tour": [
    "Available viewing dates",
    "Virtual tour link",
    "Neighbourhood guide",
    "Agent visit confirmation",
  ],
};

const DEFAULT_DOCS = [
  "Verified property report",
  "Title and ownership details",
  "Lease and rental information",
  "Agent contact details",
];

// If an image fails, swap to the local fallback once (avoids an error loop)
const handleImgError = (e) => {
  if (!e.currentTarget.dataset.fb) {
    e.currentTarget.dataset.fb = "1";
    e.currentTarget.src = FALLBACK_IMAGES[0];
  }
};

export default function PropertyModal({ p, mode, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const isView = mode === "view";

  const modal = (
    <div className="pm-overlay" onClick={onClose}>
      <div
        className={`pm-modal ${isView ? "pm-modal--view" : "pm-modal--contact"}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="pm-close" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>

        <div className="pm-head">
          <span className="pm-kicker">{isView ? p.badge1.text : "Contact agent"}</span>
          <h3>{p.title}</h3>
          <p className="pm-loc"><MapPin size={13} /> {p.location}</p>
        </div>

        {isView ? <ViewBody p={p} /> : <ContactBody p={p} onClose={onClose} />}
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}

/* ---------- VIEW: gallery + details, no scroll ---------- */
function ViewBody({ p }) {
  const gallery = PROPERTY_IMAGES[p.id] || FALLBACK_IMAGES;
  const docs = DOCS[p.action.label] || DEFAULT_DOCS;
  const [idx, setIdx] = useState(0);

  const prev = () => setIdx((i) => (i - 1 + gallery.length) % gallery.length);
  const next = () => setIdx((i) => (i + 1) % gallery.length);

  return (
    <div className="pm-view">
      <div className="pm-media">
        <div className="pm-gallery">
          <img src={gallery[idx]} alt={`${p.title} photo ${idx + 1}`} onError={handleImgError} />
          {gallery.length > 1 && (
            <>
              <button className="pm-nav pm-nav--l" onClick={prev} aria-label="Previous photo">
                <ChevronLeft size={18} />
              </button>
              <button className="pm-nav pm-nav--r" onClick={next} aria-label="Next photo">
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
        <div className="pm-thumbs">
          {gallery.map((src, i) => (
            <button
              key={i}
              className={i === idx ? "is-active" : ""}
              onClick={() => setIdx(i)}
              aria-label={`Photo ${i + 1}`}
            >
              <img src={src} alt="" onError={handleImgError} />
            </button>
          ))}
        </div>
      </div>

      <div className="pm-info">
        <div className="pm-stats">
          <div><small>Bedrooms</small><strong>{p.beds}</strong></div>
          <div><small>Bathrooms</small><strong>{p.baths}</strong></div>
          <div><small>Area</small><strong>{p.sqft} sq.ft</strong></div>
          <div><small>Highlight</small><strong>{p.extra}</strong></div>
        </div>

        <div className="pm-price">
          <div>
            <small>Price</small>
            <strong>{p.usd}</strong>
            <span>{p.lkr}</span>
          </div>
          <div className="pm-price__right">
            <small>{p.rightLabel}</small>
            <strong className={p.rightGreen ? "g" : ""}>{p.rightValue}</strong>
          </div>
        </div>

        <div>
          <h4>{p.action.label}</h4>
          <ul className="pm-docs">
            {docs.map((d) => (
              <li key={d}><FileText size={14} /> {d}</li>
            ))}
          </ul>
        </div>

        <div className="pm-tags">
          {p.chips.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- CONTACT: form only ---------- */
const EMPTY = { name: "", email: "", phone: "", interest: "Buy", date: "", message: "" };

function ContactBody({ p, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (form.phone && !/^[+\d\s()-]{7,}$/.test(form.phone))
      e.phone = "Please enter a valid phone number.";
    setErrors(e);
    if (Object.keys(e).length) return;

    // Replace with your real submit call (API / CRM / email)
    console.log("Property enquiry", p.title, form);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="pm-success">
        <CheckCircle2 size={44} color="#0b4a7a" />
        <h4>Enquiry sent</h4>
        <p>An agent will contact you within 24 hours.</p>
        <button className="pm-btn pm-btn--primary" onClick={onClose}>Done</button>
      </div>
    );
  }

  return (
    <div className="pm-form">
      <p className="pm-sub">Send an enquiry about <b>{p.title}</b>.</p>

      <div className="pm-grid">
        <Field label="Full name" value={form.name} onChange={set("name")} error={errors.name} placeholder="Jane Doe" />
        <Field label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} placeholder="you@example.com" />
      </div>

      <div className="pm-grid">
        <Field label="Phone (optional)" value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="+94 77 123 4567" />
        <div className="pm-group">
          <label>I am interested in</label>
          <select value={form.interest} onChange={set("interest")}>
            <option>Buy</option>
            <option>Rent / Lease</option>
            <option>Invest</option>
          </select>
        </div>
      </div>

      <div className="pm-group">
        <label>Preferred viewing date</label>
        <input type="date" value={form.date} onChange={set("date")} />
      </div>

      <div className="pm-group">
        <label>Message (optional)</label>
        <textarea rows={3} value={form.message} onChange={set("message")} placeholder="Anything the agent should know?" />
      </div>

      <button className="pm-btn pm-btn--primary pm-block" onClick={submit}>
        Send enquiry
      </button>
    </div>
  );
}

function Field({ label, error, ...inputProps }) {
  return (
    <div className="pm-group">
      <label>{label}</label>
      <input className={error ? "has-error" : ""} {...inputProps} />
      {error && <small className="pm-error">{error}</small>}
    </div>
  );
}