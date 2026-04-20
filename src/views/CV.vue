<template>
  <div class="cv">
    <div class="noise"></div>
    <div class="glow glow--top"></div>

    <!-- Nav -->
    <nav class="nav">
      <button class="back-btn" @click="$router.push('/')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M19 12H5M12 5l-7 7 7 7"/>
        </svg>
        <span>Kembali</span>
      </button>
      <span class="nav-title">CV</span>
    </nav>

    <!-- Header -->
    <header class="cv-header">
      <div class="avatar">DAK</div>
      <div class="header-info">
        <p class="header-label">Curriculum Vitae</p>
        <h1 class="header-name">Dhava Akbar <em>Kusuma</em></h1>
        <p class="header-role">Project Manager Associate · Information Systems</p>
        <div class="header-contacts">
          <a href="mailto:dhavaakbar09@student.ub.ac.id" class="contact-chip">✉ dhavaakbar09@student.ub.ac.id</a>
          <a href="tel:+6282299223059" class="contact-chip">☎ +62 822 9922 3059</a>
          <span class="contact-chip">📍 Mojosari, Mojokerto</span>
        </div>
      </div>
    </header>

    <div class="accent-bar"></div>

    <!-- Body -->
    <div class="cv-content">

      <!-- Sidebar -->
      <aside class="sidebar">

        <section class="block">
          <h2 class="block-title">Tentang Saya</h2>
          <p class="about">
            Mahasiswa Sistem Informasi dengan pengalaman dalam perancangan sistem,
            pengembangan produk digital, dan data architecture. Mampu menerjemahkan
            kebutuhan bisnis ke dalam solusi teknis dan terbiasa bekerja dalam tim.
          </p>
        </section>

        <section class="block">
          <h2 class="block-title">Keahlian</h2>
          <div v-for="cat in skillCategories" :key="cat.name" class="skill-group">
            <p class="skill-cat">{{ cat.name }}</p>
            <div class="pills">
              <span v-for="s in cat.skills" :key="s" class="pill">{{ s }}</span>
            </div>
          </div>
        </section>

        <section class="block">
          <h2 class="block-title">Education</h2>
          <div class="edu-card">
            <div class="edu-badge">UB</div>
            <div class="edu-info">
              <p class="edu-school">Universitas Brawijaya</p>
              <p class="edu-degree">S1 Sistem Informasi</p>
              <p class="edu-meta">2023 – 2027 · IPK 3.50</p>
            </div>
          </div>
          <div class="edu-card">
            <div class="edu-badge">MY</div>
            <div class="edu-info">
              <p class="edu-school">UTHM Malaysia</p>
              <p class="edu-degree">Exchange Student</p>
              <p class="edu-meta">2024 – 2025</p>
            </div>
          </div>
        </section>

        <section class="block">
          <h2 class="block-title">Achievement</h2>
          <div class="achievement-card">
            <span>🏅</span>
            <p>Runner-Up Kejurprov Taekwondo Antar Pelajar Gresik (2022)</p>
          </div>
        </section>

      </aside>

      <!-- Main -->
      <main class="main">

        <section class="block">
          <h2 class="block-title">Organizational Experience</h2>
          <div class="tl-item">
            <div class="tl-left">
              <span class="tl-year">2025</span>
              <div class="tl-dot"></div>
              <div class="tl-line"></div>
            </div>
            <div class="tl-body">
              <h3 class="tl-title">Publication & External Affairs</h3>
              <p class="tl-org">Pemilwa Universitas Brawijaya · Okt – Des 2025</p>
              <p class="tl-desc">
                Mengelola strategi komunikasi publikasi, berkoordinasi dengan pihak eksternal,
                serta mengatur pembagian tugas tim untuk memastikan kelancaran kegiatan.
              </p>
            </div>
          </div>
        </section>

        <section class="block">
          <h2 class="block-title">Project Experience</h2>
          <div v-for="(p, i) in projects" :key="i" class="project-card">
            <div class="project-num">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="project-body">
              <h3 class="project-title">{{ p.title }}</h3>
              <p class="project-desc">{{ p.desc }}</p>
            </div>
          </div>
        </section>

      </main>
    </div>

    <!-- Footer -->
    <footer class="cv-footer">
      <span>Dhava Akbar Kusuma · {{ new Date().getFullYear() }}</span>
      <button class="footer-back" @click="$router.push('/')">← Home</button>
    </footer>
  </div>
</template>

<script setup lang="ts">
const skillCategories = [
  { name: 'Project Management', skills: ['Task Coordination', 'Timeline Planning', 'Progress Tracking', 'Agile / Scrum', 'Stakeholder Comm.'] },
  { name: 'System & Analysis', skills: ['UML', 'Use Case Diagram', 'Sequence Diagram', 'System Modeling'] },
  { name: 'Data & Architecture', skills: ['Data Flow Design', 'ETL', 'EDW', 'Data Modeling'] },
  { name: 'Tools & Languages', skills: ['Microsoft Office', 'Canva', 'Bahasa Indonesia', 'English (Int.)'] }
]

