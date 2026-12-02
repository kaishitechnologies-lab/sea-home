import { useState } from "react";
import { CheckCircle2, User, Mail, Phone } from "lucide-react";
import Modal from "./Modal";

const DURATIONS = ["1 month", "3 months", "6 months", "12 months", "1+ year"];
const CONTACT_VIA = ["WhatsApp", "Phone Call", "Email"];

export default function RequestForm({ mode, destination, budgets, onClose }) {
  const isSpecialist = mode === "specialist";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    budget: budgets[0],
    duration: DURATIONS[2],
    arrival: "",
    contactVia: CONTACT_VIA[0],
    message: "",
  });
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
    if (isSpecialist && !form.phone) e.phone = "A phone number helps us reach you.";
    setErrors(e);
    if (Object.keys(e).length) return;

    // Replace with your real submit call (API / CRM / email service).
    console.log({ mode, destination, ...form });
    setSent(true);
  };

  const title = isSpecialist
    ? "Speak with a Relocation Specialist"
    : "Submit Relocation Request";
  const subtitle = destination
    ? `Destination: ${destination}`
    : "Tell us what you need and we will scout verified homes for you.";

  if (sent) {
    return (
      <Modal title="Request received" onClose={onClose}>
        <div className="dm-success">
          <CheckCircle2 size={44} color="#0b4a7f" />
          <p className="dm-sub">
            {isSpecialist
              ? `A relocation specialist will contact you via ${form.contactVia} within 24 hours.`
              : "Our team will send you matching verified homes within 48 hours."}
          </p>
          <button className="dm-btn dm-btn--primary" onClick={onClose}>
            Done
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={title} subtitle={subtitle} onClose={onClose}>
      <div className="dm-form">
        <div className="dm-grid">
          <Field
            label="Full name"
            icon={<User size={14} />}
            value={form.name}
            onChange={set("name")}
            error={errors.name}
            placeholder="Your name"
          />
          <Field
            label="Email"
            icon={<Mail size={14} />}
            type="email"
            value={form.email}
            onChange={set("email")}
            error={errors.email}
            placeholder="you@example.com"
          />
        </div>

        <div className="dm-grid">
          <Field
            label={isSpecialist ? "Phone" : "Phone (optional)"}
            icon={<Phone size={14} />}
            value={form.phone}
            onChange={set("phone")}
            error={errors.phone}
            placeholder="+94 ..."
          />
          {isSpecialist ? (
            <div className="dm-group">
              <label>Preferred contact</label>
              <select value={form.contactVia} onChange={set("contactVia")}>
                {CONTACT_VIA.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          ) : (
            <div className="dm-group">
              <label>Monthly budget</label>
              <select value={form.budget} onChange={set("budget")}>
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {!isSpecialist && (
          <div className="dm-grid">
            <div className="dm-group">
              <label>Lease duration</label>
              <select value={form.duration} onChange={set("duration")}>
                {DURATIONS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
            <div className="dm-group">
              <label>Planned arrival date</label>
              <input type="date" value={form.arrival} onChange={set("arrival")} />
            </div>
          </div>
        )}

        <div className="dm-group">
          <label>Message</label>
          <textarea
            rows={4}
            value={form.message}
            onChange={set("message")}
            placeholder={
              isSpecialist
                ? "What would you like to discuss?"
                : "Tell us about your family, work, or preferences..."
            }
          />
        </div>

        <button className="dm-btn dm-btn--primary dm-submit" onClick={submit}>
          {isSpecialist ? "Request a call back" : "Send relocation request"}
        </button>
      </div>
    </Modal>
  );
}

function Field({ label, icon, error, ...inputProps }) {
  return (
    <div className="dm-group">
      <label>{label}</label>
      <div className={`dm-input ${error ? "has-error" : ""}`}>
        {icon}
        <input {...inputProps} />
      </div>
      {error && <small className="dm-error">{error}</small>}
    </div>
  );
}