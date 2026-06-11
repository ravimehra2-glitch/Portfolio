/* ============================================================
   RAVI MEHRA — SPEAKER PORTFOLIO
   style.css
   ============================================================ */

@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@200;300;400;500;600&display=swap');

/* ─── TOKENS ─── */
:root {
  --navy:        #0a0e1a;
  --navy-mid:    #111827;
  --navy-light:  #1a2540;
  --charcoal:    #2d3748;
  --gold:        #c9a84c;
  --gold-light:  #e2c97e;
  --gold-pale:   #f5e9c8;
  --white:       #ffffff;
  --off-white:   #f8f7f4;
  --grey:        #8b96a8;
  --grey-light:  #c5ccd8;
}

/* ─── RESET ─── */
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; font-size: 16px; }

body {
  background: var(--off-white);
  color: var(--navy);
  font-family: 'Jost', sans-serif;
  font-weight: 300;
  overflow-x: hidden;
}

/* ─── PRINT ─── */
@media print { .page { page-break-after: always; } }

/* ─── SHARED UTILITIES ─── */
.gold-line {
  width: 48px; height: 2px;
  background: linear-gradient(90deg, var(--gold), var(--gold-light));
  margin: 0 auto 1.5rem;
}
.gold-line.left { margin-left: 0; }

.section-label {
  font-family: 'Jost', sans-serif;
  font-weight: 500;
  font-size: 0.6rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.6rem;
}

.page-heading {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: clamp(2.4rem, 3.5vw, 3.4rem);
  color: var(--navy);
  line-height: 1.15;
  margin-bottom: 0.5rem;
}
.page-heading em { font-style: italic; color: var(--gold); }

/* ─── ANIMATIONS ─── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* ─── SCROLL REVEAL ─── */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ══════════════════════════════════════
   NAV
══════════════════════════════════════ */
.site-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 64px;
  height: 64px;
  background: rgba(10,14,26,0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(201,168,76,0.1);
  transition: background 0.3s;
}

.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.2rem;
  font-weight: 400;
  color: var(--white);
  letter-spacing: 0.05em;
  text-decoration: none;
}
.nav-logo span { color: var(--gold); }

.nav-links {
  display: flex;
  gap: 2.4rem;
  list-style: none;
}

.nav-links a {
  font-size: 0.6rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--grey-light);
  text-decoration: none;
  font-weight: 400;
  transition: color 0.25s;
}
.nav-links a:hover { color: var(--gold); }

.nav-cta {
  font-size: 0.58rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--gold);
  border: 1px solid rgba(201,168,76,0.4);
  padding: 0.55rem 1.2rem;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.25s;
}
.nav-cta:hover { background: rgba(201,168,76,0.08); }

/* hamburger */
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  background: none;
  border: none;
  padding: 4px;
}
.nav-hamburger span {
  display: block;
  width: 24px; height: 1px;
  background: var(--grey-light);
  transition: all 0.3s;
}

/* mobile menu */
.mobile-menu {
  display: none;
  position: fixed;
  top: 64px; left: 0; right: 0;
  background: var(--navy);
  border-bottom: 1px solid rgba(201,168,76,0.15);
  padding: 24px 40px 32px;
  z-index: 99;
  flex-direction: column;
  gap: 1.2rem;
}
.mobile-menu.open { display: flex; }
.mobile-menu a {
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--grey-light);
  text-decoration: none;
  font-weight: 400;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  transition: color 0.25s;
}
.mobile-menu a:hover { color: var(--gold); }

/* ══════════════════════════════════════
   SECTION 1 — COVER
══════════════════════════════════════ */
.cover {
  min-height: 100vh;
  background: var(--navy);
  display: grid;
  grid-template-columns: 1fr 1fr;
  position: relative;
  overflow: hidden;
  padding-top: 64px;
}

.cover::before {
  content: '';
  position: absolute;
  top: -200px; right: -200px;
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%);
  pointer-events: none;
}
.cover::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0.4;
}

.cover-corner {
  position: absolute;
  width: 60px; height: 60px;
  opacity: 0.35;
  pointer-events: none;
}
.cover-corner.tl { top: 80px; left: 32px; border-top: 1px solid var(--gold); border-left: 1px solid var(--gold); }
.cover-corner.tr { top: 80px; right: 32px; border-top: 1px solid var(--gold); border-right: 1px solid var(--gold); }
.cover-corner.bl { bottom: 32px; left: 32px; border-bottom: 1px solid var(--gold); border-left: 1px solid var(--gold); }
.cover-corner.br { bottom: 32px; right: 32px; border-bottom: 1px solid var(--gold); border-right: 1px solid var(--gold); }

