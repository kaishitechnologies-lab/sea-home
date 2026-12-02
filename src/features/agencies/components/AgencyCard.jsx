import { useState } from "react";
import { Star, MapPin, ShieldCheck, X, Home, Mail, Phone, User, CheckCircle2 } from "lucide-react";

const LISTING_TYPES = [
  "Freehold Villa",
  "Beachfront Plot",
  "Boutique Condominium",
  "Colonial Bungalow",
  "Agro Estate Parcel",
  "Commercial Unit",
];

// Placeholder listings: replace with real data from your API later.
function buildListings(a) {
  const total = parseInt(String(a.stats[0].value).replace(/\D/g, ""), 10) || 0;
  const shown = Math.min(total, 6);
  const areas = a.location.split(",").map((s) => s.trim()).filter(Boolean);

  return Array.from({ length: shown }, (_, i) => ({
    id: i,
    title: `${LISTING_TYPES[i % LISTING_TYPES.length]} #${i + 1}`,
    area: areas[i % areas.length] || a.location,
    price: `$${(180 + i * 35).toLocaleString()}K`,
    beds: i % 3 === 0 ? "Studio" : `${2 + (i % 4)} Bed`,
  }));
}

const EMPTY_FORM = { name: "", email: "", phone: "", interest: "Buy", message: "" };

export default function AgencyCard({ a }) {
  const [modal, setModal] = useState(null); // null | "listings" | "contact"
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const isNda = /NDA/i.test(a.cta);
  const listings = buildListings(a);
  const listingCount = a.stats[0].value;

  const openContact = () => {
    setSent(false);
    setErrors({});
    setForm({
      ...EMPTY_FORM,
      message: isNda ? `Please send me the NDA portfolio for ${a.name}.` : "",
    });
    setModal("contact");
  };

  const close = () => {
    setModal(null);
    setSent(false);
  };

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (form.phone && !/^[+\d\s()-]{7,}$/.test(form.phone)) e.phone = "Please enter a valid phone number.";
    return e;
  };

  const submit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    // Replace with your real submit call (API / email service).
    console.log("Contact request for", a.name, form);
    setSent(true);
  };

  return (
    <>
      <article className="ag-card">
        <div className="ag-card__top">
          <span className="ag-card__tag">{a.tag}</span>
          {a.ultra ? (
            <span className="ag-card__ultra">
              <ShieldCheck size={13} fill="#0b5394" color="#fff" /> {a.ultra}
            </span>
          ) : (
            <span className="ag-card__rating">
              <Star size={12} fill="#0b5394" color="#0b5394" /> <b>{a.rating}</b> <i>{a.reviews}</i>
            </span>
          )}
        </div>

        <h3 className="ag-card__name">{a.name}</h3>
        <p className="ag-card__loc">
          <MapPin size={12} /> {a.location}
        </p>

        <div className="ag-card__spec">
          <span>SPECIALIZATION</span>
          <strong>{a.specialization}</strong>
        </div>

        <div className="ag-card__person">
          <div className="ag-avatars">
            {a.people.map((p, i) => (
              <span key={i} className={`ag-avatar ${p.dark ? "is-dark" : ""}`}>
                {p.initials}
              </span>
            ))}
          </div>
          <div>
            <strong>{a.personName}</strong>
            <small>{a.personRole}</small>
          </div>
        </div>

        <div className="ag-card__stats">
          {a.stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="ag-card__badges">
          {a.badges.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>

        <div className="ag-card__actions">
          <button
            className="ag-btn ag-btn--primary"
            onClick={() => (isNda ? openContact() : setModal("listings"))}
          >
            {a.cta}
          </button>
          <button className="ag-btn ag-btn--ghost" onClick={openContact}>
            Contact
          </button>
        </div>
      </article>

      {modal && (
        <div className="ag-modal-overlay" onClick={close}>
          <div
            className="ag-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="ag-modal__close" onClick={close} aria-label="Close">
              <X size={16} />
            </button>

            {modal === "listings" && (
              <>
                <h3>{a.name}</h3>
                <p className="ag-modal__sub">
                  Showing {listings.length} of {listingCount} listings in {a.location}
                </p>

                {listings.map((l) => (
                  <div className="ag-listing" key={l.id}>
                    <div className="ag-listing__info">
                      <span className="ag-listing__icon">
                        <Home size={16} />
                      </span>
                      <div>
                        <strong>{l.title}</strong>
                        <small>
                          <MapPin size={11} /> {l.area} · {l.beds}
                        </small>
                      </div>
                    </div>
                    <span className="ag-listing__price">{l.price}</span>
                  </div>
                ))}

                <button
                  className="ag-btn ag-btn--primary ag-modal__cta"
                  onClick={() => openContact()}
                >
                  Ask about these listings
                </button>
              </>
            )}

            {modal === "contact" && !sent && (
              <>
                <h3>Contact {a.personName}</h3>
                <p className="ag-modal__sub">{a.name} · {a.personRole}</p>

                <div className="ag-form">
                  <div className="ag-form__grid">
                    <Field
                      label="Full name"
                      icon={<User size={14} />}
                      value={form.name}
                      onChange={update("name")}
                      error={errors.name}
                      placeholder="Your name"
                    />
                    <Field
                      label="Email"
                      icon={<Mail size={14} />}
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      error={errors.email}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="ag-form__grid">
                    <Field
                      label="Phone (optional)"
                      icon={<Phone size={14} />}
                      value={form.phone}
                      onChange={update("phone")}
                      error={errors.phone}
                      placeholder="+94 ..."
                    />
                    <div className="ag-form__group">
                      <label>I am interested in</label>
                      <select value={form.interest} onChange={update("interest")}>
                        <option>Buy</option>
                        <option>Rent / Lease</option>
                        <option>Invest</option>
                        <option>Sell</option>
                      </select>
                    </div>
                  </div>

                  <div className="ag-form__group">
                    <label>Message</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={update("message")}
                      placeholder="Tell us what you are looking for..."
                    />
                  </div>

                  <button className="ag-btn ag-btn--primary ag-modal__cta" onClick={submit}>
                    Send request
                  </button>
                </div>
              </>
            )}

            {modal === "contact" && sent && (
              <div className="ag-success">
                <CheckCircle2 size={44} color="#0b5394" />
                <h3>Request sent</h3>
                <p className="ag-modal__sub">
                  {a.personName} will get back to you within 24 hours.
                </p>
                <button className="ag-btn ag-btn--primary ag-modal__cta" onClick={close}>
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, icon, error, ...inputProps }) {
  return (
    <div className="ag-form__group">
      <label>{label}</label>
      <div className={`ag-form__input ${error ? "has-error" : ""}`}>
        {icon}
        <input {...inputProps} />
      </div>
      {error && <small className="ag-form__error">{error}</small>}
    </div>
  );
}