const projects = [
  {
    title: 'CariTeam – Team Building Platform',
    desc: 'Platform digital untuk membantu mahasiswa membentuk tim proyek dan kompetisi. Riset pasar, analisis kompetitor, skill-based matchmaking dan portfolio system.'
  },
  {
    title: 'Fitness & Health Management System',
    desc: 'Merancang sistem manajemen kebugaran dalam tim: analisis kebutuhan, UML diagram, dan pengujian fungsional end-to-end.'
  },
  {
    title: 'Sistem Monitoring Proyek JTE',
    desc: 'Desain dashboard UI dengan fokus konsistensi visual dan UX, serta implementasi front-end untuk menampilkan data proyek secara efektif.'
  }
]
</script>

<style>
/* GLOBAL — fix white edges */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #app {
  background: #050d1a !important;
  min-height: 100%;
  width: 100%;
  overflow-x: hidden;
}
</style>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,700;1,300;1,700&family=Outfit:wght@300;400;500&display=swap');

.cv {
  background: #050d1a;
  color: #e8eef8;
  min-height: 100dvh;
  font-family: 'Outfit', sans-serif;
  padding: 0 clamp(20px, 5vw, 64px);
  position: relative;
}

/* Noise */
.noise {
  position: fixed;
  inset: -50%;
  width: 200%;
  height: 200%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.025;
  pointer-events: none;
  z-index: 0;
}
.glow--top {
  position: fixed;
  width: clamp(250px, 40vw, 500px);
  height: clamp(250px, 40vw, 500px);
  background: radial-gradient(circle, #1a3a6618 0%, transparent 70%);
  top: -80px;
  right: -80px;
  pointer-events: none;
  z-index: 0;
  filter: blur(90px);
  border-radius: 50%;
}

/* Nav */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(18px, 3vh, 30px) 0;
  border-bottom: 1px solid #0a1628;
  position: relative;
  z-index: 10;
  animation: fadeDown 0.5s ease both;
}
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}
.back-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  color: #2d4a6a;
  font-family: 'Outfit', sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.2s;
  padding: 0;
}
.back-btn:hover { color: #7eb8f7; }
.back-btn svg { width: 14px; height: 14px; }
.nav-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 0.9rem;
  letter-spacing: 0.22em;
  color: #0f2040;
}

