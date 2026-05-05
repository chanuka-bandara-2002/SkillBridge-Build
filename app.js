const STORAGE_KEY = "skillbridge-user-gigs";
const ESCROW_KEY = "skillbridge-escrow-stage";

const baseGigs = [
  { id: 1, title: "Design a modern logo and brand kit", category: "Design", seller: "Ayesha K", price: 90, rating: 4.9, delivery: 3, image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=1200&q=80", description: "Clean, premium identity system with logo, colors, and typography." },
  { id: 2, title: "Build a React + Tailwind landing page", category: "Development", seller: "Daniel M", price: 180, rating: 4.8, delivery: 4, image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80", description: "Responsive, conversion-focused landing page ready for deployment." },
  { id: 3, title: "SEO optimization for technical websites", category: "Marketing", seller: "Samira T", price: 120, rating: 4.6, delivery: 5, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80", description: "On-page, speed, metadata, and structure improvements." },
  { id: 4, title: "Write persuasive conversion sales copy", category: "Writing", seller: "Leo R", price: 75, rating: 4.7, delivery: 2, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80", description: "High-performing copy for landing pages, ads, and emails." }
];

const reviews = [
  { user: "NovaTech", rating: 5, text: "Super smooth collaboration and quality delivery." },
  { user: "BrightLabs", rating: 4, text: "Strong communication and professional output." },
  { user: "PixelHive", rating: 5, text: "Exceeded expectations and delivered on time." }
];

const escrowStages = ["Pending Payment", "In Progress", "Completed", "Released"];

function getUserGigs() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function getAllGigs() {
  return [...getUserGigs(), ...baseGigs];
}

function stars(rating) {
  const full = Math.round(rating);
  return `${"★".repeat(full)}${"☆".repeat(5 - full)}`;
}

function pageId() {
  return document.body.dataset.page || "";
}

function initGigsPage() {
  const grid = document.getElementById("gigGrid");
  if (!grid) return;

  const search = document.getElementById("searchInput");
  const category = document.getElementById("categoryFilter");
  const rating = document.getElementById("ratingFilter");

  const render = () => {
    const query = search.value.toLowerCase().trim();
    const cat = category.value;
    const min = Number(rating.value);

    const rows = getAllGigs().filter((gig) => {
      const matchesQuery = [gig.title, gig.category, gig.seller].join(" ").toLowerCase().includes(query);
      const matchesCategory = cat === "all" || gig.category === cat;
      return matchesQuery && matchesCategory && gig.rating >= min;
    });

    grid.innerHTML = rows.map((gig) => `
      <article class="soft-card overflow-hidden">
        <img src="${gig.image}" alt="${gig.title}" class="w-full h-44 object-cover" />
        <div class="p-4">
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-semibold text-slate-900">${gig.title}</h3>
            <span class="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-lg">${gig.category}</span>
          </div>
          <p class="text-sm text-slate-500 mt-1">by ${gig.seller}</p>
          <div class="mt-3 flex items-center justify-between">
            <p class="text-amber-500 text-sm">${stars(gig.rating)} <span class="text-slate-600">${gig.rating}</span></p>
            <p class="font-bold text-slate-900">$${gig.price}</p>
          </div>
          <a href="gig-details.html?id=${gig.id}" class="mt-4 inline-flex w-full justify-center rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600">
            View Gig
          </a>
        </div>
      </article>
    `).join("");
  };

  [search, category, rating].forEach((el) => el.addEventListener("input", render));
  [category, rating].forEach((el) => el.addEventListener("change", render));
  render();
}

function initGigDetailsPage() {
  const root = document.getElementById("gigDetailsRoot");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const id = Number(params.get("id")) || 1;
  const gig = getAllGigs().find((g) => g.id === id) || getAllGigs()[0];

  document.getElementById("gigTitle").textContent = gig.title;
  document.getElementById("gigSeller").textContent = `Seller: ${gig.seller} • ${gig.category} • ${gig.rating} stars`;
  document.getElementById("gigImage").src = gig.image;
  document.getElementById("gigDescription").textContent = gig.description;
  document.getElementById("gigRating").textContent = `${stars(gig.rating)} (${gig.rating})`;

  const tiers = [
    { name: "Basic", price: gig.price, days: gig.delivery },
    { name: "Standard", price: Math.round(gig.price * 1.6), days: Math.max(1, gig.delivery - 1) },
    { name: "Premium", price: Math.round(gig.price * 2.3), days: Math.max(1, gig.delivery - 2) }
  ];

  document.getElementById("packageList").innerHTML = tiers.map((tier) => `
    <div class="soft-card p-4">
      <p class="font-semibold">${tier.name}</p>
      <p class="text-2xl font-bold mt-1">$${tier.price}</p>
      <p class="text-sm text-slate-500 mt-1">${tier.days} day delivery</p>
      <button class="order-btn mt-3 w-full rounded-xl bg-indigo-500 px-3 py-2 text-white text-sm font-semibold hover:bg-indigo-600">
        Order with Escrow
      </button>
    </div>
  `).join("");

  document.getElementById("reviewList").innerHTML = reviews.map((r) => `
    <div class="rounded-xl border border-slate-200 p-4">
      <p class="font-semibold text-slate-900">${r.user}</p>
      <p class="text-amber-500 text-sm mt-1">${stars(r.rating)}</p>
      <p class="text-sm text-slate-600 mt-2">${r.text}</p>
    </div>
  `).join("");

  const message = document.getElementById("orderMessage");
  document.querySelectorAll(".order-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem(ESCROW_KEY, "0");
      message.textContent = "Order placed. Payment is held in escrow until work completion.";
      message.className = "mt-3 text-sm font-semibold text-emerald-600";
    });
  });
}

function initDashboardPage() {
  const stagesRoot = document.getElementById("escrowStages");
  if (!stagesRoot) return;
  const advanceBtn = document.getElementById("advanceEscrow");
  const earningsEl = document.getElementById("earningsValue");

  let stage = Number(localStorage.getItem(ESCROW_KEY) || "0");
  if (Number.isNaN(stage) || stage < 0 || stage > 3) stage = 0;

  const drawStages = () => {
    stagesRoot.innerHTML = escrowStages.map((name, idx) => {
      const active = idx <= stage;
      return `<div class="rounded-xl border p-3 text-sm ${active ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-slate-50 border-slate-200 text-slate-500"}">${active ? "✓" : "○"} ${name}</div>`;
    }).join("");
  };

  drawStages();
  advanceBtn.addEventListener("click", () => {
    stage = (stage + 1) % escrowStages.length;
    localStorage.setItem(ESCROW_KEY, String(stage));
    drawStages();
    if (stage === 3) {
      const current = Number(earningsEl.dataset.value || "2480");
      const updated = current + 180;
      earningsEl.dataset.value = String(updated);
      earningsEl.textContent = `$${updated.toLocaleString()}`;
    }
  });
}

function initCreateGigPage() {
  const form = document.getElementById("createGigForm");
  if (!form) return;
  const message = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("gigTitle").value.trim();
    const description = document.getElementById("gigDescription").value.trim();
    const category = document.getElementById("gigCategory").value;
    const price = Number(document.getElementById("gigPrice").value);
    const delivery = Number(document.getElementById("gigDelivery").value);
    const image = document.getElementById("gigImage").value.trim() || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80";

    if (!title || !description || price < 5 || delivery < 1) {
      message.textContent = "Please complete all required fields with valid values.";
      message.className = "text-sm font-semibold text-rose-600";
      return;
    }

    const gig = {
      id: Date.now(),
      title,
      category,
      seller: "You",
      price,
      rating: 5,
      delivery,
      image,
      description
    };

    const existing = getUserGigs();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([gig, ...existing]));

    message.textContent = "Gig published successfully. Check it in the Gigs page.";
    message.className = "text-sm font-semibold text-emerald-600";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGigsPage();
  initGigDetailsPage();
  initDashboardPage();
  initCreateGigPage();
});
