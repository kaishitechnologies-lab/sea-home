const TYPES = [
  "Furnished Villa",
  "Garden Apartment",
  "Sea-View Condo",
  "Tea Estate Bungalow",
  "Surf Studio",
  "Lagoon Villa",
];
const BEDS = ["Studio", "1 Bed", "2 Bed", "3 Bed", "4 Bed"];

// "LKR 130k - 260k" -> 130000, "From LKR 120,000" -> 120000
export function parseLKR(text) {
  const m = String(text).match(/(\d[\d,]*)\s*(k)?/i);
  if (!m) return 100000;
  let n = Number(m[1].replace(/,/g, ""));
  if (m[2]) n *= 1000;
  return n;
}

// Normalizes a featured block or a city into one shape the modal can use
export function toDestination(d, kind) {
  if (kind === "featured") {
    return {
      name: d.title,
      tag: d.tag,
      image: d.image,
      desc: d.text,
      region: d.places,
      areas: d.places.split(",").map((s) => s.trim()),
      basePrice: parseLKR(d.stats[0].value),
      count: parseInt(d.stats[3].value, 10) || 0,
      stats: d.stats,
      features: d.tags,
    };
  }

  return {
    name: d.name,
    tag: d.tag,
    image: d.image,
    desc: d.desc,
    region: d.region,
    areas: d.region.split(",").map((s) => s.trim()),
    basePrice: parseLKR(d.price),
    count: parseInt(d.rentals, 10) || 0,
    stats: [
      { label: "Starting Rent", value: d.price, sub: "per month" },
      { label: "Available", value: d.rentals, sub: "Verified listings" },
    ],
    features: d.features,
  };
}

// Placeholder listings: replace with real data from your API later.
export function buildListings(dest) {
  const shown = Math.min(dest.count, 8);
  return Array.from({ length: shown }, (_, i) => ({
    id: i,
    title: `${TYPES[i % TYPES.length]} ${i + 1}`,
    area: dest.areas[i % dest.areas.length],
    beds: BEDS[i % BEDS.length],
    price: dest.basePrice + i * 15000,
  }));
}

export const formatLKR = (n) => "LKR " + n.toLocaleString("en-US");