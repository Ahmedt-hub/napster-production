/* ==========================================================================
   NAPSTER PRODUCTION — PORTFOLIO DATA & INTERACTIVITY
   Easy Edit Config: Update phone, email, or portfolio items below anytime!
   ========================================================================== */

const SITE_CONFIG = {
  whatsappNumber: "213000000000", // استبدله برقمك الحقيقي بصيغة 213XXXXXXXXX
  whatsappDisplay: "+213 XX XX XX XX",
  email: "contact@napsterproduction.com",
  instagramProduction: "https://www.instagram.com/napster.ds/",
  instagramAgency: "https://www.instagram.com/napster.ds/"
};

const PORTFOLIO_ITEMS = [
  {
    id: "01",
    category: "commercial",
    featuredInHero: true,
    ratio: "9:16",
    image: "work-commercial-bts.jpg",
    catAr: "الإنتاج الإعلاني",
    catEn: "Commercial Production",
    titleAr: "إعلان فيديو سينمائي — استوديو 4K",
    titleEn: "4K Studio Commercial Production",
    descAr: "تصوير إعلاني متكامل بكاميرا سينمائية على المثبت البصري وإضاءة استوديو درامية، مع سيناريو بيعي و Hooks مصممة لإيقاف التمرير في أول 3 ثواني.",
    descEn: "Full cinema-rig commercial shoot with dramatic studio rim lighting, scroll-stopping hooks, and high-retention sound design."
  },
  {
    id: "02",
    category: "product",
    featuredInHero: true,
    ratio: "9:16",
    image: "work-perfume.jpg",
    catAr: "المجوهرات والعطور والمنتجات",
    catEn: "Product Photography",
    titleAr: "تصوير العطور الفاخرة — Obsidian",
    titleEn: "Luxury Perfume Campaign Shoot",
    descAr: "تصوير استوديو فاخر للعطور بإضاءة حواف حمراء وذهبية تبرز انعكاسات الزجاج وفخامة العلامة التجارية لرفع القيمة التسويقية في الإعلانات.",
    descEn: "Dark-studio macro fragrance photography with crimson & golden rim highlights engineered to elevate perceived brand value."
  },
  {
    id: "03",
    category: "product",
    featuredInHero: true,
    ratio: "9:16",
    image: "work-jewelry.jpg",
    catAr: "المجوهرات والعطور والمنتجات",
    catEn: "Product Photography",
    titleAr: "ماكرو الساعات والمجوهرات الفاخرة",
    titleEn: "Macro Watch & Jewelry Photography",
    descAr: "لقطات ماكرو فائقة الدقة تبرز تفاصيل المعادن والساعات والمجوهرات بدون انعكاسات مزعجة، مثالية لمتاجر الساعات والذهب والإكسسوارات.",
    descEn: "Razor-sharp macro studio photography capturing brushed metal textures, sapphire reflections, and fine jewelry craftsmanship."
  },
  {
    id: "04",
    category: "photography",
    featuredInHero: true,
    ratio: "9:16",
    image: "work-photography.jpg",
    catAr: "التصوير الفوتوغرافي",
    catEn: "Brand Photography",
    titleAr: "جلسة تصوير لايف ستايل ومشاريع",
    titleEn: "Specialty Café & Brand Lifestyle",
    descAr: "تصوير فوتوغرافي فني للمقاهي، المطاعم، والمحلات التجارية ينقل أجواء المكان ويجذب الزبائن المحليين عبر السوشيال ميديا.",
    descEn: "Chiaroscuro editorial lifestyle photography capturing atmosphere, craft, and brand story for cafés, shops, and venues."
  },
  {
    id: "05",
    category: "creative",
    featuredInHero: true,
    ratio: "4:5",
    image: "post-launch.png",
    catAr: "محتوى السوشيال ميديا",
    catEn: "Creative Content",
    titleAr: "تصميم حملة إطلاق إعلانية 4:5",
    titleEn: "Brand Launch Social Campaign",
    descAr: "تصميم إعلاني عالي التباين بمقاس 1080×1350 مبني على إبراز الرسالة البيعية وهوية البراند بوضوح فوري على شاشة الهاتف.",
    descEn: "High-contrast 4:5 social ad creative engineered for instant mobile readability and strong brand recall."
  },
  {
    id: "06",
    category: "creative",
    featuredInHero: false,
    ratio: "4:5",
    image: "post-services.png",
    catAr: "محتوى السوشيال ميديا",
    catEn: "Creative Content",
    titleAr: "تصميم عرض الخدمات والباقات",
    titleEn: "Services & Packages Grid Post",
    descAr: "تنظيم بصري احترافي لخدمات المشروع وباقاته بأسلوب بطاقات واضحة تزيد من معدل الحفظ والرسائل المباشرة.",
    descEn: "Structured 4-card service showcase post built to maximize saves and direct message inquiries."
  },
  {
    id: "07",
    category: "creative",
    featuredInHero: false,
    ratio: "4:5",
    image: "post-formula.png",
    catAr: "محتوى السوشيال ميديا",
    catEn: "Creative Content",
    titleAr: "محتوى مقارنة تسويقي تفاعلي",
    titleEn: "High-Engagement Comparison Post",
    descAr: "محتوى تسويقي يقارن بين الإعلان التقليدي والإعلان المبني على معادلة البيع لتحفيز التعليقات وبناء الثقة مع التجار.",
    descEn: "Before-vs-after educational ad creative designed to spark comments and qualify business leads."
  },
  {
    id: "08",
    category: "commercial",
    featuredInHero: false,
    ratio: "9:16",
    image: "studio-bg.jpg",
    catAr: "الإنتاج الإعلاني",
    catEn: "Commercial Production",
    titleAr: "تجهيز إضاءة الاستوديو السينمائي",
    titleEn: "Cinema Fresnel Lighting Setup",
    descAr: "بيئة تصوير مظلمة بإضاءة Fresnel موجهة تمنح منتجاتك وإعلاناتك طابعاً سينمائياً متفرداً عن المنافسين.",
    descEn: "Signature dark-stage dual-Fresnel crimson rim lighting setup for unmistakable commercial visual identity."
  }
];

