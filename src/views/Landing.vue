<template>
  <div class="landing">

    <!-- Curtain -->
    <div class="curtain" :class="{ 'curtain--out': curtainOut }">
      <span class="curtain-monogram">DAK</span>
    </div>

    <div class="noise"></div>
    <div class="glow glow--1"></div>
    <div class="glow glow--2"></div>

    <!-- Nav -->
    <nav class="nav">
      <span class="nav-logo">DAK</span>
      <div class="nav-status">
        <span class="status-dot"></span>
        <span class="status-text">Open to work</span>
      </div>
    </nav>

    <!-- Hero -->
    <section class="hero">

      <div class="hero-eyebrow">
        <span class="eyebrow-line"></span>
        <span class="eyebrow-text">Portfolio · 2026</span>
      </div>

      <div class="hero-center">
        <h1 class="hero-name">
          <span class="word w1">Dhava</span>
          <span class="word w2">Akbar</span>
          <span class="word w3">Kusuma<em>.</em></span>
        </h1>

        <div class="hero-sub-row">
          <div class="hero-sub-left">
            <p class="hero-role">Project Manager Associate</p>
            <p class="hero-uni">Universitas Brawijaya · Sistem Informasi</p>
          </div>
          <div class="hero-sub-right">
            <p class="hero-detail">📍 Mojosari, Mojokerto</p>
            <p class="hero-detail">IPK 3.50 / 4.00</p>
          </div>
        </div>
      </div>

      <button class="cta" @click="$router.push('/cv')">
        <span class="cta-text">Lihat CV Lengkap</span>
        <span class="cta-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </button>

    </section>

    <!-- Footer -->
    <footer class="footer">
      <a href="mailto:dhavaakbar09@student.ub.ac.id" class="footer-link">✉ dhavaakbar09@student.ub.ac.id</a>
      <span class="footer-sep">·</span>
      <a href="tel:+6282299223059" class="footer-link">☎ +62 822 9922 3059</a>
    </footer>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
const curtainOut = ref(false)
onMounted(() => {
  setTimeout(() => { curtainOut.value = true }, 600)
})
</script>

<style>
/* ── GLOBAL: Fix white edges from browser default ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #app {
  background: #050d1a !important;
  min-height: 100%;
  width: 100%;
}
body { overflow-x: hidden; }
</style>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,700;1,300;1,700&family=Outfit:wght@300;400;500&display=swap');

/* ── Palette (Navy) ──
   --bg:      #050d1a   deep navy
   --bg2:     #0a1628   card/surface
   --border:  #0f2040   subtle borders
   --fg:      #e8eef8   soft white-blue
   --muted:   #3d5a80   muted blue
   --accent:  #7eb8f7   sky blue highlight
   --gold:    #5b9bd5   steel blue (replaces gold)
*/

.landing {
  background: #050d1a;
  color: #e8eef8;
  min-height: 100dvh;
  font-family: 'Outfit', sans-serif;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  padding: 0 clamp(24px, 6vw, 72px);
}

/* Curtain */
.curtain {
  position: fixed;
  inset: 0;
  background: #050d1a;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.9s cubic-bezier(0.76, 0, 0.24, 1);
}
.curtain--out { transform: translateY(-100%); }
.curtain-monogram {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3rem, 10vw, 7rem);
  font-weight: 700;
  color: #7eb8f7;
  letter-spacing: 0.25em;
  animation: monoPulse 0.6s ease both;
}
@keyframes monoPulse {
  0%   { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
}

/* Noise */
.noise {
  position: fixed;
  inset: -50%;
  width: 200%;
  height: 200%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.03;
  pointer-events: none;
  z-index: 1;
}

/* Glow */
.glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(110px);
}
.glow--1 {
  width: clamp(300px, 55vw, 650px);
  height: clamp(300px, 55vw, 650px);
  background: radial-gradient(circle, #1a3a6622 0%, transparent 70%);
  top: -120px;
  left: -80px;
  animation: glowDrift1 14s ease-in-out infinite alternate;
}
.glow--2 {
  width: clamp(200px, 40vw, 500px);
  height: clamp(200px, 40vw, 500px);
  background: radial-gradient(circle, #0d2a5018 0%, transparent 70%);
  bottom: -60px;
  right: -80px;
  animation: glowDrift2 18s ease-in-out infinite alternate;
}
@keyframes glowDrift1 {
  from { transform: translate(0, 0); }
  to   { transform: translate(50px, 35px); }
}
@keyframes glowDrift2 {
  from { transform: translate(0, 0); }
  to   { transform: translate(-35px, -50px); }
}

/* Nav */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: clamp(20px, 4vh, 36px) 0;
  position: relative;
  z-index: 10;
  opacity: 0;
  animation: fadeDown 0.6s 1.3s ease both;
}
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-10px); }
  to   { opacity: 1; transform: translateY(0); }
}
.nav-logo {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: 0.14em;
  color: #7eb8f7;
}
.nav-status { display: flex; align-items: center; gap: 8px; }
.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px #4ade8077;
  animation: blink 2.4s infinite;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.3; }
}
.status-text {
  font-size: 0.7rem;
  color: #2d4a6a;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* Hero */
.hero {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(20px, 4vh, 40px);
  position: relative;
  z-index: 10;
  padding: clamp(16px, 4vh, 48px) 0;
}

/* Eyebrow */
.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  opacity: 0;
  animation: fadeUp 0.6s 1.4s ease both;
}
.eyebrow-line {
  display: block;
  width: clamp(28px, 5vw, 54px);
  height: 1px;
  background: #7eb8f7;
}
.eyebrow-text {
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #7eb8f7;
  font-weight: 400;
}

