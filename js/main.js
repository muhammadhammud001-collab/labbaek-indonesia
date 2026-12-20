/* ==========================================================================
   LABBAEK INDONESIA — AVENORA 1:1 RENDERER, BILINGUAL ENGINE & GSAP MOTION
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "labbaek_lang";
  let currentLang = (localStorage.getItem(STORAGE_KEY) === "ar") ? "ar" : "id";
  let galleryTimer = null;

  function getT() {
    return window.LABBAEK_I18N[currentLang] || window.LABBAEK_I18N.id;
  }

  function applyDirection() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  }

  /* =========================================
     SHARED AVENORA COMPONENT BUILDERS
     ========================================= */

  function splitBtnChars(label) {
    if (currentLang === "ar") return label;
    return Array.from(label)
      .map((ch, idx) => `<span class="btn-ch" style="--ci:${idx}">${ch === " " ? "&nbsp;" : ch}</span>`)
      .join("");
  }

  function renderPrimaryButton(label, href, extraClass = "", targetAttr = "") {
    const arrowSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 21 21" fill="none" class="button-arrow" aria-hidden="true">
        <path d="M3.5 9.625V11.375H14V13.125H15.75V11.375H17.5V9.625H15.75V7.875H14V9.625H3.5ZM12.25 6.125H14V7.875H12.25V6.125ZM12.25 6.125H10.5V4.375H12.25V6.125ZM12.25 14.875H14V13.125H12.25V14.875ZM12.25 14.875H10.5V16.625H12.25V14.875Z" fill="currentColor"></path>
      </svg>`;
    const chars = splitBtnChars(label);
    return `
      <a href="${href}" class="primary-button ${extraClass}" ${targetAttr}>
        <div class="button-item-main">
          <div class="button-text-pill">
            <span class="primay-button-text _01">${chars}</span>
            <span class="primay-button-text _02" aria-hidden="true">${chars}</span>
          </div>
          <div class="button-arrow-pill">
            <div class="arrow-wrapper">${arrowSvg}${arrowSvg}</div>
          </div>
        </div>
      </a>`;
  }

  function renderNavbar(activeId) {
    const t = getT();
    const links = [
      { id: "home", label: t.nav.home, href: window.pageHref("") },
      { id: "destination", label: t.nav.destination, href: window.pageHref("destination/") },
      { id: "package", label: t.nav.package, href: window.pageHref("package/") },
      { id: "about", label: t.nav.about, href: window.pageHref("about/") },
      { id: "contact", label: t.nav.contact, href: window.pageHref("contact/") }
    ];

    const pills = links
      .map(l => `<a href="${l.href}" class="navlink ${activeId === l.id ? "w--current" : ""}">${l.label}</a>`)
      .join("");

    return `
      <div class="nav-mobile-backdrop" id="nav-mobile-backdrop"></div>
      <header class="navbar" id="top-navbar">
        <div class="container">
          <div class="nav-wrapper">
            <a href="${window.pageHref("")}" class="nav-brand">${t.brandNav}</a>

            <nav class="navigation" id="mobile-nav-drawer" aria-label="Main Navigation">
              <div class="nav-link-wrap">${pills}</div>
            </nav>

            <div class="nav-actions-right">
              <div class="lang-switcher" role="group" aria-label="Language Switcher">
                <button type="button" class="lang-btn ${currentLang === "id" ? "active" : ""}" data-set-lang="id">ID</button>
                <button type="button" class="lang-btn ${currentLang === "ar" ? "active" : ""}" data-set-lang="ar">العربية</button>
              </div>
              <div class="nav-cta-desktop">
                ${renderPrimaryButton(t.nav.cta, window.pageHref("destination/"))}
              </div>
              <button type="button" class="menu-button" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
                <svg class="hamburger-svg" viewBox="0 0 24 24" fill="none">
                  <line x1="4" y1="6" x2="20" y2="6" class="hamburger-line line-1"></line>
                  <line x1="4" y1="12" x2="20" y2="12" class="hamburger-line line-2"></line>
                  <line x1="4" y1="18" x2="20" y2="18" class="hamburger-line line-3"></line>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>`;
  }

  function renderCtaSection() {
    const t = getT();
    const c = window.LABBAEK_COMPANY;
    return `
      <section class="section cta" style="background-image:url('${window.asset("assets/images/cta-sunset.jpg")}')">
        <div class="container">
          <div class="cta-content anim-fade">
            <h2 class="section-heading split-heading">${t.cta.heading}</h2>
            <p class="section-subtitle">${t.cta.sub}</p>
            ${renderPrimaryButton(t.cta.btn, c.whatsappUrl, "", 'target="_blank" rel="noopener"')}
          </div>
        </div>
      </section>`;
  }

  function renderFooter(activeId) {
    const t = getT();
    const c = window.LABBAEK_COMPANY;
    const links = [
      { id: "home", label: t.nav.home, href: window.pageHref("") },
      { id: "about", label: t.nav.about, href: window.pageHref("about/") },
      { id: "destination", label: t.nav.destination, href: window.pageHref("destination/") },
      { id: "package", label: t.nav.package, href: window.pageHref("package/") },
      { id: "contact", label: t.nav.contact, href: window.pageHref("contact/") }
    ];
    const pills = links
      .map(l => `<a href="${l.href}" class="footer-link ${activeId === l.id ? "w--current" : ""}">${l.label}</a>`)
      .join("");

    return `
      <footer class="section footer">
        <div class="container">
          <div class="footer-main">
            <nav class="footer-navigation" aria-label="Footer Navigation">${pills}</nav>

            <a href="mailto:${c.email}" class="email-address anim-fade">${c.email}</a>

            <div class="footer-social-block">
              <a href="${c.instagram}" target="_blank" rel="noopener" class="social-icon-link">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg>
                <span>Instagram</span>
              </a>
              <a href="${c.tiktok}" target="_blank" rel="noopener" class="social-icon-link">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                <span>TikTok</span>
              </a>
              <a href="${c.whatsappUrl}" target="_blank" rel="noopener" class="social-icon-link">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                <span>${t.footer.waSocial}</span>
              </a>
            </div>

            <div class="footer-contact-wrapper">
              <span class="newsletter-label">${t.footer.newsletterLabel}</span>
              <form class="footer-form" id="footer-newsletter-form">
                <input type="email" class="footer-email-input" placeholder="${t.footer.newsletterPh}" required aria-label="Email">
                <button type="submit" class="submit-button footer">${t.footer.newsletterBtn}</button>
              </form>
              <div id="newsletter-feedback" style="display:none;font-size:0.88rem;color:#b0dffb;">${t.footer.newsletterDone}</div>
            </div>
          </div>

          <div class="copyright-wrapper">
            <div>${t.footer.copyright}</div>
            <div class="footer-legal-links">
              <a href="${c.mapsQueryUrl}" target="_blank" rel="noopener">${t.footer.locLink}</a>
              <a href="${c.catalogUrl}" target="_blank" rel="noopener">${t.footer.catLink}</a>
              <a href="${window.pageHref("about/")}">${t.footer.b2bLink}</a>
              <a href="${window.pageHref("contact/")}" style="direction:ltr;">${c.whatsappDisplay}</a>
            </div>
          </div>
        </div>
      </footer>`;
  }

  function renderDestinationCard(dest) {
    const href = window.pageHref(`destination/santorini-private-escape/?slug=${dest.slug}`);
    return `
      <a href="${href}" class="destination-card" data-category="${dest.category}">
        <div class="destination-img-wrap">
          <img src="${window.asset(dest.image)}" alt="${dest.title}">
        </div>
        <div class="destination-card-body">
          <div class="destination-meta">
            <div class="rating-row">
              <svg class="star-svg" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <span>${dest.rating}</span>
            </div>
            <h3 class="destination-card-title">${dest.title}</h3>
            <div class="destination-location">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>${dest.location}</span>
            </div>
          </div>
          <div class="dest-arrow-circle" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </div>
        </div>
      </a>`;
  }

  function renderPackageCard(pkg) {
    const href = window.pageHref(`package/7-day-bali-wellness-journey/?slug=${pkg.slug}`);
    return `
      <a href="${href}" class="package-card">
        <div class="package-thumb-wrap">
          <img src="${window.asset(pkg.image)}" alt="${pkg.title}">
        </div>
        <div class="package-card-content">
          <div>
            <div class="package-card-top">
              <h3 class="package-card-title">${pkg.title}</h3>
              <div class="package-arrow-dark" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </div>
            </div>
            <p class="package-card-desc" style="margin-top:0.65rem;">${pkg.summary}</p>
          </div>
          <div class="package-card-footer">
            <span class="package-price-text">${pkg.price}</span>
            <span class="package-rating-text">
              <svg class="star-svg" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              ${pkg.rating}
            </span>
          </div>
        </div>
      </a>`;
  }

  function renderRollingStats() {
    const stats = getT().home.stats;
    const icons = [
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M9 16l2 2 4-4"></path></svg>`
    ];
    return `
      <div class="story-bottom-grid anim-fade">
        ${stats.map((s, idx) => `
          <div class="stat-card ${idx === 1 ? "bg-blue" : ""}">
            <div class="stat-icon-circle">${icons[idx]}</div>
            <div class="stat-number-wrap">
              <div class="rolling-counter" data-target="${s.target}" data-suffix="${s.suffix}">${s.target}${s.suffix}</div>
              <div class="stat-label">${s.label}</div>
            </div>
          </div>
        `).join("")}
      </div>`;
  }

  function renderFaqSection(limit = 6) {
    const t = getT();
    const items = t.faqs.slice(0, limit);
    return `
      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${t.faqBadge}</span></div></div>
            <h2 class="section-heading split-heading">${t.faqHeading}</h2>
          </div>
          <div class="faq-wrap anim-fade">
            ${items.map((item) => `
              <div class="faq-card" role="button" tabindex="0" aria-expanded="false">
                <div class="faq-question-row">
                  <h3 class="faq-question">${item.q}</h3>
                  <div class="faq-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                  </div>
                </div>
                <div class="faq-answer-wrap"><div class="faq-answer">${item.a}</div></div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>`;
  }

  /* =========================================
     ALL 7 PAGE TEMPLATES (LIVE BILINGUAL)
     ========================================= */

  function renderHomePage() {
    const t = getT();
    const h = t.home;
    document.title = h.title;
    const top5 = t.destinations.slice(0, 5);
    const doubledChoose = [...h.chooseItems, ...h.chooseItems];

    return `
      <section class="home-hero-area" style="background-image:url('${window.asset("assets/images/hero-puncak.jpg")}')">
        <div class="hero-color-shape" aria-hidden="true"></div>
        <div id="navbar-slot">${renderNavbar("home")}</div>

        <div class="hero-title-wrapper">
          <h1 class="hero-title" id="hero-wordmark">${t.heroWordmark}</h1>
        </div>

        <div class="container">
          <div class="hero-wrapper">
            <div class="hero-left">
              <h2 class="hero-heading" id="hero-sub-heading">${h.heroHeading}</h2>
              <div class="hero-button-wrap" id="hero-btn-wrap">
                ${renderPrimaryButton(h.heroBtn, window.pageHref("destination/"))}
              </div>
            </div>

            <div class="hero-right" id="hero-right-card">
              <div class="hero-card-header">
                <div class="hero-card-title-row">
                  <span class="blue-dot" aria-hidden="true"></span>
                  <span class="hero-card-title">${h.heroCardTitle}</span>
                </div>
                <p class="hero-card-sub">${h.heroCardSub}</p>
              </div>
              <div class="hero-media-box" id="hero-media-box">
                <img src="${window.asset("assets/images/family-highland.jpg")}" alt="${h.heroCardTitle}" class="hero-media-img">
                <button type="button" class="hero-media-toggle" id="hero-media-toggle" aria-label="Pause preview">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section pt-large">
        <div class="container">
          <div class="story-top-grid">
            <div class="story-left-col anim-fade">
              <img src="${window.asset("assets/images/bali-villa.jpg")}" alt="Bali Private Villa" class="story-side-img">
            </div>
            <div class="story-center anim-fade">
              <p class="about-lead-text split-heading">${h.aboutLead}</p>
              ${renderPrimaryButton(h.aboutBtn, window.pageHref("about/"), "with-border")}
            </div>
            <div class="story-right-col anim-fade">
              <img src="${window.asset("assets/images/vip-chauffeur.jpg")}" alt="VIP Arabic Chauffeur" class="story-side-img">
            </div>
          </div>
          ${renderRollingStats()}
        </div>
      </section>

      <section class="section destination">
        <div class="container">
          <div class="sticky-wrap" id="dest-sticky-wrap">
            <div class="destination-main">
              <div class="destination-left-sticky">
                <h2 class="section-heading split-heading">${h.destHeading}</h2>
                <p class="section-subtitle">${h.destSub}</p>
                ${renderPrimaryButton(h.destBtn, window.pageHref("destination/"), "with-border")}
              </div>

              <div>
                <div class="destination-viewport">
                  <div class="destination-card-list mobile-carousel-track" id="home-dest-track">
                    ${top5.map(renderDestinationCard).join("")}
                  </div>
                </div>
                <div class="mobile-slider-controls">
                  <button type="button" class="slider-circle-btn" data-carousel-prev="home-dest-track" aria-label="Previous">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                  </button>
                  <button type="button" class="slider-circle-btn" data-carousel-next="home-dest-track" aria-label="Next">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>

              <div class="destination-right-sticky" id="home-dest-index">
                ${top5.map((d, i) => `
                  <div class="dest-index-item ${i === 0 ? "active" : ""}" data-dest-idx="${i}">
                    <div class="dest-index-top">
                      <span class="dest-index-num">0${i + 1}</span>
                      <span>${d.title}</span>
                    </div>
                    <div class="blue-line-track"><div class="blue-line"></div></div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section black">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge dark"><span class="badge-text">${h.pkgBadge}</span></div></div>
            <h2 class="section-heading split-heading">${h.pkgHeading}</h2>
            <p class="section-subtitle">${h.pkgSub}</p>
          </div>

          <div class="package-grid-2x2 mobile-carousel-track anim-fade" id="home-packages-grid">
            ${t.packages.slice(0, 4).map(renderPackageCard).join("")}
          </div>

          <div class="mobile-slider-controls">
            <button type="button" class="slider-circle-btn" data-carousel-prev="home-packages-grid" aria-label="Previous">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </button>
            <button type="button" class="slider-circle-btn" data-carousel-next="home-packages-grid" aria-label="Next">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </button>
          </div>

          <div style="display:flex;justify-content:center;margin-top:3.25rem;">
            ${renderPrimaryButton(h.pkgBtn, window.pageHref("package/"))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${h.serviceBadge}</span></div></div>
            <h2 class="section-heading split-heading">${h.serviceHeading}</h2>
          </div>

          <div class="service-list anim-fade">
            ${h.services.map((s) => `
              <div class="service-card-main">
                <div class="service-left">
                  <span class="service-number-text">${s.num}</span>
                  <div>
                    <h3 class="service-title-text">${s.title}</h3>
                    <div class="service-expand-body"><div class="service-expand-inner">${s.desc}</div></div>
                  </div>
                </div>
                <div class="service-right">
                  <div class="service-image-wrapper">
                    <img src="${window.asset(s.img)}" alt="${s.title}" class="service-image">
                  </div>
                  <div class="service-icon-wrapper" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-split">
            <div class="section-header-split-left">
              <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${h.expBadge}</span></div></div>
              <h2 class="section-heading split-heading">${h.expHeading}</h2>
            </div>
            <p class="section-subtitle">${h.expSub}</p>
          </div>

          <div class="service-bottom-grid anim-fade">
            ${h.experiences.map(e => `
              <div class="service-grid-card">
                <div class="service-grid-top">
                  <span class="card-num-pill">${e.num}</span>
                  <img src="${window.asset(e.img)}" alt="${e.title}" class="service-grid-thumb">
                </div>
                <div class="service-grid-bottom">
                  <h3 class="service-grid-title">${e.title}</h3>
                  <p class="service-grid-desc">${e.desc}</p>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section blue">
        <div class="container">
          <div class="choose-grid">
            <div class="choose-title-wrapper">
              <div class="badge-wrap" style="margin-bottom:0;"><div class="section-badge"><span class="badge-text">${h.chooseBadge}</span></div></div>
              <h2 class="section-heading split-heading">${h.chooseHeading}</h2>
              <p class="section-subtitle" style="color:rgba(3,5,5,0.74);">${h.chooseSub}</p>
              ${renderPrimaryButton(h.chooseBtn, window.pageHref("package/"))}
            </div>

            <div class="choose-right">
              <div class="choose-overlay-top" aria-hidden="true"></div>
              <div class="choose-marquee-vertical" id="choose-marquee-track">
                ${doubledChoose.map(c => `
                  <div class="choose-card">
                    <div class="choose-card-top">
                      <div class="choose-icon-blue">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      </div>
                      <div class="choose-arrow-soft">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17L17 7M7 7h10v10"/></svg>
                      </div>
                    </div>
                    <div>
                      <h3 class="choose-card-title">${c.title}</h3>
                      <p class="choose-card-desc">${c.desc}</p>
                    </div>
                  </div>
                `).join("")}
              </div>
              <div class="choose-overlay-bottom" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center" style="margin-bottom:2rem;">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${h.galleryBadge}</span></div></div>
            <h2 class="section-heading split-heading">${h.galleryHeading}</h2>
          </div>
        </div>

        <div class="gallery-arc-stage" id="gallery-arc-stage">
          ${h.gallerySlides.map((g, idx) => `
            <div class="gallery-arc-card" data-arc-idx="${idx}">
              <img src="${window.asset(g.img)}" alt="${g.badge}">
              <div class="gallery-badge">
                <span class="blue-dot" aria-hidden="true"></span>
                <span>${g.badge}</span>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="gallery-arc-controls">
          <button type="button" class="slider-circle-btn" id="gallery-prev" aria-label="Previous gallery">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <button type="button" class="slider-circle-btn" id="gallery-next" aria-label="Next gallery">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div class="gallery-dots" id="gallery-dots" role="tablist" aria-label="Gallery slides">
          ${h.gallerySlides.slice(0, 5).map((_, idx) => `
            <button type="button" class="gallery-dot ${idx === 0 ? "active" : ""}" data-dot-idx="${idx}" aria-label="Slide ${idx + 1}"></button>
          `).join("")}
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${h.testiBadge}</span></div></div>
            <h2 class="section-heading split-heading">${h.testiHeading}</h2>
          </div>

          <div class="testimonial-slider anim-fade" id="testimonial-slider">
            <div class="testimonial-photo-wrap">
              <img src="${window.asset(t.testimonials[0].img)}" alt="${t.testimonials[0].author}" id="testi-img">
            </div>
            <div class="testimonial-body">
              <div>
                <p class="testimonial-quote" id="testi-quote">${t.testimonials[0].quote}</p>
                <span class="testimonial-quote-secondary" id="testi-secondary">${t.testimonials[0].secondary}</span>
              </div>
              <div class="testimonial-author-row">
                <span class="author-pill" id="testi-author">${t.testimonials[0].author}</span>
                <span class="author-role" id="testi-role">${t.testimonials[0].role}</span>
              </div>
            </div>
            <div class="testimonial-nav-col">
              <button type="button" class="testi-nav-btn" id="testi-next" aria-label="Next review">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </button>
              <button type="button" class="testi-nav-btn" id="testi-prev" aria-label="Previous review">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      ${renderFaqSection(6)}
      ${renderCtaSection()}
      ${renderFooter("home")}
    `;
  }

  function renderDestinationListPage() {
    const t = getT();
    const dp = t.destPage;
    document.title = dp.title;

    return `
      <section class="inner-hero" style="background-image:url('${window.asset("assets/images/puncak-tea.jpg")}')">
        <div id="navbar-slot">${renderNavbar("destination")}</div>
        <div class="container">
          <div class="inner-hero-center anim-fade">
            <h1 class="inner-hero-title">${dp.heroTitle}</h1>
            <p class="inner-hero-sub">${dp.heroSub}</p>
            ${renderPrimaryButton(dp.heroBtn, "#destination")}
          </div>
        </div>
      </section>

      <section class="section" id="destination">
        <div class="container">
          <div class="tabs-header-row">
            <div style="max-width:36rem;">
              <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${dp.badge}</span></div></div>
              <h2 class="section-heading split-heading">${dp.heading}</h2>
              <p class="section-subtitle" style="margin-top:0.85rem;">${dp.sub}</p>
            </div>

            <div class="filter-tabs" role="tablist">
              ${dp.tabs.map((tb, idx) => `<button type="button" class="tab-pill ${idx === 0 ? "active" : ""}" data-filter="${tb.id}">${tb.label}</button>`).join("")}
            </div>
          </div>

          <div class="destinations-grid-3 anim-fade" id="all-destinations-grid">
            ${t.destinations.map(renderDestinationCard).join("")}
          </div>
        </div>
      </section>

      ${renderFaqSection(2)}
      ${renderCtaSection()}
      ${renderFooter("destination")}
    `;
  }

  function renderDestinationDetailPage() {
    const t = getT();
    const dp = t.destPage;
    const params = new URLSearchParams(window.location.search);
    const parts = window.location.pathname.split("/").filter(Boolean);
    const slug = params.get("slug") || parts[parts.length - 1] || "";
    const dest = t.destinations.find(d => d.slug === slug || d.legacySlug === slug) || t.destinations[0];
    document.title = `${dest.title} | ${t.brandNav}`;

    const track1 = [...t.destinations, ...t.destinations]
      .map(d => `<div style="width:22rem;flex-shrink:0;">${renderDestinationCard(d)}</div>`).join("");
    const rev = [...t.destinations].reverse();
    const track2 = [...rev, ...rev]
      .map(d => `<div style="width:22rem;flex-shrink:0;">${renderDestinationCard(d)}</div>`).join("");

    return `
      <section class="inner-hero hero-dest-detail" style="background-image:url('${window.asset(dest.heroImage)}')">
        <div id="navbar-slot">${renderNavbar("destination")}</div>
        <div class="container">
          <div class="inner-hero-split anim-fade">
            <div class="inner-hero-split-left">
              <h1 class="inner-hero-title">${dest.title}</h1>
            </div>
            <div class="inner-hero-split-right">
              <p class="inner-hero-sub">${dest.summary}</p>
              ${renderPrimaryButton(dp.detailHeroBtn, window.pageHref("package/"))}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="editorial-article">
            <div class="detail-meta-bar anim-fade">
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>${dest.location}</span>
              </div>
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <span>${dest.bestDay}</span>
              </div>
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                <span>${dest.serviceType}</span>
              </div>
            </div>

            <h2 class="anim-fade">${dest.articleHeading}</h2>
            <p class="anim-fade">${dest.articleP1}</p>

            <figure class="editorial-figure anim-fade">
              <img src="${window.asset(dest.image)}" alt="${dest.title}">
            </figure>

            <h2 class="anim-fade">${dp.detailFeaturesHeading}</h2>
            <p class="anim-fade">${dest.articleP2}</p>
            <ul class="feature-bullet-list anim-fade">
              ${dest.features.map(f => `<li>${f}</li>`).join("")}
            </ul>

            <figure class="editorial-figure anim-fade">
              <img src="${window.asset(dest.secondaryImage)}" alt="${dest.location}">
            </figure>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:1.5rem;">
        <div class="container">
          <div class="section-header-center">
            <h2 class="section-heading split-heading">${dp.detailBestTimeHeading}</h2>
          </div>
          <div class="season-grid-3 anim-fade">
            ${dest.seasons.map(s => `
              <div class="season-card">
                <h3 class="season-title">${s.period}</h3>
                <div class="season-desc">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2739ff" stroke-width="2" style="flex-shrink:0;margin-top:2px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>${s.note}</span>
                </div>
                <div class="season-img-box">
                  <img src="${window.asset(s.img)}" alt="${s.period}">
                  <span class="season-price-pill">${s.price}</span>
                  <span class="season-bookmark" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                  </span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <h2 class="section-heading split-heading">${dp.detailMoreHeading}</h2>
          </div>
        </div>
        <div class="gallery-mask">
          <div class="marquee-track">${track1}</div>
          <div class="marquee-track reverse">${track2}</div>
        </div>
      </section>

      ${renderFaqSection(6)}
      ${renderCtaSection()}
      ${renderFooter("destination")}
    `;
  }

  function renderPackageListPage() {
    const t = getT();
    const pp = t.pkgPage;
    document.title = pp.title;

    return `
      <section class="inner-hero hero-pkg" style="background-image:url('${window.asset("assets/images/bali-villa.jpg")}')">
        <div id="navbar-slot">${renderNavbar("package")}</div>
        <div class="container">
          <div class="inner-hero-center anim-fade">
            <h1 class="inner-hero-title">${pp.heroTitle}</h1>
            <p class="inner-hero-sub">${pp.heroSub}</p>
            ${renderPrimaryButton(pp.heroBtn, window.pageHref("about/"))}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${pp.badge}</span></div></div>
            <h2 class="section-heading split-heading">${pp.heading}</h2>
            <p class="section-subtitle">${pp.sub}</p>
          </div>

          <div class="packages-stack-list" id="packages-stack-list">
            ${t.packages.map((pkg, idx) => `
              <article class="packeges-item" style="--stack-i:${idx};">
                <div class="packeges-item-left">
                  <span class="packeges-item-tag">${pkg.tag} · ${pkg.priceDetail}</span>
                  <h3 class="packeges-item-title">${pkg.title}</h3>
                  <p class="packeges-item-desc">${pkg.summary}</p>
                  ${renderPrimaryButton(pp.cardBtn, window.pageHref(`package/7-day-bali-wellness-journey/?slug=${pkg.slug}`), "with-border")}
                </div>
                <div class="packeges-item-right">
                  <img src="${window.asset(pkg.image)}" alt="${pkg.title}" class="packeges-item-img">
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      ${renderCtaSection()}
      ${renderFooter("package")}
    `;
  }

  function renderPackageDetailPage() {
    const t = getT();
    const pp = t.pkgPage;
    const c = window.LABBAEK_COMPANY;
    const params = new URLSearchParams(window.location.search);
    const parts = window.location.pathname.split("/").filter(Boolean);
    const slug = params.get("slug") || parts[parts.length - 1] || "";
    const pkg = t.packages.find(p => p.slug === slug || p.legacySlug === slug) || t.packages[0];
    document.title = `${pkg.title} | ${t.brandNav}`;
    const related = t.packages.filter(p => p.slug !== pkg.slug).slice(0, 2);

    return `
      <section class="inner-hero hero-pkg" style="background-image:url('${window.asset(pkg.heroImage)}')">
        <div id="navbar-slot">${renderNavbar("package")}</div>
        <div class="container">
          <div class="inner-hero-split anim-fade">
            <div class="inner-hero-split-left">
              <h1 class="inner-hero-title">${pkg.title}</h1>
              <div class="hero-btn-group">
                ${renderPrimaryButton(pp.detailWaBtn, c.whatsappUrl, "", 'target="_blank" rel="noopener"')}
              </div>
            </div>
            <div class="inner-hero-split-right">
              <p class="inner-hero-sub">${pkg.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="editorial-article">
            <div class="detail-meta-bar anim-fade">
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                <span>${pkg.shortMeta}</span>
              </div>
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                <span>${pkg.priceDetail}</span>
              </div>
              <div class="detail-meta-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <span>${pkg.idealFor}</span>
              </div>
            </div>

            <h2 class="anim-fade">${pkg.overviewHeading}</h2>
            <p class="anim-fade">${pkg.overviewText}</p>
            <figure class="editorial-figure anim-fade">
              <img src="${window.asset(pkg.overviewImage)}" alt="${pkg.title}">
            </figure>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:1.5rem;">
        <div class="container">
          <div class="section-header-center">
            <h2 class="section-heading split-heading">${pkg.itineraryHeading}</h2>
          </div>
          <div class="sample-grid anim-fade">
            ${pkg.days.map(d => `
              <div class="sample-card">
                <div class="sample-card-top">
                  <div>
                    <h3 class="sample-card-title">${d.title}</h3>
                    <p class="sample-card-sub">${d.desc}</p>
                  </div>
                  <span class="day-pill">${d.day}</span>
                </div>
                <img src="${window.asset(d.img)}" alt="${d.day} ${d.title}" class="sample-card-img">
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section journey">
        <div class="container">
          <div class="choose-grid">
            <div class="choose-title-wrapper">
              <div class="badge-wrap" style="margin-bottom:0;"><div class="section-badge"><span class="badge-text">${pp.detailJourneyBadge}</span></div></div>
              <h2 class="section-heading split-heading">${pp.detailJourneyHeading}</h2>
              ${renderPrimaryButton(pp.detailJourneyBtn, window.pageHref("destination/"))}
            </div>

            <div class="journey-grid-2x2 anim-fade">
              ${pkg.highlights.map(h => `
                <div class="journey-card">
                  <div class="stat-icon-circle" style="color:#2739ff;">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                  </div>
                  <div>
                    <h3 class="choose-card-title">${h.title}</h3>
                    <p class="choose-card-desc">${h.desc}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <h2 class="section-heading split-heading">${pp.detailRelatedHeading}</h2>
          </div>
          <div class="package-grid-2x2 anim-fade">
            ${related.map(renderPackageCard).join("")}
          </div>
        </div>
      </section>

      ${renderFaqSection(6)}
      ${renderCtaSection()}
      ${renderFooter("package")}
    `;
  }

  function renderAboutPage() {
    const t = getT();
    const ap = t.aboutPage;
    document.title = ap.title;

    return `
      <section class="inner-hero hero-about" style="background-image:url('${window.asset("assets/images/family-highland.jpg")}')">
        <div id="navbar-slot">${renderNavbar("about")}</div>
        <div class="container">
          <div class="anim-fade">
            <div class="badge-wrap"><div class="section-badge hero-pill"><span class="badge-text">${ap.heroBadge}</span></div></div>
            <h1 class="inner-hero-title" style="max-width:44rem;margin-bottom:1.65rem;">${ap.heroTitle}</h1>
            <div class="inner-hero-split">
              <p class="inner-hero-sub">${ap.heroSub}</p>
              <div class="hero-btn-group">
                ${renderPrimaryButton(ap.heroBtn1, window.pageHref("contact/"))}
                ${renderPrimaryButton(ap.heroBtn2, window.pageHref("destination/"))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section pt-large">
        <div class="container">
          <div class="about-story-split">
            <div class="anim-fade">
              <img src="${window.asset("assets/images/vip-chauffeur.jpg")}" alt="PT. Labbaek Indonesia Group" class="about-story-photo">
            </div>
            <div class="anim-fade" style="display:flex;flex-direction:column;align-items:flex-start;gap:1.25rem;">
              <div class="badge-wrap" style="margin-bottom:0;"><div class="section-badge"><span class="badge-text">${ap.storyBadge}</span></div></div>
              <h2 class="section-heading split-heading">${ap.storyHeading}</h2>
              <p class="section-subtitle">${ap.storyP1}</p>
              <p class="section-subtitle">${ap.storyP2}</p>
              <div style="margin-top:0.5rem;">${renderPrimaryButton(ap.storyBtn, window.pageHref("package/"), "with-border")}</div>
            </div>
          </div>
          ${renderRollingStats()}
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${ap.catBadge}</span></div></div>
            <h2 class="section-heading split-heading">${ap.catHeading}</h2>
            <p class="section-subtitle">${ap.catSub}</p>
          </div>

          <div class="about-panels anim-fade">
            ${ap.categories.map((p, idx) => `
              <div class="about-panel ${idx === 0 ? "active" : ""}" style="background-image:url('${window.asset(p.img)}');">
                <div class="about-panel-overlay"></div>
                <div class="about-panel-content">
                  <div class="about-panel-number">${p.num}</div>
                  <div class="about-panel-vertical"><span class="about-panel-vertical-text">${p.title}</span></div>
                  <div class="about-panel-info">
                    <h3 class="about-panel-title">${p.title}</h3>
                    <p class="about-panel-text">${p.desc}</p>
                    ${renderPrimaryButton(ap.catBtn, window.pageHref(p.route))}
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section black" id="about-route-section">
        <div class="about-marquee" aria-hidden="true">
          <div class="about-marquee-track">
            <span class="about-marquee-text">${ap.marqueeText}</span>
            <span class="about-marquee-text">${ap.marqueeText}</span>
          </div>
        </div>

        <div class="container">
          <div class="about-route-header">
            <div style="max-width:38rem;">
              <div class="badge-wrap"><div class="section-badge dark"><span class="badge-text">${ap.routeBadge}</span></div></div>
              <h2 class="section-heading split-heading">${ap.routeHeading}</h2>
            </div>
            <div class="about-route-counter-box">
              <div class="about-route-counter" id="route-progress-counter">03 / 05</div>
              <p class="about-route-counter-text">${ap.routeSub}</p>
            </div>
          </div>

          <div class="about-route-grid">
            ${ap.stops.map((s, idx) => {
              const isTop = idx % 2 === 0;
              const cardHtml = `
                <div class="about-stop-card">
                  <div class="about-stop-image-wrap"><img src="${window.asset(s.img)}" alt="${s.title}"></div>
                  <span class="about-stop-eyebrow">${s.eyebrow}</span>
                  <h3 class="about-stop-title">${s.title}</h3>
                </div>`;
              return `
                <div class="about-stop ${idx <= 2 ? "reached" : ""} ${idx === 2 ? "active" : ""}">
                  <div class="about-stop-slot top">${isTop ? cardHtml + '<div class="about-route-connector"></div>' : ""}</div>
                  <div class="about-marker-row">
                    <div class="about-route-line ${idx === 0 ? "hidden" : ""}"></div>
                    <div class="about-marker">${s.num}</div>
                    <div class="about-route-line ${idx === ap.stops.length - 1 ? "hidden" : ""}"></div>
                  </div>
                  <div class="about-stop-slot">${!isTop ? '<div class="about-route-connector"></div>' + cardHtml : ""}</div>
                </div>`;
            }).join("")}
          </div>
        </div>
      </section>

      <section class="section blue">
        <div class="container">
          <div class="choose-grid">
            <div class="choose-title-wrapper">
              <div class="badge-wrap" style="margin-bottom:0;"><div class="section-badge"><span class="badge-text">${ap.whyBadge}</span></div></div>
              <h2 class="section-heading split-heading">${ap.whyHeading}</h2>
              <p class="section-subtitle" style="color:rgba(3,5,5,0.74);">${ap.whySub}</p>
              ${renderPrimaryButton(ap.whyBtn, window.pageHref("package/"))}
            </div>

            <div class="journey-grid-2x2 anim-fade">
              ${ap.whyCards.map(c => `
                <div class="journey-card">
                  <div class="choose-icon-blue">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                  </div>
                  <div>
                    <h3 class="choose-card-title">${c.title}</h3>
                    <p class="choose-card-desc">${c.desc}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${ap.journeysBadge}</span></div></div>
            <h2 class="section-heading split-heading">${ap.journeysHeading}</h2>
            <p class="section-subtitle">${ap.journeysSub}</p>
          </div>
          <div class="journeys-grid-4 anim-fade">
            ${ap.journeys.map(j => `
              <a href="${window.pageHref(j.route)}" class="journey-photo-card">
                <img src="${window.asset(j.img)}" alt="${j.title}">
                <h3>${j.title}</h3>
                <p>${j.desc}</p>
              </a>
            `).join("")}
          </div>
        </div>
      </section>

      ${renderCtaSection()}
      ${renderFooter("about")}
    `;
  }

  function renderContactPage() {
    const t = getT();
    const cp = t.contactPage;
    const comp = window.LABBAEK_COMPANY;
    document.title = cp.title;

    const cardIcons = [
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`
    ];

    return `
      <section class="inner-hero" style="background-image:url('${window.asset("assets/images/jakarta-city.jpg")}')">
        <div id="navbar-slot">${renderNavbar("contact")}</div>
        <div class="container">
          <div class="inner-hero-split anim-fade">
            <div class="inner-hero-split-left">
              <div class="badge-wrap" style="margin-bottom:0;"><div class="section-badge hero-pill"><span class="badge-text">${cp.heroBadge}</span></div></div>
              <h1 class="inner-hero-title">${cp.heroTitle}</h1>
              <p class="inner-hero-sub">${cp.heroSub}</p>
            </div>
            <div class="inner-hero-split-right" style="align-items:flex-end;">
              ${renderPrimaryButton(cp.heroBtn, "#Contact")}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${cp.touchBadge}</span></div></div>
            <h2 class="section-heading split-heading">${cp.touchHeading}</h2>
            <p class="section-subtitle">${cp.touchSub}</p>
          </div>

          <div class="contact-cards anim-fade">
            ${cp.cards.map((card, i) => `
              <div class="contact-card ${card.featured ? "contact-card-blue" : ""}">
                <div>
                  <div class="contact-card-icon">${cardIcons[i]}</div>
                  <div class="contact-card-label">${card.label}</div>
                  <div class="contact-card-value" ${i < 2 ? 'style="direction:ltr;unicode-bidi:plaintext;"' : ""}>${card.value}</div>
                  <div class="contact-card-note">${card.note}</div>
                </div>
                <a href="${card.href}" ${card.external ? 'target="_blank" rel="noopener"' : ""} class="contact-card-link">${card.linkText}</a>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:1rem;">
        <div class="container">
          <div class="contact-office-row anim-fade">
            <div class="contact-map">
              <svg id="office-vector-map" class="vector-map" viewBox="0 0 760 560" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="760" height="560" fill="#020E26"/>
                <path d="M-40 120C90 70 190 165 320 125C450 85 570 30 800 95" stroke="#102247" stroke-width="2"/>
                <path d="M-30 430C120 370 260 465 410 410C560 355 640 440 790 390" stroke="#102247" stroke-width="2"/>
                <ellipse cx="185" cy="190" rx="125" ry="75" fill="#081735"/>
                <ellipse cx="585" cy="385" rx="145" ry="88" fill="#081735"/>
                <line x1="0" y1="278" x2="760" y2="292" stroke="#1B315E" stroke-width="10"/>
                <line x1="0" y1="278" x2="760" y2="292" stroke="#2739FF" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="10 8"/>
                <path d="M340 0L395 560" stroke="#15284E" stroke-width="6"/>
                <path d="M135 560C220 410 295 340 390 280C485 220 575 155 685 40" stroke="#B0DFFB" stroke-opacity="0.35" stroke-width="2.5" stroke-dasharray="7 7"/>
                <text x="54" y="264" fill="#8AA4D6" font-size="12" font-family="Inter Tight, Cairo, sans-serif">${cp.mapRoadLabel}</text>
                <text x="415" y="490" fill="#5D78AD" font-size="11" font-family="Inter Tight, Cairo, sans-serif">${cp.mapCityLabel}</text>
                <circle cx="390" cy="280" r="44" fill="#2739FF" fill-opacity="0.22" class="map-pulse"/>
                <circle cx="390" cy="280" r="24" fill="#2739FF" fill-opacity="0.35"/>
                <circle cx="390" cy="280" r="11" fill="#2739FF" stroke="#FFFFFF" stroke-width="3"/>
              </svg>
              <div class="map-top-chip">${cp.mapTopChip}</div>
              <div class="map-zoom-controls">
                <button type="button" class="map-zoom-btn" id="map-zoom-in" aria-label="Zoom in">+</button>
                <button type="button" class="map-zoom-btn" id="map-zoom-out" aria-label="Zoom out">–</button>
              </div>
              <div class="map-bottom-chip">
                <strong>${comp.legalName}</strong>
                <span>${cp.mapBottomSub}</span>
              </div>
            </div>

            <div class="office-info-card">
              <div>
                <div class="badge-wrap"><div class="section-badge"><span class="badge-text">${cp.officeBadge}</span></div></div>
                <h2 class="section-heading" style="font-size:2.35rem;letter-spacing:-0.05rem;">${cp.officeHeading}</h2>
                <p class="section-subtitle" style="margin-top:1rem;">${cp.officeSub}</p>
              </div>
              <div class="hours-table">
                ${cp.officeHours.map(([k, v]) => `<div class="hours-row"><span>${k}</span><span>${v}</span></div>`).join("")}
              </div>
              ${renderPrimaryButton(cp.officeBtn, comp.mapsQueryUrl, "with-border", 'target="_blank" rel="noopener"')}
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="Contact">
        <div class="container">
          <div class="contact-wrapper anim-fade">
            <div class="contact-grid">
              <div>
                <h2 class="contact-title">${cp.formTitle}</h2>
                <p class="section-subtitle">${cp.formSub}</p>
                <img src="${window.asset("assets/images/bali-villa.jpg")}" alt="Private Villa" class="contact-side-photo">
              </div>

              <form id="labbaek-consultation-form">
                <div class="form-grid-2">
                  <div class="form-field">
                    <label for="firstName">${cp.fFirst}</label>
                    <input type="text" id="firstName" name="firstName" class="form-input" placeholder="${cp.fFirstPh}" required>
                  </div>
                  <div class="form-field">
                    <label for="lastName">${cp.fLast}</label>
                    <input type="text" id="lastName" name="lastName" class="form-input" placeholder="${cp.fLastPh}" required>
                  </div>
                  <div class="form-field">
                    <label for="travelDate">${cp.fDate}</label>
                    <select id="travelDate" name="travelDate" class="form-input" required>
                      ${cp.fDateOpts.map((o, i) => `<option value="${i === 0 ? "" : o}">${o}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="emailOrWa">${cp.fContact}</label>
                    <input type="text" id="emailOrWa" name="emailOrWa" class="form-input" placeholder="${cp.fContactPh}" required>
                  </div>
                  <div class="form-field">
                    <label for="tripType">${cp.fType}</label>
                    <select id="tripType" name="tripType" class="form-input" required>
                      ${cp.fTypeOpts.map((o, i) => `<option value="${i === 0 ? "" : o}">${o}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-field">
                    <label for="budget">${cp.fBudget}</label>
                    <select id="budget" name="budget" class="form-input" required>
                      ${cp.fBudgetOpts.map((o, i) => `<option value="${i === 0 ? "" : o}">${o}</option>`).join("")}
                    </select>
                  </div>
                  <div class="form-field full">
                    <label for="message">${cp.fMsg}</label>
                    <textarea id="message" name="message" class="form-input" placeholder="${cp.fMsgPh}"></textarea>
                  </div>
                  <div class="form-field full" style="align-items:flex-start;">
                    <button type="submit" class="submit-button">${cp.fSubmit}</button>
                    <div class="form-status-msg" id="form-status-msg" role="status"></div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      ${renderFooter("contact")}
    `;
  }

  /* =========================================
     GSAP 3 + SCROLLTRIGGER & INTERACTIVE ENGINE
     ========================================= */

  function initInteractions() {
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    if (hasGSAP) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.getAll().forEach(st => st.kill());
    }
    if (galleryTimer) {
      clearInterval(galleryTimer);
      galleryTimer = null;
    }

    // 1. Language Switcher Buttons
    document.querySelectorAll("[data-set-lang]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.setLang;
        if (nextLang !== currentLang) {
          currentLang = nextLang;
          localStorage.setItem(STORAGE_KEY, currentLang);
          mountPage(true);
        }
      });
    });

    // 2. Mobile Hamburger Drawer (#2739ff)
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navDrawer = document.getElementById("mobile-nav-drawer");
    const backdrop = document.getElementById("nav-mobile-backdrop");
    if (menuBtn && navDrawer) {
      const setOpen = (open) => {
        navDrawer.classList.toggle("open", open);
        menuBtn.classList.toggle("open", open);
        if (backdrop) backdrop.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
      };
      menuBtn.addEventListener("click", () => setOpen(!navDrawer.classList.contains("open")));
      if (backdrop) backdrop.addEventListener("click", () => setOpen(false));
    }

    // 3. Footer Newsletter
    const nlForm = document.getElementById("footer-newsletter-form");
    const nlMsg = document.getElementById("newsletter-feedback");
    if (nlForm && nlMsg) {
      nlForm.addEventListener("submit", e => {
        e.preventDefault();
        nlMsg.style.display = "block";
        nlForm.reset();
      });
    }

    // 4. Hero Entrance Animation + Primary Button GSAP Hover Kinetics (Exact Avenora IX3)
    if (hasGSAP) {
      const heroWord = document.getElementById("hero-wordmark");
      if (heroWord) {
        window.gsap.from(heroWord, { y: 115, opacity: 0, duration: 1.05, ease: "power3.out" });
        window.gsap.from(["#hero-sub-heading", "#hero-btn-wrap", "#hero-right-card"], {
          y: 42, opacity: 0, duration: 0.9, stagger: 0.14, delay: 0.25, ease: "power3.out"
        });
      }

      if (window.matchMedia("(hover: hover)").matches) {
        const tiltDeg = currentLang === "ar" ? 45 : -45;
        document.querySelectorAll(".primary-button").forEach(btn => {
          const pill = btn.querySelector(".button-arrow-pill");
          const arrows = btn.querySelectorAll(".button-arrow");
          btn.addEventListener("mouseenter", () => {
            if (pill) window.gsap.to(pill, { rotate: tiltDeg, duration: 0.4, ease: "power3.out", overwrite: true });
            if (arrows.length) window.gsap.to(arrows, { xPercent: 100, duration: 0.4, ease: "power3.out", overwrite: true });
          });
          btn.addEventListener("mouseleave", () => {
            if (pill) window.gsap.to(pill, { rotate: 0, duration: 0.4, ease: "power3.out", overwrite: true });
            if (arrows.length) window.gsap.to(arrows, { xPercent: 0, duration: 0.4, ease: "power3.out", overwrite: true });
          });
        });
      }
    }

    // 5. Split-Text Headings Scroll-Scrub Reveal (Exact Avenora opacity 0.2 -> 1 scrub)
    document.querySelectorAll(".split-heading").forEach(heading => {
      const raw = heading.textContent.trim();
      if (!raw) return;
      const words = raw.split(/\s+/);
      if (currentLang === "ar") {
        heading.innerHTML = words
          .map(w => `<span class="gsap_split_word"><span class="gsap_split_letter">${w}</span></span>`)
          .join(" ");
      } else {
        heading.innerHTML = words
          .map(w => `<span class="gsap_split_word">${Array.from(w).map(ch => `<span class="gsap_split_letter">${ch}</span>`).join("")}</span>`)
          .join(" ");
      }
      const pieces = heading.querySelectorAll(".gsap_split_letter");
      if (hasGSAP) {
        window.gsap.fromTo(
          pieces,
          { opacity: 0.18, yPercent: 22 },
          {
            opacity: 1,
            yPercent: 0,
            stagger: currentLang === "ar" ? 0.08 : 0.025,
            ease: "none",
            scrollTrigger: {
              trigger: heading,
              start: "top 92%",
              end: "top 50%",
              scrub: 0.45
            }
          }
        );
      }
    });

    // 6. Scroll Fade-Up Blocks
    if (hasGSAP) {
      document.querySelectorAll(".anim-fade").forEach(el => {
        window.gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true }
        });
      });
    }

    // 7. Rolling Digit Strip Odometer Counters (Exact Avenora .counter-col / .counter-strip)
    document.querySelectorAll(".rolling-counter").forEach(counter => {
      const targetStr = counter.dataset.target || "0";
      const suffix = counter.dataset.suffix || "";
      const digitsHtml = Array.from(targetStr).map(ch => {
        if (!/\d/.test(ch)) {
          return `<span class="counter-static">${ch}</span>`;
        }
        const targetDigit = parseInt(ch, 10);
        let spans = "";
        for (let n = 0; n <= 9; n++) spans += `<span>${n}</span>`;
        return `<span class="counter-col"><span class="counter-strip" data-digit="${targetDigit}">${spans}</span></span>`;
      }).join("");
      counter.innerHTML = `${digitsHtml}<span>${suffix}</span>`;

      const strips = counter.querySelectorAll(".counter-strip");
      const animateStrips = () => {
        strips.forEach((strip, i) => {
          const d = parseInt(strip.dataset.digit || "0", 10);
          if (hasGSAP) {
            window.gsap.fromTo(
              strip,
              { y: "0em" },
              { y: `-${d * 1.05}em`, duration: 1.45, delay: i * 0.14, ease: "power3.out" }
            );
          } else {
            strip.style.transition = "transform 1.3s cubic-bezier(0.16,1,0.3,1)";
            strip.style.transform = `translateY(-${d * 1.05}em)`;
          }
        });
      };

      if (hasGSAP) {
        window.ScrollTrigger.create({ trigger: counter, start: "top 92%", once: true, onEnter: animateStrips });
      } else {
        animateStrips();
      }
    });

    // 7b. Why Choose Us Continuous GSAP Vertical Marquee (Exact Avenora translate3d(0, -X%, 0))
    const chooseTrack = document.getElementById("choose-marquee-track");
    if (chooseTrack && hasGSAP) {
      const marqueeTween = window.gsap.to(chooseTrack, {
        yPercent: -50,
        duration: 20,
        ease: "none",
        repeat: -1
      });
      const chooseContainer = chooseTrack.parentElement;
      if (chooseContainer) {
        chooseContainer.addEventListener("mouseenter", () => marqueeTween.pause());
        chooseContainer.addEventListener("mouseleave", () => marqueeTween.play());
      }
    }

    // 8. Hero Media Pause/Play
    const mediaBtn = document.getElementById("hero-media-toggle");
    const mediaBox = document.getElementById("hero-media-box");
    if (mediaBtn && mediaBox) {
      mediaBtn.addEventListener("click", () => {
        const paused = mediaBox.classList.toggle("paused");
        mediaBtn.innerHTML = paused
          ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`
          : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
      });
    }

    // 9. Desktop 360vh Sticky Destination Scrub + Right 01-05 Index
    const stickyWrap = document.getElementById("dest-sticky-wrap");
    const destList = document.getElementById("home-dest-track");
    const destIndexItems = document.querySelectorAll(".dest-index-item");
    if (stickyWrap && destList && destIndexItems.length && hasGSAP && window.innerWidth > 991) {
      const updateActiveIndex = (progress) => {
        const activeIdx = Math.min(destIndexItems.length - 1, Math.floor(progress * destIndexItems.length));
        destIndexItems.forEach((item, i) => item.classList.toggle("active", i === activeIdx));
      };
      const maxScroll = () => Math.max(0, destList.scrollHeight - destList.parentElement.clientHeight);
      window.gsap.to(destList, {
        y: () => -maxScroll(),
        ease: "none",
        scrollTrigger: {
          trigger: stickyWrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: self => updateActiveIndex(self.progress)
        }
      });
      destIndexItems.forEach((item, idx) => {
        item.addEventListener("click", () => {
          const rect = stickyWrap.getBoundingClientRect();
          const startY = window.scrollY + rect.top;
          const totalH = stickyWrap.offsetHeight - window.innerHeight;
          const targetY = startY + (idx / (destIndexItems.length - 1)) * totalH;
          window.scrollTo({ top: targetY, behavior: "smooth" });
        });
      });
    }

    // 10. Mobile Horizontal Carousels (Exact 1-card full-width step)
    document.querySelectorAll("[data-carousel-prev], [data-carousel-next]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.carouselPrev || btn.dataset.carouselNext;
        const track = document.getElementById(id);
        if (!track) return;
        const isNext = btn.hasAttribute("data-carousel-next");
        const rtlMul = currentLang === "ar" ? -1 : 1;
        const dir = (isNext ? 1 : -1) * rtlMul;
        track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
      });
    });

    // 11. Upright Curved-Arc Gallery Stage Carousel (Exact Avenora 0deg upright arc + mobile pagination dots)
    const arcStage = document.getElementById("gallery-arc-stage");
    if (arcStage) {
      const cards = Array.from(arcStage.querySelectorAll(".gallery-arc-card"));
      const dots = Array.from(document.querySelectorAll("#gallery-dots .gallery-dot"));
      let activeArc = 0;
      const count = cards.length;

      function layoutArc() {
        const isMobile = window.innerWidth <= 767;
        const stepX = isMobile ? 255 : 352;
        cards.forEach((card, i) => {
          let offset = i - activeArc;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const x = offset * stepX;
          const y = abs === 0 ? -14 : abs === 1 ? 10 : 32;
          const scale = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.74;
          const z = abs === 0 ? 30 : abs === 1 ? 19 : abs === 2 ? 12 : 1;
          const op = abs > 2 ? 0 : abs === 2 ? (isMobile ? 0 : 0.42) : abs === 1 ? (isMobile ? 0.72 : 0.82) : 1;

          card.style.zIndex = String(z);
          card.style.opacity = String(op);
          card.style.pointerEvents = abs > 2 ? "none" : "auto";
          card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
          card.classList.toggle("is-center", abs === 0);
        });
        dots.forEach((dot, i) => dot.classList.toggle("active", i === (activeArc % Math.max(1, dots.length))));
      }

      layoutArc();
      cards.forEach((card, i) => card.addEventListener("click", () => { activeArc = i; layoutArc(); }));
      dots.forEach((dot, i) => dot.addEventListener("click", () => { activeArc = i; layoutArc(); }));
      const gPrev = document.getElementById("gallery-prev");
      const gNext = document.getElementById("gallery-next");
      if (gPrev) gPrev.addEventListener("click", () => { activeArc = (activeArc - 1 + count) % count; layoutArc(); });
      if (gNext) gNext.addEventListener("click", () => { activeArc = (activeArc + 1) % count; layoutArc(); });
      window.addEventListener("resize", layoutArc);
      galleryTimer = setInterval(() => {
        activeArc = (activeArc + 1) % count;
        layoutArc();
      }, 4200);
    }

    // 12. Service Rows Expandable Accordion (All collapsed initially; single-open toggle on click, hover on desktop)
    const svcRows = document.querySelectorAll(".service-card-main");
    svcRows.forEach(row => {
      row.addEventListener("click", () => {
        const wasActive = row.classList.contains("active");
        svcRows.forEach(r => r.classList.remove("active"));
        if (!wasActive) row.classList.add("active");
      });
      row.addEventListener("mouseenter", () => {
        if (window.innerWidth > 991) {
          svcRows.forEach(r => r.classList.remove("active"));
          row.classList.add("active");
        }
      });
    });

    // 13. Testimonial Slider
    const slider = document.getElementById("testimonial-slider");
    if (slider) {
      const list = getT().testimonials;
      let cur = 0;
      const imgEl = document.getElementById("testi-img");
      const qEl = document.getElementById("testi-quote");
      const secEl = document.getElementById("testi-secondary");
      const aEl = document.getElementById("testi-author");
      const rEl = document.getElementById("testi-role");

      const show = (idx) => {
        cur = (idx + list.length) % list.length;
        const item = list[cur];
        qEl.style.opacity = "0";
        imgEl.style.opacity = "0.4";
        setTimeout(() => {
          imgEl.src = window.asset(item.img);
          qEl.textContent = item.quote;
          secEl.textContent = item.secondary;
          aEl.textContent = item.author;
          rEl.textContent = item.role;
          qEl.style.opacity = "1";
          imgEl.style.opacity = "1";
        }, 180);
      };
      const tNext = document.getElementById("testi-next");
      const tPrev = document.getElementById("testi-prev");
      if (tNext) tNext.addEventListener("click", () => show(cur + 1));
      if (tPrev) tPrev.addEventListener("click", () => show(cur - 1));
    }

    // 14. FAQ Accordions (All collapsed initially; single-open accordion matching Avenora)
    const faqCards = document.querySelectorAll(".faq-card");
    faqCards.forEach(card => {
      const toggle = () => {
        const willOpen = !card.classList.contains("open");
        faqCards.forEach(c => {
          c.classList.remove("open");
          c.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          card.classList.add("open");
          card.setAttribute("aria-expanded", "true");
        }
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });

    // 15. Destination Category Filter Tabs
    const tabs = document.querySelectorAll(".tab-pill[data-filter]");
    const destGrid = document.getElementById("all-destinations-grid");
    if (tabs.length && destGrid) {
      tabs.forEach(tab => {
        tab.addEventListener("click", () => {
          tabs.forEach(tb => tb.classList.remove("active"));
          tab.classList.add("active");
          const filter = tab.dataset.filter;
          destGrid.querySelectorAll(".destination-card").forEach(card => {
            card.style.display = (filter === "all" || card.dataset.category === filter) ? "flex" : "none";
          });
        });
      });
    }

    // 16. Package Listing Sticky Stacking Progressive Scale-Down (Exact Avenora)
    const stackItems = document.querySelectorAll("#packages-stack-list .packeges-item");
    if (stackItems.length && hasGSAP && window.innerWidth > 991) {
      stackItems.forEach((item, idx) => {
        if (idx < stackItems.length - 1) {
          window.gsap.to(item, {
            scale: 0.93 + idx * 0.015,
            ease: "none",
            scrollTrigger: {
              trigger: stackItems[idx + 1],
              start: "top 80%",
              end: "top 18%",
              scrub: true
            }
          });
        }
      });
    }

    // 17. About Horizontal Panels + 5-Stop Timeline Route
    const panels = document.querySelectorAll(".about-panel");
    panels.forEach(panel => {
      const expand = () => {
        panels.forEach(p => p.classList.remove("active"));
        panel.classList.add("active");
      };
      panel.addEventListener("click", expand);
      panel.addEventListener("mouseenter", () => { if (window.innerWidth > 991) expand(); });
    });

    const stops = document.querySelectorAll(".about-stop");
    const routeCounter = document.getElementById("route-progress-counter");
    if (stops.length && routeCounter) {
      const activateStop = (idx) => {
        routeCounter.textContent = `0${idx + 1} / 0${stops.length}`;
        stops.forEach((s, i) => {
          s.classList.toggle("active", i === idx);
          s.classList.toggle("reached", i <= idx);
        });
      };
      stops.forEach((s, i) => {
        s.addEventListener("click", () => activateStop(i));
        s.addEventListener("mouseenter", () => activateStop(i));
      });
      const routeSec = document.getElementById("about-route-section");
      if (routeSec && hasGSAP) {
        window.ScrollTrigger.create({
          trigger: routeSec,
          start: "top 65%",
          end: "bottom 35%",
          onUpdate: self => {
            const idx = Math.min(stops.length - 1, Math.floor(self.progress * stops.length));
            activateStop(idx);
          }
        });
      }
    }

    // 18. Contact Vector Map Zoom & Consultation Form
    const mapSvg = document.getElementById("office-vector-map");
    const zIn = document.getElementById("map-zoom-in");
    const zOut = document.getElementById("map-zoom-out");
    let mapScale = 1;
    if (mapSvg && zIn && zOut) {
      zIn.addEventListener("click", () => { mapScale = Math.min(1.6, mapScale + 0.2); mapSvg.style.transform = `scale(${mapScale})`; });
      zOut.addEventListener("click", () => { mapScale = Math.max(1, mapScale - 0.2); mapSvg.style.transform = `scale(${mapScale})`; });
    }

    const cForm = document.getElementById("labbaek-consultation-form");
    const cStatus = document.getElementById("form-status-msg");
    if (cForm && cStatus) {
      cForm.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(cForm);
        const cp = getT().contactPage;
        const fullName = `${fd.get("firstName") || ""} ${fd.get("lastName") || ""}`.trim();
        const waMsg = encodeURIComponent(
          `Assalamu'alaikum Labbaek Indonesia,\n\nNama: ${fullName}\nKontak: ${fd.get("emailOrWa")}\nPeriode: ${fd.get("travelDate")}\nLayanan: ${fd.get("tripType")}\nPaket: ${fd.get("budget")}\nCatatan: ${fd.get("message") || "-"}`
        );
        const waHref = `https://wa.me/${window.LABBAEK_COMPANY.whatsappNumber}?text=${waMsg}`;
        cStatus.style.display = "block";
        cStatus.innerHTML = `${cp.fSuccessPrefix} <strong>${fullName}</strong>! ${cp.fSuccessBody} <a href="${waHref}" target="_blank" rel="noopener" style="color:#2739ff;font-weight:700;text-decoration:underline;margin-inline-start:4px;">${cp.fSuccessWaCta}</a>`;
      });
    }

    if (hasGSAP) {
      setTimeout(() => window.ScrollTrigger.refresh(), 180);
    }
  }

  function mountPage(preserveScroll = false) {
    const scrollY = preserveScroll ? window.scrollY : 0;
    applyDirection();

    const page = document.body.dataset.page || "home";
    const app = document.getElementById("app-root");
    if (!app) return;

    const renderMap = {
      home: renderHomePage,
      destination: renderDestinationListPage,
      "destination-detail": renderDestinationDetailPage,
      package: renderPackageListPage,
      "package-detail": renderPackageDetailPage,
      about: renderAboutPage,
      contact: renderContactPage
    };

    app.innerHTML = (renderMap[page] || renderHomePage)();
    initInteractions();

    if (preserveScroll) {
      requestAnimationFrame(() => window.scrollTo(0, scrollY));
    }
  }

  document.addEventListener("DOMContentLoaded", () => mountPage(false));
})();
