/* ==========================================================================
   Poster Zone — product data
   Converted from backend/seed.py — static dataset for the HTML/CSS mockup.
   ========================================================================== */

const SIZES = [
  { label: "A4 (8x11 in)", delta: 0 },
  { label: "A3 (12x17 in)", delta: 200 },
  { label: "A2 (17x23 in)", delta: 500 },
];

const POSTERS = [
  { slug: "pulp-fiction-noir", title: "Pulp Fiction — Neon Noir", category: "Movies", price: 299, featured: true,
    image: "https://images.unsplash.com/photo-1489599735734-79b4169c2a78?auto=format&fit=crop&w=900&q=80",
    description: "A neon-drenched tribute to Tarantino's cult classic. Bold typography, retro palette." },
  { slug: "cinema-marquee-lights", title: "Cinema Marquee", category: "Movies", price: 349, featured: false,
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=900&q=80",
    description: "Classic marquee bulbs — a nostalgic ode to the golden age of cinema." },
  { slug: "vintage-film-reel", title: "Reel Story", category: "Movies", price: 279, featured: false,
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80",
    description: "Grainy film reel print for the analog purist. Muted tones, museum-grade paper." },

  { slug: "tokyo-neon-night", title: "Tokyo Neon", category: "Anime", price: 399, featured: true,
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=80",
    description: "Rain-soaked Shibuya at midnight. Vaporwave grade, thick ink outlines." },
  { slug: "sakura-samurai", title: "Sakura Samurai", category: "Anime", price: 429, featured: false,
    image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=900&q=80",
    description: "Cherry-blossom warrior in a lone frame. Ukiyo-e inspired composition." },

  { slug: "vinyl-groove", title: "Vinyl Groove", category: "Music", price: 259, featured: true,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80",
    description: "For the audiophile's wall. Deep black grooves, warm amber glow." },
  { slug: "guitar-heroes", title: "Guitar Heroes", category: "Music", price: 289, featured: false,
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=80",
    description: "A tribute to six-string legends. High-contrast monochrome print." },

  { slug: "keep-going", title: "Keep Going", category: "Motivational", price: 199, featured: true,
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=900&q=80",
    description: "Two words. Every morning. Bold serif on textured paper." },
  { slug: "hustle-quiet", title: "Hustle Quietly", category: "Motivational", price: 219, featured: false,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    description: "Understated typographic reminder for the deep-work desk." },

  { slug: "basketball-dunk", title: "Above the Rim", category: "Sports", price: 329, featured: false,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
    description: "Frozen mid-air. Ink-splash edges. For hoop dreamers." },
  { slug: "football-fever", title: "Football Fever", category: "Sports", price: 339, featured: true,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=80",
    description: "Roaring stadium in silhouette. High-contrast red and black." },

  { slug: "chromatic-strokes", title: "Chromatic Strokes", category: "Abstract", price: 359, featured: true,
    image: "https://images.unsplash.com/photo-1706630909453-c1058a447373?auto=format&fit=crop&w=900&q=80",
    description: "Wild colour play — hand-painted digital print. Adds life to any wall." },
  { slug: "red-white-blue", title: "RWB Composition", category: "Abstract", price: 379, featured: false,
    image: "https://images.unsplash.com/photo-1705420292539-ac64810ef8a1?auto=format&fit=crop&w=900&q=80",
    description: "Bold red-white-blue geometry. Statement piece for modern interiors." },

  { slug: "misty-mountains", title: "Misty Mountains", category: "Nature", price: 269, featured: false,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    description: "Fog-shrouded peaks. A slow-breath print for the study." },
  { slug: "forest-canopy", title: "Forest Canopy", category: "Nature", price: 249, featured: true,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
    description: "Looking up through the canopy — deep greens, dappled light." },

  { slug: "less-is-more", title: "Less Is More", category: "Minimal", price: 189, featured: true,
    image: "https://images.unsplash.com/photo-1495001258031-d1b407bc1776?auto=format&fit=crop&w=900&q=80",
    description: "Three words. One line. Everything you need." },
  { slug: "single-line", title: "Single Line", category: "Minimal", price: 209, featured: false,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
    description: "One continuous line — the essence of form." },

  { slug: "paris-in-ink", title: "Paris In Ink", category: "Travel", price: 289, featured: false,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
    description: "The city of light — reduced to sharp ink strokes." },
  { slug: "tokyo-alleys", title: "Tokyo Alleys", category: "Travel", price: 299, featured: true,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80",
    description: "Narrow lantern-lit lanes. Deep blues and warm reds." },

  { slug: "pixel-warrior", title: "Pixel Warrior", category: "Gaming", price: 269, featured: true,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80",
    description: "Sprite-era hero, framed like a modern art piece." },
  { slug: "arcade-glow", title: "Arcade Glow", category: "Gaming", price: 289, featured: false,
    image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=80",
    description: "The purr of the CRT, the neon buzz. A gamer's shrine." },
];

// The array above renders instantly on first paint. As soon as the backend
// responds we replace its contents in place (same array reference, so any
// code holding onto POSTERS keeps working) and let pages re-render.
async function pzLoadProductsFromAPI() {
  try {
    const res = await fetch("/api/products");
    if (!res.ok) return;
    const products = await res.json();
    if (!Array.isArray(products) || products.length === 0) return;
    POSTERS.length = 0;
    products.forEach((p) => POSTERS.push({
      slug: p.slug, title: p.title, category: p.category,
      price: p.price, featured: p.featured, image: p.image, description: p.description,
    }));
    document.dispatchEvent(new CustomEvent("pz:products-ready"));
  } catch (e) { /* keep the bundled fallback catalog */ }
}
document.addEventListener("DOMContentLoaded", pzLoadProductsFromAPI);

function getCategories() {
  const map = {};
  POSTERS.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
  return Object.keys(map).map((name) => ({ name, count: map[name] }));
}

function formatPrice(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