/* Header */
.cv-header {
  display: flex;
  gap: clamp(20px, 4vw, 40px);
  align-items: center;
  padding: clamp(28px, 5vh, 52px) 0 clamp(22px, 3.5vh, 36px);
  position: relative;
  z-index: 10;
  animation: fadeUp 0.7s 0.1s ease both;
  flex-wrap: wrap;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
.avatar {
  width: clamp(60px, 11vw, 86px);
  height: clamp(60px, 11vw, 86px);
  border-radius: 50%;
  background: linear-gradient(135deg, #1a3a6633, #1e4a8044);
  border: 1.5px solid #7eb8f733;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: clamp(1rem, 3vw, 1.35rem);
  color: #7eb8f7;
  flex-shrink: 0;
}
.header-info { flex: 1; min-width: 200px; }
.header-label {
  font-size: 0.63rem;
  text-transform: uppercase;
  letter-spacing: 0.22em;
  color: #7eb8f7;
  margin-bottom: 8px;
}
.header-name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: clamp(2rem, 5.5vw, 3.8rem);
  line-height: 1.05;
  margin-bottom: 10px;
  color: #e8eef8;
}
.header-name em { font-style: italic; color: #7eb8f7; }
.header-role {
  font-size: clamp(0.7rem, 1.8vw, 0.83rem);
  color: #2d4a6a;
  letter-spacing: 0.04em;
  font-weight: 300;
  margin-bottom: 14px;
}
.header-contacts { display: flex; flex-wrap: wrap; gap: 8px; }
.contact-chip {
  font-size: clamp(0.6rem, 1.5vw, 0.7rem);
  color: #1e3355;
  text-decoration: none;
  border: 1px solid #0d1e35;
  padding: 5px 10px;
  letter-spacing: 0.03em;
  transition: all 0.2s;
}
.contact-chip:hover { color: #7eb8f7; border-color: #7eb8f733; }

/* Accent bar */
.accent-bar {
  height: 1px;
  background: linear-gradient(90deg, #7eb8f744, #5b9bd522, transparent);
  position: relative;
  z-index: 10;
}

/* Layout */
.cv-content {
  display: grid;
  grid-template-columns: clamp(200px, 27%, 290px) 1fr;
  gap: 0;
  position: relative;
  z-index: 10;
  animation: fadeUp 0.7s 0.2s ease both;
}
.sidebar {
  padding: clamp(24px, 4vh, 40px) clamp(18px, 3vw, 32px) clamp(24px, 4vh, 40px) 0;
  border-right: 1px solid #0a1628;
}
.main {
  padding: clamp(24px, 4vh, 40px) 0 clamp(24px, 4vh, 40px) clamp(22px, 4vw, 44px);
}

/* Block */
.block { margin-bottom: clamp(28px, 5vh, 44px); }
.block-title {
  font-size: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.24em;
  color: #7eb8f7;
  margin-bottom: clamp(12px, 2.5vh, 18px);
  font-weight: 500;
}

/* About */
.about {
  font-size: clamp(0.74rem, 1.8vw, 0.82rem);
  color: #2d4a6a;
  line-height: 1.82;
  font-weight: 300;
}

/* Skills */
.skill-group { margin-bottom: 16px; }
.skill-cat {
  font-size: 0.66rem;
  color: #1e3355;
  letter-spacing: 0.07em;
  margin-bottom: 7px;
  font-weight: 400;
}
.pills { display: flex; flex-wrap: wrap; gap: 5px; }
.pill {
  font-size: 0.63rem;
  background: #0a1628;
  border: 1px solid #0f2040;
  color: #2d4a6a;
  padding: 3px 9px;
  letter-spacing: 0.03em;
  transition: all 0.2s;
  cursor: default;
}
.pill:hover { border-color: #7eb8f733; color: #7eb8f7; background: #7eb8f708; }

/* Education */
.edu-card { display: flex; gap: 12px; margin-bottom: 16px; align-items: flex-start; }
.edu-badge {
  width: 32px;
  height: 32px;
  background: #0a1628;
  border: 1px solid #0f2040;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.58rem;
  color: #1e3355;
  flex-shrink: 0;
  letter-spacing: 0.05em;
}
.edu-school { font-size: 0.82rem; color: #b8cde8; margin-bottom: 2px; font-weight: 500; }
.edu-degree { font-size: 0.72rem; color: #2d4a6a; margin-bottom: 2px; font-weight: 300; }
.edu-meta { font-size: 0.63rem; color: #1a2e4a; letter-spacing: 0.04em; }

/* Achievement */
.achievement-card {
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  background: #070f1e;
  border: 1px solid #0d1e35;
  border-left: 2px solid #7eb8f733;
}
.achievement-card p {
  font-size: clamp(0.7rem, 1.8vw, 0.77rem);
  color: #2d4a6a;
  line-height: 1.65;
  font-weight: 300;
}

/* Timeline */
.tl-item { display: flex; gap: 0; margin-bottom: 24px; }
.tl-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: clamp(36px, 6vw, 48px);
  flex-shrink: 0;
  padding-top: 3px;
}
.tl-year {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(0.88rem, 2vw, 1.05rem);
  color: #7eb8f7;
  font-weight: 700;
  margin-bottom: 6px;
}
.tl-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7eb8f7;
  box-shadow: 0 0 7px #7eb8f755;
  flex-shrink: 0;
}
.tl-line { flex: 1; width: 1px; background: #0d1e35; margin-top: 5px; }
.tl-body { padding-left: clamp(12px, 2vw, 20px); flex: 1; }
.tl-title { font-size: clamp(0.8rem, 2vw, 0.9rem); color: #c8d8ee; margin-bottom: 4px; font-weight: 500; }
.tl-org { font-size: clamp(0.66rem, 1.6vw, 0.74rem); color: #7eb8f7; margin-bottom: 10px; letter-spacing: 0.04em; }
.tl-desc { font-size: clamp(0.7rem, 1.8vw, 0.78rem); color: #1e3355; line-height: 1.78; font-weight: 300; }

/* Projects */
.project-card {
  display: flex;
  gap: clamp(14px, 3vw, 22px);
  margin-bottom: clamp(18px, 3.5vh, 26px);
  padding-bottom: clamp(18px, 3.5vh, 26px);
  border-bottom: 1px solid #080f1e;
  transition: all 0.2s;
}
.project-card:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
.project-card:hover .project-num { color: #7eb8f718; }
.project-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.7rem, 5vw, 2.3rem);
  font-weight: 900;
  color: #0a1628;
  line-height: 1;
  flex-shrink: 0;
  width: clamp(34px, 5vw, 46px);
  text-align: right;
  transition: color 0.3s;
}
.project-title { font-size: clamp(0.8rem, 2vw, 0.9rem); color: #b8cde8; margin-bottom: 7px; font-weight: 500; }
.project-desc { font-size: clamp(0.7rem, 1.8vw, 0.78rem); color: #1e3355; line-height: 1.78; font-weight: 300; }

/* Footer */
.cv-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(14px, 3vh, 22px) 0;
  border-top: 1px solid #080f1e;
  font-size: 0.65rem;
  color: #0f2040;
  letter-spacing: 0.07em;
  position: relative;
  z-index: 10;
  flex-wrap: wrap;
  gap: 8px;
}
.footer-back {
  background: none;
  border: none;
  color: #0f2040;
  font-family: 'Outfit', sans-serif;
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: color 0.2s;
  padding: 0;
}
.footer-back:hover { color: #7eb8f7; }

/* Mobile */
@media (max-width: 700px) {
  .cv-content { grid-template-columns: 1fr; }
  .sidebar { padding-right: 0; border-right: none; border-bottom: 1px solid #0a1628; padding-bottom: clamp(24px, 4vh, 36px); }
  .main { padding-left: 0; padding-top: clamp(24px, 4vh, 36px); }
}
@media (max-width: 400px) {
  .cv-header { flex-direction: column; align-items: flex-start; }
}
</style>