.cover-separator {
  position: absolute;
  top: 12%; bottom: 12%;
  width: 1px;
  background: linear-gradient(to bottom, transparent, rgba(201,168,76,0.25), transparent);
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  pointer-events: none;
}

.cover-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px 64px 80px 80px;
  position: relative;
  z-index: 2;
  animation: fadeUp 1s ease both;
}

.cover-eyebrow {
  font-size: 0.6rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 500;
  margin-bottom: 2.5rem;
}

.cover-name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: clamp(3.5rem, 5vw, 5.5rem);
  line-height: 1.0;
  color: var(--white);
  letter-spacing: -0.01em;
  margin-bottom: 1.6rem;
}
.cover-name span {
  display: block;
  color: var(--gold-light);
  font-style: italic;
  font-size: 0.55em;
  font-weight: 400;
  letter-spacing: 0.02em;
  margin-top: 0.3rem;
}

.cover-divider {
  width: 56px; height: 1px;
  background: linear-gradient(90deg, var(--gold), transparent);
  margin: 2rem 0;
}

.cover-titles {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 3rem;
}

.cover-title-item {
  font-size: 0.65rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--grey-light);
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.cover-title-item::before {
  content: '';
  width: 20px; height: 1px;
  background: var(--gold);
  opacity: 0.6;
  flex-shrink: 0;
}

.cover-tagline {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-weight: 300;
  font-size: 1.15rem;
  color: var(--grey-light);
  line-height: 1.7;
  max-width: 380px;
  border-left: 1px solid rgba(201,168,76,0.3);
  padding-left: 1.4rem;
}

.cover-right {
  position: relative;
  overflow: hidden;
}
.cover-photo-wrap {
  position: absolute;
  inset: 0;
  animation: fadeIn 1.2s ease 0.3s both;
}
.cover-photo-wrap img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(8%) contrast(1.05);
}
.cover-photo-wrap::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to right, rgba(10,14,26,0.55) 0%, rgba(10,14,26,0.1) 50%, rgba(10,14,26,0.35) 100%),
    linear-gradient(to bottom, transparent 60%, rgba(10,14,26,0.5) 100%);
}

/* ══════════════════════════════════════
   SECTION 2 — INTRODUCTION
══════════════════════════════════════ */
.intro-page {
  min-height: 100vh;
  background: var(--off-white);
  display: grid;
  grid-template-columns: 1fr 1.7fr;
  position: relative;
}

.intro-sidebar {
  background: var(--navy);
  padding: 80px 48px 80px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.intro-sidebar::before {
  content: '';
  position: absolute;
  bottom: -60px; right: -60px;
  width: 200px; height: 200px;
  border: 1px solid rgba(201,168,76,0.1);
  border-radius: 50%;
  pointer-events: none;
}

.intro-sidebar-photo {
  width: 120px; height: 120px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(201,168,76,0.4);
  margin-bottom: 2.5rem;
  box-shadow: 0 0 0 6px rgba(201,168,76,0.07);
}
.intro-sidebar-photo img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center top;
}

.intro-sidebar-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 2rem;
  font-weight: 400;
  color: var(--white);
  line-height: 1.15;
  margin-bottom: 0.5rem;
}
.intro-sidebar-role {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 2.5rem;
}

.sidebar-stat { margin-bottom: 2rem; }
.sidebar-stat-number {
  font-family: 'Cormorant Garamond', serif;
  font-size: 2.8rem;
  font-weight: 300;
  color: var(--gold-light);
  line-height: 1;
}
.sidebar-stat-label {
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--grey);
  margin-top: 0.3rem;
}

.intro-content {
  padding: 80px 80px 80px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.intro-bio { margin-top: 2.5rem; }
.intro-bio p {
  font-size: 1.0rem;
  line-height: 1.85;
  color: var(--charcoal);
  font-weight: 300;
  margin-bottom: 1.4rem;
}
.intro-bio p strong { font-weight: 500; color: var(--navy); }
.intro-bio p:last-child { margin-bottom: 0; }

/* ══════════════════════════════════════
   SECTION 3 — JOURNEY
══════════════════════════════════════ */
.journey-page {
  min-height: 100vh;
  background: var(--navy);
  padding: 80px;
  position: relative;
  overflow: hidden;
}
.journey-page::before {
  content: '';
  position: absolute;
  top: 0; right: 0;
  width: 400px; height: 400px;
  background: radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%);
  pointer-events: none;
}

