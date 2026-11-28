const phone = "918287160810";
const email = "rohitgihar9175@gmail.com";
const baseMessage = "Hello Rohit ji, I found Kalicharan Bamboohut Creations online. I would like to enquire about your bamboo houses / chicks / mud houses / modular kitchens. Please share details.";
const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent(baseMessage)}`;
const BASE_PATH = "/kalicharanbamboohutcreations/";
const imagePath = (path) => `${BASE_PATH}${path}`;

const services = [
  {
    slug: "bamboo-houses",
    short: "Bamboo Houses",
    title: "Bamboo Houses & Huts",
    description: "Cottages, huts and gazebos raised in natural bamboo — cool, breathable and full of character.",
    image: "assets/bamboo-houses/lake-huts.jpg",
    overview: [
      "A bamboo house is architecture that breathes. We design and build bamboo huts, cottages and open pavilions that stay naturally airy in the Indian summer and bring a warm, handcrafted presence to any landscape.",
      "From a single garden gazebo to a full farm-stay cottage, every structure is planned around your site, your use and your budget — then built by hand with carefully selected bamboo, thatch and natural finishes."
    ],
    perfect: ["Farmhouses", "Resorts & camps", "Cafés & restaurants", "Rooftops & lawns"],
    offers: ["Bamboo cottages & farm-stay huts", "Garden gazebos & machans", "Pergolas, sit-outs & terrace huts", "Café, dhaba & resort structures", "Thatch & bamboo roofing", "Bamboo wall panelling & ceilings"],
    images: ["assets/bamboo-houses/thatched-hut.jpg", "assets/bamboo-houses/bamboo-pavilion.jpg", "assets/bamboo-houses/bamboo-structure.jpg", "assets/bamboo-houses/bamboo-roof.jpg"]
  },
  {
    slug: "bamboo-chicks",
    short: "Bamboo Chicks",
    title: "Bamboo Chicks (Chik Parde)",
    description: "Hand-strung bamboo chicks that filter harsh sun, keep air moving and add quiet elegance.",
    image: "assets/chicks/chick-window.jpg",
    overview: [
      "The chick parda is one of India's oldest and smartest shading crafts. Our bamboo chicks soften glare and heat while letting the breeze through — perfect for balconies, verandahs, windows and outdoor dining.",
      "Each chick is made to your exact measurements, with a choice of stick thickness, finish and cloth borders, and can be fixed, rolled or tied up as you prefer."
    ],
    perfect: ["Homes & balconies", "Restaurants", "Offices & shops", "Farmhouses"],
    offers: ["Traditional bamboo chick parde", "Roll-up bamboo chick blinds", "Balcony & verandah chicks", "Window & door chicks", "Lawn, terrace & restaurant chicks", "Custom sizes, colours & cloth borders"],
    images: ["assets/chicks/chick-golden.jpg", "assets/chicks/chick-louver.jpg", "assets/chicks/chick-weave.jpg", "assets/chicks/chick-window.jpg"]
  },
  {
    slug: "mud-houses",
    short: "Mud Houses",
    title: "Mud Houses",
    description: "Earthen homes and cottages shaped from clay, lime and bamboo — rooted, cool and timeless.",
    image: "assets/mud-houses/mud-house-luxury.jpg",
    overview: [
      "Mud architecture carries centuries of Indian wisdom. Thick earthen walls hold the cool of the night through the heat of the day and give spaces a calm, grounded feeling no concrete can match.",
      "We build mud cottages, farm-stay rooms and feature walls using clay, lime and bamboo, finished by hand in warm natural tones."
    ],
    perfect: ["Farm stays", "Eco resorts", "Weekend homes", "Cafés & retreats"],
    offers: ["Mud cottages & farm-stay rooms", "Earthen & clay plaster walls", "Mud + bamboo composite structures", "Lime & clay natural finishes", "Earthen interiors, niches & seating", "Thatched & tiled mud-house roofs"],
    images: ["assets/mud-houses/mud-house-luxury.jpg", "assets/mud-houses/mud-house-interior.jpg", "assets/mud-houses/mud-house-1.jpg", "assets/bamboo-houses/bamboo-pavilion.jpg"]
  },
  {
    slug: "modular-kitchens",
    short: "Modular Kitchens",
    title: "Aluminium & Modular Designer Kitchens",
    description: "Sleek aluminium and designer modular kitchens, styled to your home and built for daily life.",
    image: "assets/kitchens/kitchen-slate.jpg",
    overview: [
      "Your kitchen should work as beautifully as it looks. We design and install aluminium and modular kitchens with clean lines, smart storage and finishes chosen to suit your home.",
      "Aluminium kitchens resist water and termites and are easy to maintain, while our designer modular range lets you pick colours, shutters, handles and accessories to create a space that feels truly yours."
    ],
    perfect: ["Apartments", "Independent homes", "Builder floors", "Renovations"],
    offers: ["Aluminium modular kitchens", "Designer modular kitchens", "L, U, parallel & island layouts", "Tall units, lofts & pantry storage", "Soft-close drawers & accessories", "Wardrobes & matching storage"],
    images: ["assets/kitchens/kitchen-slate.jpg", "assets/kitchens/kitchen-wood.jpg", "assets/kitchens/kitchen-dark.jpg", "assets/kitchens/kitchen-wood.jpg"]
  }
];

const galleryItems = [
  ["Thatched bamboo hut", "Bamboo Houses", "assets/bamboo-houses/thatched-hut.jpg"],
  ["Slate modular kitchen", "Modular Kitchens", "assets/kitchens/kitchen-slate.jpg"],
  ["Golden bamboo chick", "Bamboo Chicks", "assets/chicks/chick-golden.jpg"],
  ["Earthen cottage", "Mud Houses", "assets/mud-houses/mud-house-luxury.jpg"],
  ["Bamboo pavilion", "Bamboo Houses", "assets/bamboo-houses/bamboo-pavilion.jpg"],
  ["Louvered bamboo screen", "Bamboo Chicks", "assets/chicks/chick-louver.jpg"],
  ["Island modular kitchen", "Modular Kitchens", "assets/kitchens/kitchen-wood.jpg"],
  ["Mud house interior", "Mud Houses", "assets/mud-houses/mud-house-interior.jpg"],
  ["Bamboo structure detail", "Bamboo Houses", "assets/bamboo-houses/bamboo-structure.jpg"],
  ["Window chick parda", "Bamboo Chicks", "assets/chicks/chick-window.jpg"],
  ["Parallel kitchen", "Modular Kitchens", "assets/kitchens/kitchen-dark.jpg"],
  ["Traditional mud wall", "Mud Houses", "assets/mud-houses/mud-house-1.jpg"]
];

const faqs = [
  ["Which services do you offer?", "We design and build bamboo houses and gazebos, hand-strung bamboo chick parde, earthen mud houses, and aluminium and modular designer kitchens."],
  ["Where are you located?", "We are based in Shastri Nagar, Ghaziabad, Uttar Pradesh. Call or WhatsApp Rohit ji to discuss your project and site."],
  ["Can I get custom sizes and designs?", "Yes. Every project is planned around your space, measurements, preferred style and budget. Share photos or a rough plan and we can take it from there."],
  ["How do I get a quote?", "Send a WhatsApp enquiry with your name, location, approximate size and a few details about your idea. We will discuss the requirements and share the next steps."],
  ["How do I maintain bamboo chicks and huts?", "Keep bamboo dry when possible, clean it gently and check outdoor structures periodically. We can advise on suitable finishes and upkeep for your particular installation."]
];

const logo = `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M7 22 24 7l17 15M13 21v19m22-19v19M24 13v27M9 40h30M18 28h3m6 0h3m-12 7h3m6 0h3"/></svg></span><span class="brand-copy"><b>Kalicharan</b><small>BAMBOOHUT CREATIONS</small></span>`;
const icon = (name) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.1a2 2 0 0 1-.6 1.7L7.1 10.4a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.7-.6l3.1.5a2 2 0 0 1 2.2 2.5Z"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    wa: '<path d="M20.5 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.9A8.4 8.4 0 1 1 20.5 11.5Z"/><path d="M8.2 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4 0 .6.4.7 1 1.3 1.8 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.4-.7-.2-1.8-.6-3-1.7-1.2-1.1-2-2.4-2.2-3.2-.2-.7 0-1.4.3-1.8Z"/>'
  };
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
};

