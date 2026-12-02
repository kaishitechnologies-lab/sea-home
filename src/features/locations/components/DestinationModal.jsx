import { useMemo, useState } from "react";
import { MapPin, Home, CheckCircle2, MessageSquare, SearchCheck } from "lucide-react";
import Modal from "./modal";
import { buildListings, formatLKR } from "../utils/destinations";

export default function DestinationModal({ dest, onClose, onRequest }) {
  const [tab, setTab] = useState("listings");
  const listings = useMemo(() => buildListings(dest), [dest]);

  return (
    <Modal title={dest.name} subtitle={dest.region} onClose={onClose} wide>
      <div className="dm-tabs">
        <button
          className={tab === "listings" ? "is-active" : ""}
          onClick={() => setTab("listings")}
        >
          Listings ({dest.count})
        </button>
        <button
          className={tab === "details" ? "is-active" : ""}
          onClick={() => setTab("details")}
        >
          More Details
        </button>
      </div>

      {tab === "listings" ? (
        <>
          <p className="dm-note">
            Showing {listings.length} of {dest.count} verified rentals
          </p>
          <div className="dm-list">
            {listings.map((l) => (
              <div className="dm-listing" key={l.id}>
                <div className="dm-listing__info">
                  <span className="dm-icon">
                    <Home size={16} />
                  </span>
                  <div>
                    <strong>{l.title}</strong>
                    <small>
                      <MapPin size={11} /> {l.area} · {l.beds}
                    </small>
                  </div>
                </div>
                <span className="dm-price">
                  {formatLKR(l.price)}
                  <small>/ mo</small>
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="dm-details">
          <p className="dm-desc">{dest.desc}</p>

          <div className="dm-stats">
            {dest.stats.map((s) => (
              <div className="dm-stat" key={s.label}>
                <small>{s.label}</small>
                <strong>{s.value}</strong>
                <span>{s.sub}</span>
              </div>
            ))}
          </div>

          <h4>Highlights</h4>
          <ul className="dm-features">
            {dest.features.map((f) => (
              <li key={f}>
                <CheckCircle2 size={15} /> {f}
              </li>
            ))}
          </ul>

          <h4>Areas covered</h4>
          <div className="dm-tags">
            {dest.areas.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
      )}

      <div className="dm-actions">
        <button className="dm-btn dm-btn--primary" onClick={() => onRequest("relocation")}>
          <SearchCheck size={15} /> Submit Relocation Request
        </button>
        <button className="dm-btn dm-btn--ghost" onClick={() => onRequest("specialist")}>
          <MessageSquare size={15} /> Speak with Specialist
        </button>
      </div>
    </Modal>
  );
}