.journey-header {
  text-align: center;
  margin-bottom: 64px;
}
.journey-header .page-heading { color: var(--white); }

.journey-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  margin-bottom: 56px;
}

.journey-card {
  background: var(--navy-light);
  padding: 36px 32px;
  border-top: 1px solid rgba(201,168,76,0.2);
  position: relative;
  transition: background 0.3s;
}
.journey-card:hover { background: rgba(201,168,76,0.04); }

.journey-card-icon { font-size: 1.4rem; margin-bottom: 1.2rem; opacity: 0.7; }
.journey-card-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.35rem;
  font-weight: 400;
  color: var(--white);
  margin-bottom: 0.8rem;
  line-height: 1.2;
}
.journey-card-desc {
  font-size: 0.8rem;
  line-height: 1.7;
  color: var(--grey);
  font-weight: 300;
}

.journey-orgs {
  border-top: 1px solid rgba(201,168,76,0.15);
  padding-top: 40px;
  display: flex;
  gap: 3rem;
  flex-wrap: wrap;
  align-items: center;
}
.journey-org-label {
  font-size: 0.55rem;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--gold);
  flex-shrink: 0;
}
.journey-org-list {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}
.journey-org-item {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.15rem;
  font-weight: 400;
  color: var(--grey-light);
  letter-spacing: 0.02em;
  position: relative;
  padding-left: 1rem;
}
.journey-org-item::before {
  content: '—';
  position: absolute;
  left: 0;
  color: var(--gold);
  font-size: 0.8rem;
  top: 0.15rem;
}

/* ══════════════════════════════════════
   SECTION 4 — EXPERTISE
══════════════════════════════════════ */
.expertise-page {
  min-height: 100vh;
  background: var(--off-white);
  padding: 80px;
  position: relative;
}

.expertise-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-bottom: 64px;
  align-items: end;
}
.expertise-intro {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--charcoal);
  font-weight: 300;
  margin-top: 1.5rem;
}

.expertise-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.expertise-item {
  background: var(--white);
  border: 1px solid rgba(10,14,26,0.08);
  padding: 32px 24px;
  position: relative;
  transition: transform 0.25s, box-shadow 0.25s;
  cursor: default;
}
.expertise-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(10,14,26,0.1);
}
.expertise-item::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, var(--gold), transparent);
  opacity: 0;
  transition: opacity 0.25s;
}
.expertise-item:hover::before { opacity: 1; }

.expertise-icon { font-size: 1.6rem; margin-bottom: 1.2rem; display: block; }
.expertise-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--navy);
  line-height: 1.2;
  margin-bottom: 0.6rem;
}
.expertise-desc { font-size: 0.75rem; line-height: 1.65; color: var(--grey); font-weight: 300; }

/* ══════════════════════════════════════
   SECTION 5 — SPEAKER THEMES
══════════════════════════════════════ */
.themes-page {
  min-height: 100vh;
  background: var(--navy-mid);
  display: grid;
  grid-template-columns: 380px 1fr;
  position: relative;
  overflow: hidden;
}

.themes-left {
  background: var(--navy);
  padding: 80px 48px 80px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-right: 1px solid rgba(201,168,76,0.1);
}
.themes-left .page-heading { color: var(--white); margin-bottom: 2rem; }
.themes-left p {
  font-size: 0.9rem;
  line-height: 1.8;
  color: var(--grey);
  font-weight: 300;
  margin-bottom: 3rem;
}

.themes-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 500;
  border: 1px solid rgba(201,168,76,0.3);
  padding: 0.9rem 1.6rem;
  cursor: pointer;
  transition: background 0.25s;
  text-decoration: none;
}
.themes-cta:hover { background: rgba(201,168,76,0.07); }

.themes-right {
  padding: 80px 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.theme-item {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 1.5rem;
  padding: 28px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  align-items: start;
  transition: padding-left 0.25s;
}
.theme-item:last-child { border-bottom: none; }
.theme-item:hover { padding-left: 8px; }

.theme-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.4rem;
  color: var(--gold);
  font-weight: 300;
  opacity: 0.5;
  line-height: 1;
  padding-top: 0.15rem;
}
.theme-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--white);
  line-height: 1.2;
  margin-bottom: 0.5rem;
}
.theme-sub { font-size: 0.78rem; line-height: 1.6; color: var(--grey); font-weight: 300; }