function header() {
  return `<header class="site-header"><nav class="nav-wrap" aria-label="Main navigation"><a class="brand" href="/">${logo}</a><div class="nav-actions"><a class="round-link" aria-label="Call us" href="tel:+${phone}">${icon("phone")}</a><a class="button button-gold nav-enquire" href="${whatsapp}">${icon("wa")} Enquire</a><button class="round-link menu-toggle" aria-label="Open menu" aria-expanded="false">${icon("menu")}</button></div></nav><div class="menu-panel" aria-hidden="true"><div class="menu-links"><a href="/#creations">Bamboo Houses</a><a href="/#creations">Bamboo Chicks</a><a href="/#creations">Mud Houses</a><a href="/#creations">Modular Kitchens</a><a href="/#contact">Start a project</a></div><div class="menu-contact"><a href="tel:+${phone}">${icon("phone")} +91 8287160810</a><a href="mailto:${email}">${icon("mail")} ${email}</a><span>${icon("pin")} Shastri Nagar, Ghaziabad, UP</span></div></div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="footer-cta"><h2>Let's build something<br><em>naturally beautiful.</em></h2><a class="button button-gold" href="${whatsapp}">${icon("wa")} Chat with Rohit Gihar</a></div><div class="footer-main"><div class="footer-about"><a class="brand" href="/">${logo}</a><p>Bamboo houses, bamboo chicks, mud houses and aluminium &amp; modular designer kitchens — 20+ years of craft from Shastri Nagar, Ghaziabad.</p></div><div class="footer-col"><b>Creations</b><a href="/services/bamboo-houses">Bamboo Houses</a><a href="/services/bamboo-chicks">Bamboo Chicks</a><a href="/services/mud-houses">Mud Houses</a><a href="/services/modular-kitchens">Modular Kitchens</a></div><div class="footer-col"><b>Contact</b><a href="tel:+${phone}">${icon("phone")} +91 8287160810</a><a href="mailto:${email}">${icon("mail")} ${email}</a><a href="https://www.google.com/maps/search/?api=1&query=Shastri+Nagar+Ghaziabad+Uttar+Pradesh">${icon("pin")} Shastri Nagar, Ghaziabad, UP</a></div><div class="map-frame"><iframe title="Map of Shastri Nagar, Ghaziabad" loading="lazy" src="https://maps.google.com/maps?q=Shastri%20Nagar%2C%20Ghaziabad%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe></div></div><div class="footer-bottom"><span>© 2026 Kalicharan Bamboohut Creations. All rights reserved.</span><span>Owner: Rohit Gihar · Shastri Nagar, Ghaziabad</span></div></footer><a class="floating-wa" href="${whatsapp}" aria-label="Chat on WhatsApp">${icon("wa")}</a>`;
}

