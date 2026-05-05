/* SkillBridge – shared JS (Green 3D Theme) */

// ── Mobile nav + dropdowns ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  const profileBtn = document.getElementById('profile-btn');
  const profileMenu = document.getElementById('profile-menu');
  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', e => { e.stopPropagation(); profileMenu.classList.toggle('hidden'); });
    document.addEventListener('click', () => profileMenu.classList.add('hidden'));
  }

  const notifBtn = document.getElementById('notif-btn');
  const notifPanel = document.getElementById('notif-panel');
  if (notifBtn && notifPanel) {
    notifBtn.addEventListener('click', e => { e.stopPropagation(); notifPanel.classList.toggle('hidden'); });
    document.addEventListener('click', () => notifPanel.classList.add('hidden'));
  }

  // Init 3D tilt on gig cards after a tick so DOM is ready
  setTimeout(init3DTilt, 100);
});

// ── 3D Card Tilt ──────────────────────────────────────────────────
function init3DTilt() {
  document.querySelectorAll('.gig-card').forEach(card => {
    card.addEventListener('mousemove', onTiltMove);
    card.addEventListener('mouseleave', onTiltLeave);
    card.addEventListener('mouseenter', onTiltEnter);
  });
}

function onTiltEnter(e) {
  e.currentTarget.style.transition = 'transform 0.1s ease, box-shadow 0.3s ease';
}
function onTiltMove(e) {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
  const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
  card.style.transition = 'box-shadow 0.3s ease';
  card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg) translateY(-6px) scale(1.015)`;
}
function onTiltLeave(e) {
  const card = e.currentTarget;
  card.style.transition = 'transform 0.45s cubic-bezier(0.175,0.885,0.32,1.275), box-shadow 0.35s ease';
  card.style.transform = '';
}

// ── Toast notification ─────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const palette = {
    success: 'from-emerald-600 to-green-700',
    error:   'from-red-600 to-red-700',
    info:    'from-teal-600 to-emerald-700',
    warn:    'from-amber-500 to-orange-500',
  };
  const t = document.createElement('div');
  t.className = `fixed bottom-6 right-6 z-[200] flex items-center gap-3 px-5 py-3.5 rounded-2xl text-white text-sm font-semibold shadow-2xl bg-gradient-to-r ${palette[type]} transition-all duration-300`;
  t.style.animation = 'fadeSlideUp 0.3s ease';
  t.innerHTML = `<span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(10px)';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

// ── Modal helpers ──────────────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('hidden'); document.body.style.overflow = ''; }
}
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.add('hidden');
    document.body.style.overflow = '';
  }
});