/* ══════════════════════════════════════
   SECTION 6 — PHILOSOPHY
══════════════════════════════════════ */
.philosophy-page {
  min-height: 60vh;
  background: var(--off-white);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px;
  position: relative;
  overflow: hidden;
}
.philosophy-page::before {
  content: '\201C';
  position: absolute;
  font-family: 'Cormorant Garamond', serif;
  font-size: 30rem;
  line-height: 1;
  color: rgba(10,14,26,0.04);
  top: -60px; left: 40px;
  pointer-events: none;
  user-select: none;
}

.philosophy-inner {
  max-width: 800px;
  text-align: center;
  position: relative;
  z-index: 1;
}
.philosophy-inner .gold-line { margin-bottom: 2.5rem; }

.philosophy-quote {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-weight: 300;
  font-size: clamp(1.6rem, 3vw, 2.6rem);
  line-height: 1.55;
  color: var(--navy);
  margin-bottom: 2.5rem;
}
.philosophy-quote strong { font-weight: 500; font-style: normal; color: var(--gold); }

.philosophy-attr {
  font-size: 0.65rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--grey);
}

/* ══════════════════════════════════════
   SECTION 7 — CLOSING
══════════════════════════════════════ */
.closing-page {
  min-height: 70vh;
  background: var(--navy);
  display: grid;
  grid-template-columns: 1fr 1fr;
  position: relative;
  overflow: hidden;
}

.closing-photo-col {
  position: relative;
  overflow: hidden;
}
.closing-photo-col img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(20%) brightness(0.75);
}
.closing-photo-col::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, transparent 40%, var(--navy) 100%);
}

.closing-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px 80px 80px 60px;
  position: relative;
  z-index: 2;
}

.closing-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(2.8rem, 4vw, 4rem);
  font-weight: 300;
  color: var(--white);
  line-height: 1.05;
  margin-bottom: 1.2rem;
}
.closing-name span {
  display: block;
  font-style: italic;
  color: var(--gold-light);
  font-size: 0.65em;
}

.closing-roles {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  margin-bottom: 3rem;
}
.closing-role {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--grey);
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}
.closing-role::before {
  content: '';
  width: 24px; height: 1px;
  background: var(--gold);
  opacity: 0.5;
  flex-shrink: 0;
}

.closing-cta-box {
  border: 1px solid rgba(201,168,76,0.25);
  padding: 28px 32px;
  position: relative;
}
.closing-cta-box::before {
  content: '';
  position: absolute;
  top: -1px; left: 0;
  width: 60px; height: 1px;
  background: var(--gold);
}
.closing-cta-text {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 1.2rem;
  color: var(--grey-light);
  line-height: 1.6;
  margin-bottom: 1.2rem;
}
.closing-cta-label {
  font-size: 0.6rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 500;
}

/* ─── FOOTER ─── */
.footer-strip {
  background: var(--navy);
  border-top: 1px solid rgba(201,168,76,0.15);
  padding: 20px 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-strip-name {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1rem;
  color: var(--grey);
  letter-spacing: 0.05em;
}
.footer-strip-tagline {
  font-size: 0.55rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--gold);
  opacity: 0.7;
}

/* ══════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════ */
@media (max-width: 1024px) {
  .site-nav { padding: 0 40px; }
  .nav-links, .nav-cta { display: none; }
  .nav-hamburger { display: flex; }

  .expertise-grid { grid-template-columns: repeat(2, 1fr); }
  .themes-page { grid-template-columns: 320px 1fr; }
}

@media (max-width: 900px) {
  .cover,
  .intro-page,
  .themes-page,
  .closing-page { grid-template-columns: 1fr; }

  .cover-right,
  .closing-photo-col { display: none; }

  .cover-left,
  .intro-content,
  .themes-left,
  .themes-right,
  .closing-content { padding: 60px 40px; }

  .journey-page,
  .expertise-page,
  .philosophy-page { padding: 60px 40px; }

  .journey-grid { grid-template-columns: 1fr 1fr; }
  .expertise-header { grid-template-columns: 1fr; }
  .footer-strip { padding: 20px 40px; flex-direction: column; gap: 0.5rem; text-align: center; }
}

@media (max-width: 600px) {
  .site-nav { padding: 0 24px; }
  .journey-grid,
  .expertise-grid { grid-template-columns: 1fr; }
  .cover-left,
  .intro-content,
  .themes-left,
  .themes-right,
  .closing-content { padding: 48px 24px; }
  .journey-page,
  .expertise-page,
  .philosophy-page { padding: 48px 24px; }
  .intro-page { grid-template-columns: 1fr; }
  .intro-sidebar { padding: 48px 24px; }
}