function contactSection(selected = "Bamboo Houses") {
  return `<section class="contact-section section-pad" id="contact"><div class="contact-copy"><p class="eyebrow">Start a project</p><h2>Tell us what<br><em>you dream of.</em></h2><p>Pick a service, add a few details and send it straight to Rohit Gihar on WhatsApp. Prefer to talk? Call or email anytime.</p><div class="contact-details"><a href="tel:+${phone}">${icon("phone")}<span><small>Call</small>+91 8287160810</span></a><a href="mailto:${email}">${icon("mail")}<span><small>Email</small>${email}</span></a></div></div><form class="enquiry-form"><p class="form-label">I am interested in</p><div class="service-pills">${services.map(s => `<button type="button" class="service-pill ${s.short === selected ? "active" : ""}" data-service="${s.short}">${s.short}</button>`).join("")}</div><input name="name" placeholder="Your name" aria-label="Your name" required /><input name="location" placeholder="Project location" aria-label="Project location" /><input name="size" placeholder="Approx. size (e.g. 12x10 ft, 3 windows)" aria-label="Approximate size" /><textarea name="idea" placeholder="Tell us a little about your idea" aria-label="Tell us a little about your idea" rows="4"></textarea><button type="submit" class="button button-gold send-button">${icon("wa")} Send enquiry on WhatsApp</button></form></section>`;
}