let currentLang = "ar";
let activeHeroIdx = 2; // Exact symmetrical middle card (2 left, 1 center, 2 right)
let activeFilter = "all";

function buildWhatsAppUrl(text) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/* --------------------------------------------------------------------------
   1. HERO 3D COVERFLOW RENDERER
   -------------------------------------------------------------------------- */
const heroItems = PORTFOLIO_ITEMS.filter((item) => item.featuredInHero).slice(0, 5);

function renderCoverflow() {
  const strip = document.getElementById("coverflowStrip");
  if (!strip) return;
  strip.innerHTML = "";

  heroItems.forEach((item, idx) => {
    const offset = idx - activeHeroIdx;
    const abs = Math.abs(offset);
    const card = document.createElement("article");
    card.className = `fc${idx === activeHeroIdx ? " on" : ""}`;
    card.style.setProperty("--offset", offset);
    card.style.setProperty("--abs", abs);

    const badgeText = currentLang === "ar" ? "✦ من أقوى أعمالنا" : "✦ Featured Work";
    const title = currentLang === "ar" ? item.titleAr : item.titleEn;

    card.innerHTML = `
      <span class="fc-badge">${badgeText}</span>
      <img src="${item.image}" alt="${title}" loading="eager" />
      <span class="fc-play" aria-hidden="true">▶</span>
      <div class="fc-cap">${title}</div>
    `;

    card.addEventListener("click", () => {
      if (idx === activeHeroIdx) {
        openLightbox(item);
      } else {
        activeHeroIdx = idx;
        renderCoverflow();
      }
    });

    strip.appendChild(card);
  });
}

/* --------------------------------------------------------------------------
   2. WORKS HORIZONTAL RAIL & FILTERING
   -------------------------------------------------------------------------- */
function renderWorksRail() {
  const rail = document.getElementById("worksRail");
  if (!rail) return;
  rail.innerHTML = "";

  PORTFOLIO_ITEMS.forEach((item) => {
    if (activeFilter !== "all" && item.category !== activeFilter) return;

    const title = currentLang === "ar" ? item.titleAr : item.titleEn;
    const cat = currentLang === "ar" ? item.catAr : item.catEn;
    const desc = currentLang === "ar" ? item.descAr : item.descEn;

    const card = document.createElement("article");
    card.className = "w-card cn";
    card.tabIndex = 0;
    card.innerHTML = `
      <i></i><i></i><i></i><i></i>
      <div class="w-th">
        <svg class="w-star" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z" />
        </svg>
        <span class="w-cat-pill">${cat}</span>
        <img src="${item.image}" alt="${title}" loading="lazy" />
        <span class="w-pl" aria-hidden="true">▶</span>
      </div>
      <div class="w-meta">
        <span class="w-idx">2026 / ${item.id}</span>
        <h3>${title}</h3>
        <p>${desc.slice(0, 76)}...</p>
      </div>
    `;

    card.addEventListener("click", () => openLightbox(item));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(item);
      }
    });
    rail.appendChild(card);
  });
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.filter === filter));
  });
  document.querySelectorAll(".pillar-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filterJump === filter);
  });
  renderWorksRail();
}

/* --------------------------------------------------------------------------
   3. LIGHTBOX MODAL
   -------------------------------------------------------------------------- */