// ── Gig data ──────────────────────────────────────────────────────
const GIG_DATA = [
  { id:1,  title:'I will design a stunning modern logo for your brand', seller:'Elena Craft',   avatar:'EC', level:'Top Rated', rating:4.9, reviews:812,  price:49,  delivery:2,  category:'Design',      img:'https://picsum.photos/seed/logo1/400/260',    tags:['logo','branding','vector']       },
  { id:2,  title:'I will build a full-stack React web application',      seller:'Dev Masters',  avatar:'DM', level:'Pro',       rating:4.8, reviews:634,  price:199, delivery:7,  category:'Development', img:'https://picsum.photos/seed/react1/400/260',   tags:['react','nodejs','api']           },
  { id:3,  title:'I will write SEO-optimized blog posts and articles',   seller:'WordSmith Pro',avatar:'WP', level:'Level 2',   rating:4.7, reviews:428,  price:29,  delivery:3,  category:'Writing',     img:'https://picsum.photos/seed/writing1/400/260', tags:['seo','content','blog']           },
  { id:4,  title:'I will create a professional explainer video animation',seller:'MotionLab',   avatar:'ML', level:'Top Rated', rating:5.0, reviews:1034, price:149, delivery:5,  category:'Video',       img:'https://picsum.photos/seed/video1/400/260',   tags:['animation','explainer','2d']    },
  { id:5,  title:'I will manage and grow your social media accounts',    seller:'Social Guru',  avatar:'SG', level:'Level 2',   rating:4.6, reviews:309,  price:89,  delivery:30, category:'Marketing',   img:'https://picsum.photos/seed/social1/400/260',  tags:['instagram','social','growth']   },
  { id:6,  title:'I will design a beautiful mobile app UI in Figma',    seller:'UIX Studio',   avatar:'US', level:'Pro',       rating:4.9, reviews:567,  price:129, delivery:4,  category:'Design',      img:'https://picsum.photos/seed/uiux1/400/260',    tags:['figma','mobile','ux']            },
  { id:7,  title:'I will do professional photo editing and retouching',  seller:'PixelPerfect', avatar:'PP', level:'Level 1',   rating:4.5, reviews:187,  price:19,  delivery:1,  category:'Photography', img:'https://picsum.photos/seed/photo1/400/260',   tags:['editing','retouch','lightroom'] },
  { id:8,  title:'I will create a WordPress website with custom theme',  seller:'WPExpert',     avatar:'WE', level:'Level 2',   rating:4.7, reviews:391,  price:99,  delivery:5,  category:'Development', img:'https://picsum.photos/seed/wp1/400/260',       tags:['wordpress','website','theme']   },
  { id:9,  title:'I will write compelling product descriptions for your store', seller:'CopyKing', avatar:'CK', level:'Level 1', rating:4.4, reviews:144, price:15,  delivery:2,  category:'Writing',     img:'https://picsum.photos/seed/copy1/400/260',    tags:['copywriting','ecommerce','product']},
  { id:10, title:'I will create a complete brand identity package',      seller:'BrandForge',   avatar:'BF', level:'Top Rated', rating:4.9, reviews:723,  price:299, delivery:7,  category:'Design',      img:'https://picsum.photos/seed/brand1/400/260',   tags:['branding','identity','design']  },
  { id:11, title:'I will develop a custom Shopify eCommerce store',      seller:'ShopifyDev',   avatar:'SD', level:'Pro',       rating:4.8, reviews:489,  price:249, delivery:10, category:'Development', img:'https://picsum.photos/seed/shopify1/400/260', tags:['shopify','ecommerce','store']   },
  { id:12, title:'I will create engaging TikTok and Reels video content',seller:'ViralClips',   avatar:'VC', level:'Level 2',   rating:4.7, reviews:276,  price:59,  delivery:3,  category:'Video',       img:'https://picsum.photos/seed/tiktok1/400/260',  tags:['tiktok','reels','shortform']    },
];

// ── Build gig card ─────────────────────────────────────────────────
function buildGigCard(g) {
  const stars = '★'.repeat(Math.round(g.rating)) + '☆'.repeat(5 - Math.round(g.rating));
  const lc = {
    'Top Rated':'bg-amber-100 text-amber-700',
    'Pro':      'bg-emerald-100 text-emerald-700',
    'Level 2':  'bg-teal-100 text-teal-700',
    'Level 1':  'bg-slate-100 text-slate-600',
  }[g.level] || 'bg-slate-100 text-slate-600';

  return `
  <a href="gig-details.html?id=${g.id}" class="soft-card gig-card overflow-hidden flex flex-col group perspective-wrap">
    <div class="relative overflow-hidden">
      <img src="${g.img}" alt="${g.title}"
           class="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
           onerror="this.style.background='linear-gradient(135deg,#d1fae5,#a7f3d0)';this.removeAttribute('src')">
      <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <span class="absolute top-3 left-3 ${lc} text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">${g.level}</span>
      <button onclick="event.preventDefault();toggleFav(this)" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors shadow-sm">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.53L12 21.35z"/></svg>
      </button>
    </div>
    <div class="p-4 flex flex-col flex-1">
      <div class="flex items-center gap-2 mb-2">
        <span class="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">${g.avatar}</span>
        <span class="text-sm font-medium text-slate-700 truncate">${g.seller}</span>
      </div>
      <p class="text-sm font-semibold text-slate-800 leading-snug line-clamp-2 flex-1 mb-3">${g.title}</p>
      <div class="flex items-center gap-1 mb-3">
        <span class="stars text-sm">${stars}</span>
        <span class="text-xs font-bold text-amber-600">${g.rating}</span>
        <span class="text-xs text-slate-400">(${g.reviews.toLocaleString()})</span>
      </div>
      <div class="border-t border-emerald-50 pt-3 flex items-center justify-between">
        <span class="text-xs text-slate-400 flex items-center gap-1">
          <svg class="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          ${g.delivery}d delivery
        </span>
        <span class="text-sm font-bold text-emerald-700">From $${g.price}</span>
      </div>
    </div>
  </a>`;
}

function toggleFav(btn) {
  btn.classList.toggle('text-red-500');
  btn.classList.toggle('text-slate-300');
  showToast(btn.classList.contains('text-red-500') ? 'Added to favourites ❤️' : 'Removed from favourites', 'info');
}