/* Name */
.hero-name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 700;
  line-height: 0.88;
  display: flex;
  flex-direction: column;
}
.word {
  display: block;
  font-size: clamp(3.6rem, 13vw, 11rem);
  opacity: 0;
  animation: wordReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.w1 { animation-delay: 1.5s; color: #e8eef8; }
.w2 { animation-delay: 1.65s; color: transparent; -webkit-text-stroke: 1px #1e3a5f; }
.w3 { animation-delay: 1.8s; color: #e8eef8; }
.w3 em { font-style: italic; color: #7eb8f7; -webkit-text-stroke: 0; }

@keyframes wordReveal {
  from { opacity: 0; transform: translateY(56px) skewY(3deg); }
  to   { opacity: 1; transform: translateY(0) skewY(0deg); }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Sub row */
.hero-sub-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  padding-top: clamp(12px, 2vh, 20px);
  border-top: 1px solid #0d1e35;
  opacity: 0;
  animation: fadeUp 0.6s 2.1s ease both;
  flex-wrap: wrap;
}
.hero-role {
  font-size: clamp(0.7rem, 2vw, 0.88rem);
  color: #7eb8f7;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  font-weight: 400;
  margin-bottom: 5px;
}
.hero-uni {
  font-size: clamp(0.68rem, 1.8vw, 0.8rem);
  color: #2d4a6a;
  font-weight: 300;
}
.hero-sub-right { text-align: right; }
.hero-detail {
  font-size: clamp(0.66rem, 1.8vw, 0.78rem);
  color: #1e3355;
  font-weight: 300;
  line-height: 1.75;
}

/* CTA */
.cta {
  display: inline-flex;
  align-items: center;
  background: none;
  border: 1px solid #0f2040;
  color: #e8eef8;
  font-family: 'Outfit', sans-serif;
  font-size: clamp(0.7rem, 2vw, 0.85rem);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  padding: 0;
  align-self: flex-start;
  overflow: hidden;
  transition: border-color 0.3s;
  opacity: 0;
  animation: fadeUp 0.6s 2.3s ease both;
}
.cta:hover { border-color: #7eb8f744; }
.cta-text {
  padding: clamp(12px, 2vh, 16px) clamp(20px, 4vw, 32px);
  transition: background 0.3s, color 0.3s;
}
.cta:hover .cta-text { background: #7eb8f7; color: #050d1a; }
.cta-arrow {
  padding: clamp(12px, 2vh, 16px) clamp(14px, 2.5vw, 20px);
  border-left: 1px solid #0f2040;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}
.cta:hover .cta-arrow { background: #5b9bd5; border-color: transparent; }
.cta-arrow svg {
  width: 16px;
  height: 16px;
  transition: transform 0.3s;
}
.cta:hover .cta-arrow svg { transform: translateX(3px); }

/* Footer */
.footer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: clamp(16px, 3vh, 28px) 0;
  border-top: 1px solid #0a1628;
  position: relative;
  z-index: 10;
  flex-wrap: wrap;
  opacity: 0;
  animation: fadeUp 0.6s 2.5s ease both;
}
.footer-link {
  font-size: clamp(0.64rem, 1.7vw, 0.74rem);
  color: #1e3355;
  text-decoration: none;
  letter-spacing: 0.04em;
  transition: color 0.2s;
}
.footer-link:hover { color: #7eb8f7; }
.footer-sep { color: #0f1e33; }

/* Mobile */
@media (max-width: 480px) {
  .hero-sub-right { display: none; }
  .footer-sep { display: none; }
  .footer { flex-direction: column; align-items: flex-start; gap: 8px; }
  .w2 { -webkit-text-stroke: 0.5px #1e3a5f; }
}
</style>