function openLightbox(item) {
  const lb = document.getElementById("lightbox");
  const mediaWrap = document.getElementById("lbMediaWrap");
  const img = document.getElementById("lbImg");
  const cat = document.getElementById("lbCat");
  const title = document.getElementById("lbTitle");
  const desc = document.getElementById("lbDesc");
  const wa = document.getElementById("lbWaCta");

  const t = currentLang === "ar" ? item.titleAr : item.titleEn;
  img.src = item.image;
  img.alt = t;
  mediaWrap.classList.toggle("ratio-4-5", item.ratio === "4:5");
  cat.textContent = `2026 / ${item.id} • ${currentLang === "ar" ? item.catAr : item.catEn}`;
  title.textContent = t;
  desc.textContent = currentLang === "ar" ? item.descAr : item.descEn;

  const msg = currentLang === "ar"
    ? `سلام Napster Production، أعجبني عمل "${item.titleAr}" في البورتفوليو وحاب تفاصيل لعمل مشابه لمشروعي.`
    : `Hi Napster Production, I liked "${item.titleEn}" in your portfolio and would like details for a similar project.`;
  wa.href = buildWhatsAppUrl(msg);

  lb.classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

/* --------------------------------------------------------------------------
   4. BILINGUAL SWITCHER (AR RTL <-> EN LTR)
   -------------------------------------------------------------------------- */
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "ع";

  document.querySelectorAll("[data-ar]").forEach((el) => {
    const val = lang === "ar" ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    if (!val) return;
    if (el.getAttribute("data-html") === "true") {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  renderCoverflow();
  renderWorksRail();
  wireContactLinks();
}

/* --------------------------------------------------------------------------
   5. CONTACT & WHATSAPP WIRING + SCROLL OBSERVERS
   -------------------------------------------------------------------------- */
function wireContactLinks() {
  const defaultMsg = currentLang === "ar"
    ? "سلام Napster Production، تصفحت البورتفوليو وحاب نحجز جلسة تصوير / تفاصيل الباقات."
    : "Hi Napster Production, I viewed your portfolio and would like to book a shoot / get package details.";

  const mainWa = document.getElementById("mainWaBtn");
  const wideWa = document.getElementById("wideWaCard");
  const phoneDisp = document.getElementById("waPhoneDisplay");
  const emailBtn = document.getElementById("emailBtn");
  const emailTxt = document.getElementById("emailText");
  const igProd = document.getElementById("igProdLink");

  if (mainWa) mainWa.href = buildWhatsAppUrl(defaultMsg);
  if (wideWa) wideWa.href = buildWhatsAppUrl(defaultMsg);
  if (phoneDisp) {
    phoneDisp.textContent = currentLang === "ar"
      ? `${SITE_CONFIG.whatsappDisplay} — أرسل منتجك عبر التوصيل ونصوّره في الاستوديو`
      : `${SITE_CONFIG.whatsappDisplay} — Nationwide shipping & studio shoots`;
  }
  if (emailBtn) emailBtn.href = `mailto:${SITE_CONFIG.email}`;
  if (emailTxt) emailTxt.textContent = SITE_CONFIG.email;
  if (igProd) igProd.href = SITE_CONFIG.instagramProduction;

  document.querySelectorAll(".wa-pack").forEach((btn) => {
    const pack = btn.getAttribute("data-pack");
    const msg = currentLang === "ar"
      ? `سلام Napster Production، حاب نطلب تفاصيل وأسعار باقة (${pack}) لمشروعي.`
      : `Hi Napster Production, I'd like details and pricing for (${pack}).`;
    btn.href = buildWhatsAppUrl(msg);
    btn.target = "_blank";
    btn.rel = "noopener";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCoverflow();
  renderWorksRail();
  wireContactLinks();

  // Coverflow arrows
  document.getElementById("cfPrev")?.addEventListener("click", () => {
    activeHeroIdx = (activeHeroIdx - 1 + heroItems.length) % heroItems.length;
    renderCoverflow();
  });
  document.getElementById("cfNext")?.addEventListener("click", () => {
    activeHeroIdx = (activeHeroIdx + 1) % heroItems.length;
    renderCoverflow();
  });

  // Filter tabs & 4-pillar quick jump chips
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });
  document.querySelectorAll(".pillar-chip").forEach((chip) => {
    chip.addEventListener("click", () => setFilter(chip.dataset.filterJump));
  });

  // Horizontal rail scroll buttons
  const rail = document.getElementById("worksRail");
  document.getElementById("railPrev")?.addEventListener("click", () => {
    rail?.scrollBy({ left: -300, behavior: "smooth" });
  });
  document.getElementById("railNext")?.addEventListener("click", () => {
    rail?.scrollBy({ left: 300, behavior: "smooth" });
  });

  // Lightbox events
  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Language toggle
  document.getElementById("langToggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });

  // Section reveal & active dot tracking (mobile-safe low threshold)
  document.documentElement.classList.add("js-anim");
  const sections = document.querySelectorAll("section.sec");
  const dotLinks = document.querySelectorAll(".dots a");
  const navLinks = document.querySelectorAll(".nav-links a");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
        }
      });
    },
    { threshold: 0.06 }
  );

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          dotLinks.forEach((d) => d.classList.toggle("active", d.getAttribute("href") === id));
          navLinks.forEach((n) => n.classList.toggle("active", n.getAttribute("href") === id));
        }
      });
    },
    { rootMargin: "-38% 0px -48% 0px", threshold: 0 }
  );

  sections.forEach((sec) => {
    revealObserver.observe(sec);
    navObserver.observe(sec);
  });
});