function headerSection(label, title, italic, description) {
  return `<div class="section-heading"><div><p class="eyebrow">${label}</p><h2>${title}<br><em>${italic}</em></h2></div>${description ? `<p class="section-intro">${description}</p>` : ""}</div>`;
}

function serviceCard(service, index) {
  const bullets = service.offers.slice(0, 3);
  return `<article class="service-card"><a class="service-image" href="/services/${service.slug}"><img src="${imagePath(service.image)}" alt="${service.title}" loading="lazy"><span class="image-arrow">${icon("arrow")}</span></a><div class="service-card-body"><span class="number">${String(index + 1).padStart(2, "0")}</span><h3>${service.title}</h3><p>${service.description}</p><ul>${bullets.map(item => `<li>${item}</li>`).join("")}</ul><a class="text-link" href="/services/${service.slug}">Discover ${service.short} ${icon("arrow")}</a></div></article>`;
}

function galleryMarkup(filter = "All") {
  const visible = filter === "All" ? galleryItems : galleryItems.filter(item => item[1] === filter);
  return visible.map(([name, category, image]) => `<button class="gallery-card" type="button" data-image="${imagePath(image)}" data-name="${name}" aria-label="${name} ${category}"><img src="${imagePath(image)}" alt="${name}" loading="lazy"><span class="gallery-caption"><span><small>${category}</small><b>${name}</b></span>${icon("arrow")}</span></button>`).join("");
}

