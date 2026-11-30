import { useRef, useState } from "react";
import { ChevronLeft, ArrowRight } from "lucide-react";
import PropertyCard from "./PropertyCard";
import "./pager.css";

const IMG = "/buy-property.jpeg";
const PAGE_SIZE = 6;

export const properties = [
  {
    id: 1, image: IMG,
    badge1: { text: "100% FOREIGN FREEHOLD", color: "blue" }, badge2: "4TH FL+ CONDO ACT",
    overlay: { icon: "trending_up", label: "Projected Net Yield:", value: "8.4% Net" },
    location: "Galle Face Terrace, Colombo 03", title: "The Ocean Sapphire Freehold Penthouse",
    beds: 3, baths: 4, sqft: "2,850", extra: "Floor 26",
    chips: ["Tokyo Desk Ready", "Private Plunge Pool", "Dual Parking"],
    usd: "$680,000 USD", lkr: "LKR 204,000,000 • Inward IIA Transfer",
    rightLabel: "Est. Rental", rightValue: "$4,200 / mo",
    action: { icon: "analytics", label: "Financials & Yields" },
  },
  {
    id: 2, image: IMG,
    badge1: { text: "99-YEAR EXTENDABLE LEASE", color: "orange" }, badge2: "BOI STRUCTURE APPR",
    overlay: { icon: "verified", label: "Projected Net Yield:", value: "9.2% Net", green: true },
    location: "Thalpe Golden Mile, Galle Coast", title: "Serendib Colonial Beachfront Estate",
    beds: 5, baths: 6, sqft: "5,400", extra: "1.2 Acres Beach",
    chips: ["Staff Quarters", "Industrial Backup Gen", "Direct Beach Access"],
    usd: "$1,250,000 USD", lkr: "LKR 375,000,000 • Tourism License Ready",
    rightLabel: "Annual Gross", rightValue: "$145,000 / yr",
    action: { icon: "description", label: "Legal Pack (PDF)" },
  },
  {
    id: 3, image: IMG,
    badge1: { text: "ACTIVE TURNKEY RESORT", color: "green" }, badge2: "BIM SAVIYA TITLE",
    overlay: { icon: "payments", label: "Projected Net Yield:", value: "11.5% Net", green: true },
    location: "Pelena Coast, Weligama", title: "Weligama Bay Surf & Boutique Villa",
    beds: 4, baths: 4, sqft: "3,200", extra: "35 Perches",
    chips: ["Walk to Main Break", "Coworking Lounge", "Starlink & Fiber Ready"],
    usd: "$540,000 USD", lkr: "LKR 162,000,000 • Airbnb Superhost 4.98★",
    rightLabel: "ADR Peak", rightValue: "$380 / nt",
    action: { icon: "bar_chart", label: "Financials & Yields" },
  },
  {
    id: 4, image: IMG,
    badge1: { text: "HERITAGE FREEHOLD", color: "purple" }, badge2: "ORGANIC TEA YIELD",
    overlay: { icon: "nature", label: "Agricultural ROI:", value: "7.1% Net" },
    location: "Pedro Valley, Nuwara Eliya", title: "Nuwara Eliya Mountain Mist Tea Bungalow",
    beds: 4, baths: 3, sqft: "3,800", extra: "4.5 Acres Tea",
    chips: ["Crop Harvest Income", "Fireplace Suites", "Cool Climate (16°C)"],
    usd: "$420,000 USD", lkr: "LKR 126,000,000 • Pure Spring Water Source",
    rightLabel: "Tea Production", rightValue: "1,800 kg / mo",
    action: { icon: "verified_user", label: "Title Pack" },
  },
  {
    id: 5, image: IMG,
    badge1: { text: "TAX-EXEMPT SEZ FREEHOLD", color: "blue" }, badge2: "OFFSHORE ACCTS ALL",
    overlay: { icon: "account_balance", label: "Capital Gains:", value: "0% SEZ Tax" },
    location: "Port City SEZ (Special Economic Zone), Colombo", title: "Port City Marina View Horizon Residence",
    beds: 2, baths: 2, sqft: "1,450", extra: "Marina Frontage",
    chips: ["Multi-Currency Repat", "VIP Yacht Slip", "Golden Visa Tier 1"],
    usd: "$395,000 USD", lkr: "LKR 118,500,000 • 9.8% Net Projected Yield",
    rightLabel: "Holding Tax", rightValue: "0% Exempt", rightGreen: true,
    action: { icon: "verified_user", label: "SEZ Incentives" },
  },
  {
    id: 6, image: IMG,
    badge1: { text: "99-YEAR LEASE", color: "green" }, badge2: "GATED PRIVACY",
    overlay: { icon: "speed", label: "Commute:", value: "20 Min to CBD" },
    pin: true, location: "Hotel Road, Mount Lavinia", title: "Mount Lavinia Sunset Shoreline Villa",
    beds: 3, baths: 3.5, sqft: "2,600", extra: "20 Perches",
    chips: ["Commuter Rail 5 Min", "Fiber Broadband", "Full Generator Setup"],
    usd: "$310,000 USD", lkr: "LKR 93,000,000 • Projected Yield: 8.1% Net",
    rightLabel: "Long-Term Rent", rightValue: "$2,100 / mo",
    action: { icon: "calendar_month", label: "Schedule Tour" },
  },
  {
    id: 7, image: IMG,
    badge1: { text: "100% FOREIGN FREEHOLD", color: "blue" }, badge2: "BOI APPROVED",
    overlay: { icon: "trending_up", label: "Projected Net Yield:", value: "7.9% Net" },
    location: "Bambalapitiya, Colombo 04", title: "Bambalapitiya Garden Townhouse",
    beds: 3, baths: 3, sqft: "2,100", extra: "Garden Terrace",
    chips: ["Walk to Beach", "Solar Ready", "Covered Parking"],
    usd: "$365,000 USD", lkr: "LKR 109,500,000 • Inward IIA Transfer",
    rightLabel: "Est. Rental", rightValue: "$2,400 / mo",
    action: { icon: "analytics", label: "Financials & Yields" },
  },
  {
    id: 8, image: IMG,
    badge1: { text: "99-YEAR LEASE", color: "green" }, badge2: "GATED COMMUNITY",
    overlay: { icon: "speed", label: "Commute:", value: "25 Min to CBD" },
    pin: true, location: "Kottawa, Maharagama", title: "Kottawa Hillside Family Home",
    beds: 4, baths: 3, sqft: "2,900", extra: "18 Perches",
    chips: ["International School 10 Min", "Fiber Broadband", "Backup Generator"],
    usd: "$285,000 USD", lkr: "LKR 85,500,000 • Foreign Lease Ready",
    rightLabel: "Long-Term Rent", rightValue: "$1,900 / mo",
    action: { icon: "calendar_month", label: "Schedule Tour" },
  },
  {
    id: 9, image: IMG,
    badge1: { text: "ACTIVE TURNKEY RESORT", color: "orange" }, badge2: "BIM SAVIYA TITLE",
    overlay: { icon: "payments", label: "Projected Net Yield:", value: "10.8% Net", green: true },
    location: "Ahangama Surf Strip, Galle", title: "Ahangama Surf Lodge with 6 Suites",
    beds: 6, baths: 6, sqft: "4,200", extra: "45 Perches",
    chips: ["Surf Break 2 Min", "Pool Deck", "Staff Quarters"],
    usd: "$890,000 USD", lkr: "LKR 267,000,000 • SLTDA Licensed",
    rightLabel: "ADR Peak", rightValue: "$310 / nt",
    action: { icon: "bar_chart", label: "Financials & Yields" },
  },
  {
    id: 10, image: IMG,
    badge1: { text: "HERITAGE FREEHOLD", color: "purple" }, badge2: "COLONIAL BUNGALOW",
    overlay: { icon: "account_balance", label: "Capital Gains:", value: "Heritage Listed" },
    location: "Old Dutch Quarter, Galle Fort", title: "Dutch Fort Heritage Townhouse",
    beds: 3, baths: 3, sqft: "2,300", extra: "Courtyard",
    chips: ["UNESCO Zone", "Rooftop Terrace", "Original Timber Floors"],
    usd: "$560,000 USD", lkr: "LKR 168,000,000 • Heritage Title Pack",
    rightLabel: "Short-Stay Rent", rightValue: "$520 / nt",
    action: { icon: "description", label: "Legal Pack (PDF)" },
  },
  {
    id: 11, image: IMG,
    badge1: { text: "TAX-EXEMPT SEZ FREEHOLD", color: "blue" }, badge2: "CORPORATE READY",
    overlay: { icon: "verified", label: "Projected Net Yield:", value: "8.7% Net" },
    location: "Port City SEZ, Colombo", title: "Port City Skyline Office Suite",
    beds: 0, baths: 2, sqft: "1,800", extra: "Office Floor",
    chips: ["Corporate Registration", "Fiber 1Gbps", "Dedicated Lift"],
    usd: "$470,000 USD", lkr: "LKR 141,000,000 • SEZ Tax Holiday",
    rightLabel: "Annual Gross", rightValue: "$41,000 / yr",
    action: { icon: "verified_user", label: "SEZ Incentives" },
  },
  {
    id: 12, image: IMG,
    badge1: { text: "99-YEAR EXTENDABLE LEASE", color: "orange" }, badge2: "LAGOON FRONTAGE",
    overlay: { icon: "verified", label: "Projected Net Yield:", value: "8.9% Net", green: true },
    location: "Negombo Lagoon Edge, Negombo", title: "Negombo Lagoon Pool Villa",
    beds: 4, baths: 4, sqft: "3,100", extra: "Lagoon Frontage",
    chips: ["Airport 15 Min", "Private Pool", "Boat Dock"],
    usd: "$430,000 USD", lkr: "LKR 129,000,000 • Foreign Lease Registered",
    rightLabel: "Est. Rental", rightValue: "$2,900 / mo",
    action: { icon: "analytics", label: "Financials & Yields" },
  },
];

export default function Properties() {
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const totalPages = Math.ceil(properties.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visible = properties.slice(start, start + PAGE_SIZE);

  const goTo = (n) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="buy-grid" ref={topRef}>
        {visible.map((p) => (
          <PropertyCard key={p.id} p={p} />
        ))}
      </section>

      <nav className="buy-pager" aria-label="Pagination">
        <button
          className="pg-arrow"
          disabled={page === 1}
          onClick={() => goTo(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={20} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={`pg-num ${n === page ? "active" : ""}`}
            onClick={() => goTo(n)}
          >
            {n}
          </button>
        ))}

        <button
          className="pg-next"
          disabled={page === totalPages}
          onClick={() => goTo(page + 1)}
        >
          Next Page <ArrowRight size={18} />
        </button>
      </nav>
    </>
  );
}