function homePage() {
  return `${header()}<main><section class="hero section-pad"><div class="hero-copy"><p class="eyebrow hero-label">${icon("pin")} Shastri Nagar · Ghaziabad · 20+ years</p><h1>Homes woven<br>from <em>bamboo,</em><br>earth &amp; craft.</h1><p class="hero-description">Kalicharan Bamboohut Creations designs and builds bamboo houses, bamboo chicks, mud houses and aluminium &amp; modular designer kitchens — crafted by hand, made for Indian living.</p><div class="hero-actions"><a class="button button-gold" href="${whatsapp}">${icon("wa")} Enquire on WhatsApp</a><a class="button button-outline" href="#creations">Explore our creations ${icon("arrow")}</a></div><div class="hero-note"><span class="hero-orbit">20+</span><span><b>Four crafts</b><small>Bamboo · Chick · Mud · Kitchen</small></span></div></div><div class="hero-visual"><div class="hero-image-wrap"><img src="${imagePath("assets/bamboo-houses/thatched-hut.jpg")}" alt="Handcrafted thatched bamboo hut by Kalicharan Bamboohut Creations"><div class="vertical-stamp">20+ YEARS OF CRAFT&nbsp; • &nbsp;GHAZIABAD</div><div class="hero-image-note">Crafted by hand<br><em>made to belong.</em></div></div><div class="hero-scribble">Natural materials.<br>Thoughtful living.</div></div></section><div class="ticker" aria-label="Our specialties">${[...Array(2)].map(() => `<div class="ticker-track">${["Bamboo Houses", "Bamboo Chicks", "Mud Houses", "Aluminium Kitchens", "Modular Designer Kitchens", "Gazebos & Huts", "Since 20+ Years"].map(t => `<span>${t}<i>✳</i></span>`).join("")}</div>`).join("")}</div>
  <section class="creations section-pad" id="creations">${headerSection("Our creations", "Four crafts.", "One trusted workshop.", "From breezy bamboo huts and hand-strung chicks to cool earthen homes and precise modular kitchens — every piece is planned with you and made for your space.")}<div class="service-grid">${services.map(serviceCard).join("")}</div></section>
  <section class="story-section section-pad"><div class="story-images"><img class="story-image-main" src="${imagePath("assets/bamboo-houses/bamboo-pavilion.jpg")}" alt="Bamboo pavilion craftsmanship" loading="lazy"><img class="story-image-small" src="${imagePath("assets/chicks/chick-golden.jpg")}" alt="Hand-strung bamboo chick texture" loading="lazy"><div class="story-years"><b>20+</b><span>years in<br>Ghaziabad</span></div></div><div class="story-copy"><p class="eyebrow">Our story</p><h2>Rooted in Shastri Nagar,<br><em>built with patience.</em></h2><p>For more than twenty years, Kalicharan Bamboohut Creations has been shaping natural, beautiful spaces from our home in Shastri Nagar, Ghaziabad. What began with bamboo huts and traditional chick parde has grown into a full workshop of natural and modern craft.</p><p>Today we build bamboo houses and gazebos, hand-strung bamboo chicks, earthen mud houses, and aluminium &amp; modular designer kitchens — each one planned personally with our owner, Rohit Gihar.</p><div class="story-stats"><div><b>20+</b><span>Years of craft</span></div><div><b>04</b><span>Core specialisations</span></div><div><b>01</b><span>Owner-led team</span></div></div><div class="owner-chip"><span>RG</span><div><b>Rohit Gihar</b><small>Owner &amp; contact person</small></div></div></div></section>
  <section class="gallery-section section-pad" id="gallery">${headerSection("Work gallery", "Crafted spaces,", "up close.", "")}<div class="filter-row">${["All", "Bamboo Houses", "Bamboo Chicks", "Mud Houses", "Modular Kitchens"].map((item, index) => `<button class="filter-button ${index === 0 ? "active" : ""}" data-filter="${item}">${item}</button>`).join("")}</div><div class="gallery-grid">${galleryMarkup()}</div></section>
  <section class="why-section section-pad"><div class="why-top">${headerSection("Why choose us", "Two decades of", "honest craft.", "")}<div class="why-grid">${[
    ["20+ years of craft", "Two decades of building and installing from our base in Shastri Nagar, Ghaziabad."],
    ["Owner-led work", "Rohit Gihar personally guides every project, from first call to final handover."],
    ["Made to measure", "Every hut, chick and kitchen is sized and designed for your exact space."],
    ["Natural materials", "Bamboo, clay, lime and thatch — sustainable choices that age beautifully."],
    ["Indoor to outdoor", "Garden huts, balcony chicks, earthen cottages and kitchens — one trusted team."],
    ["Clear, direct quotes", "Talk to us directly on call or WhatsApp and get honest, simple pricing."]
  ].map(([title, text], i) => `<article class="why-card"><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p></article>`).join("")}</div></div><div class="process"><div>${headerSection("How we work", "From first message to", "handover.", "")}</div><ol>${[["Enquire", "Send us your idea, photos or site details on WhatsApp or call."], ["Plan & design", "We discuss size, style, material and budget, and plan the build."], ["Craft", "Our team prepares and builds with care and attention to detail."], ["Install & handover", "Neat installation at your site, with guidance on simple upkeep."]].map(([title, text], i) => `<li><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol></div></section>${contactSection()}<section class="faq-section section-pad">${headerSection("Questions", "Good to", "know.", "")}<div class="faq-list">${faqs.map(([question, answer], i) => `<details class="faq-item" ${i === 0 ? "open" : ""}><summary>${question}<span>+</span></summary><p>${answer}</p></details>`).join("")}</div></section></main>${footer()}<div class="lightbox" aria-hidden="true"><button class="lightbox-close" aria-label="Close image">${icon("close")}</button><img alt=""><p></p></div>`;
}

function servicePage(service) {
  const index = services.indexOf(service);
  const nextServices = services.filter(item => item !== service);
  return `${header()}<main class="detail-page"><section class="detail-hero section-pad"><a class="back-link" href="/#creations">← &nbsp;All creations</a><div class="detail-hero-copy"><p class="eyebrow"><span>${String(index + 1).padStart(2, "0")}</span> <i></i> Kalicharan Bamboohut Creations</p><h1>${service.title}</h1><p>${service.description}</p></div><img src="${imagePath(service.image)}" alt="${service.title}"></section><section class="overview-section section-pad"><div class="overview-copy"><p class="eyebrow">The craft</p><h2 class="overview-title">Designed around<br><em>the way you live.</em></h2><div class="overview-prose">${service.overview.map(p => `<p>${p}</p>`).join("")}</div><div class="perfect-block"><h3>Perfect for</h3><div class="perfect-tags">${service.perfect.map((item, i) => `<span><small>${String(i + 1).padStart(2, "0")}</small>${item}</span>`).join("")}</div></div><a class="button button-gold" href="https://wa.me/${phone}?text=${encodeURIComponent(`Hello Rohit ji, I am interested in ${service.title}. Please share details.`)}">${icon("wa")} Enquire about ${service.short}</a></div><div class="offer-panel"><p class="eyebrow">What we offer</p><h2>Made for <em>your space.</em></h2><ul>${service.offers.map((item, i) => `<li><span class="offer-index">${String(i + 1).padStart(2, "0")}</span><span>${item}</span>${icon("check")}</li>`).join("")}</ul><p class="offer-note">Every detail is planned with you, then crafted to fit.</p></div></section><section class="detail-gallery section-pad">${headerSection("Gallery", `${service.short},`, "in detail.", "")}<div class="detail-gallery-grid">${service.images.map((image, i) => `<button class="gallery-card" type="button" data-image="${imagePath(image)}" data-name="${service.short} ${i + 1}"><img src="${imagePath(image)}" alt="${service.title} ${i + 1}" loading="lazy"></button>`).join("")}</div><div class="other-services">${nextServices.map(item => `<a href="/services/${item.slug}"><span>${item.short}</span>${icon("arrow")}</a>`).join("")}</div></section>${contactSection(service.short)}</main>${footer()}<div class="lightbox" aria-hidden="true"><button class="lightbox-close" aria-label="Close image">${icon("close")}</button><img alt=""><p></p></div>`;
}

const path = window.location.pathname.replace(/\/+$/, "");
const service = services.find(item => path.endsWith(`/services/${item.slug}`));
document.getElementById("app").innerHTML = service ? servicePage(service) : homePage();
if (service) {
  document.title = `${service.short === "Modular Kitchens" ? "Aluminium & Modular Kitchens" : service.title} in Ghaziabad | Kalicharan Bamboohut Creations`;
}

const menuButton = document.querySelector(".menu-toggle");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.innerHTML = icon(open ? "close" : "menu");
  document.querySelector(".menu-panel").classList.toggle("open", open);
  document.querySelector(".menu-panel").setAttribute("aria-hidden", String(!open));
});

document.querySelectorAll(".service-pill").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".service-pill").forEach(pill => pill.classList.remove("active"));
  button.classList.add("active");
}));

document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  document.querySelector(".gallery-grid").innerHTML = galleryMarkup(button.dataset.filter);
  attachLightbox();
}));

const lightbox = document.querySelector(".lightbox");
function attachLightbox() {
  document.querySelectorAll(".gallery-card").forEach(button => button.addEventListener("click", () => {
    lightbox.querySelector("img").src = button.dataset.image;
    lightbox.querySelector("img").alt = button.dataset.name;
    lightbox.querySelector("p").textContent = button.dataset.name;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }));
}
attachLightbox();
lightbox?.querySelector(".lightbox-close")?.addEventListener("click", () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
});
lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    lightbox?.classList.remove("open");
    lightbox?.setAttribute("aria-hidden", "true");
    if (menuButton?.getAttribute("aria-expanded") === "true") menuButton.click();
  }
});

document.querySelector(".enquiry-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const selected = document.querySelector(".service-pill.active")?.dataset.service || "Bamboo Houses";
  const parts = [
    `Hello Rohit ji, I am interested in ${selected}.`,
    form.get("name") && `My name is ${form.get("name")}.`,
    form.get("location") && `Project location: ${form.get("location")}.`,
    form.get("size") && `Approximate size: ${form.get("size")}.`,
    form.get("idea") && `A little about my idea: ${form.get("idea")}`
  ].filter(Boolean);
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(parts.join(" "))}`, "_blank", "noopener,noreferrer");
});
