<template>
  <div class="mission">
    <div class="scanline"></div>
    <div class="noise"></div>

    <!-- Top HUD -->
    <div class="hud-top">
      <span class="hud-text blink">● REC</span>
      <span class="hud-text">CLASSIFIED // EYES ONLY</span>
      <span class="hud-text">{{ time }}</span>
    </div>

    <!-- Corner brackets -->
    <div class="corner corner--tl"></div>
    <div class="corner corner--tr"></div>
    <div class="corner corner--bl"></div>
    <div class="corner corner--br"></div>

    <!-- STAMP overlay -->
    <div class="stamp" :class="{ 'stamp--in': showStamp }">CLASSIFIED</div>

    <!-- Main briefing content -->
    <div class="briefing" :class="{ 'briefing--visible': started }">

      <div class="brief-header" v-if="phase >= 1">
        <p class="brief-tag">// MISSION BRIEFING //</p>
        <p class="brief-tag">OPERATION: <em>PROFILE ACCESS</em></p>
      </div>

      <div class="file-block" v-if="phase >= 2">
        <div class="file-row">
          <span class="file-key">SUBJECT</span>
          <span class="file-val">{{ typed.name }}</span>
        </div>
        <div class="file-row">
          <span class="file-key">CODENAME</span>
          <span class="file-val">DAK-2026</span>
        </div>
        <div class="file-row">
          <span class="file-key">DESIGNATION</span>
          <span class="file-val">PROJECT MANAGER ASSOCIATE</span>
        </div>
        <div class="file-row">
          <span class="file-key">AFFILIATION</span>
          <span class="file-val">UNIVERSITAS BRAWIJAYA</span>
        </div>
        <div class="file-row">
          <span class="file-key">CLEARANCE</span>
          <span class="file-val green">LEVEL 3 — AUTHORIZED</span>
        </div>
        <div class="file-row">
          <span class="file-key">THREAT LVL</span>
          <span class="file-val yellow">HIGHLY COMPETENT</span>
        </div>
      </div>

      <div class="radar-block" v-if="phase >= 3">
        <p class="radar-label">// CAPABILITY ASSESSMENT //</p>
        <div class="radar-items">
          <div v-for="skill in skills" :key="skill.name" class="radar-row">
            <span class="radar-name">{{ skill.name }}</span>
            <div class="radar-bar">
              <div class="radar-fill" :style="{ width: phase >= 3 ? skill.pct + '%' : '0%' }"></div>
            </div>
            <span class="radar-pct">{{ skill.pct }}%</span>
          </div>
        </div>
      </div>

      <div class="objective" v-if="phase >= 4">
        <p class="objective-label">// MISSION OBJECTIVE //</p>
        <p class="objective-text">{{ typed.objective }}</p>
      </div>

      <div class="progress-block" v-if="phase >= 2">
        <div class="progress-label">
          <span>DECRYPTING FULL DOSSIER</span>
          <span>{{ progressVal }}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: progressVal + '%' }"></div>
        </div>
      </div>

      <div class="action-row" v-if="phase >= 2">
        <button class="access-btn" v-if="phase >= 5" @click="$router.push('/landing')">
          <span class="access-icon">▶</span>
          ACCESS FULL DOSSIER
          <span class="access-ping"></span>
        </button>
        <button class="skip-btn" v-if="phase < 5" @click="skipAll">SKIP BRIEFING →</button>
      </div>

    </div>

    <!-- Idle (before start) -->
    <div class="idle" v-if="!started">
      <p class="idle-title">SECURE CONNECTION ESTABLISHED</p>
      <p class="idle-sub">Incoming encrypted transmission...</p>
      <button class="start-btn" @click="startBriefing">
        <span>INITIATE BRIEFING</span>
        <span class="start-ping"></span>
      </button>
    </div>

    <!-- Bottom HUD -->
    <div class="hud-bottom">
      <span class="hud-text">LAT: -7.4478 · LON: 112.4373</span>
      <span class="hud-text">SECURE CHANNEL · AES-256</span>
      <span class="hud-text">SYS NOMINAL</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const started = ref(false)
const phase = ref(0)
const showStamp = ref(false)
const progressVal = ref(0)
const time = ref('')
const typed = ref({ name: '', objective: '' })

const skills = [
  { name: 'PROJECT MGMT',     pct: 88 },
  { name: 'SYSTEM ANALYSIS',  pct: 82 },
  { name: 'DATA ARCHITECTURE',pct: 75 },
  { name: 'STAKEHOLDER COMM', pct: 85 },
  { name: 'AGILE / SCRUM',    pct: 80 },
]

let clockInterval: ReturnType<typeof setInterval>

function updateClock() {
  time.value = new Date().toTimeString().slice(0, 8)
}

function delay(ms: number) {
  return new Promise(res => setTimeout(res, ms))
}

async function typeText(target: 'name' | 'objective', text: string, speed = 40) {
  typed.value[target] = ''
  for (const char of text) {
    typed.value[target] += char
    await delay(speed)
  }
}

function animateProgress(to: number, duration = 1200) {
  const start = progressVal.value
  const startTime = Date.now()
  return new Promise<void>(res => {
    const tick = () => {
      const t = Math.min((Date.now() - startTime) / duration, 1)
      progressVal.value = Math.round(start + (to - start) * t)
      if (t < 1) requestAnimationFrame(tick)
      else res()
    }
    requestAnimationFrame(tick)
  })
}

async function startBriefing() {
  started.value = true
  await delay(200)
  showStamp.value = true
  await delay(800)
  showStamp.value = false
  await delay(300)

  phase.value = 1
  await delay(600)

  phase.value = 2
  await typeText('name', 'DHAVA AKBAR KUSUMA', 55)
  await animateProgress(38, 900)
  await delay(400)

  phase.value = 3
  await animateProgress(65, 1000)
  await delay(1400)

  phase.value = 4
  await typeText('objective', 'Assess subject credentials and determine suitability for high-value project assignments. Review full operational history before granting access.', 22)
  await animateProgress(92, 800)
  await delay(500)

  await animateProgress(100, 400)
  await delay(200)
  phase.value = 5
}

function skipAll() {
  phase.value = 5
  progressVal.value = 100
  typed.value.name = 'DHAVA AKBAR KUSUMA'
  typed.value.objective = 'Assess subject credentials and determine suitability for high-value project assignments. Review full operational history before granting access.'
}

onMounted(() => {
  updateClock()
  clockInterval = setInterval(updateClock, 1000)
})
onUnmounted(() => clearInterval(clockInterval))
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

.mission {
  background: #020c06;
  color: #00ff88;
  min-height: 100dvh;
  font-family: 'Share Tech Mono', monospace;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: clamp(52px, 9vh, 88px) clamp(20px, 5vw, 60px);
}

.scanline {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 2px,
    rgba(0,255,80,0.013) 2px, rgba(0,255,80,0.013) 4px
  );
  pointer-events: none;
  z-index: 50;
}

.noise {
  position: fixed;
  inset: -50%;
  width: 200%;
  height: 200%;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 1;
  animation: noiseShift 0.5s steps(2) infinite;
}
@keyframes noiseShift {
  0%   { transform: translate(0,0); }
  25%  { transform: translate(-2px,1px); }
  50%  { transform: translate(1px,-2px); }
  75%  { transform: translate(2px,1px); }
  100% { transform: translate(0,0); }
}

.hud-top, .hud-bottom {
  position: fixed;
  left: 0; right: 0;
  display: flex;
  justify-content: space-between;
  padding: 10px clamp(16px,4vw,40px);
  font-size: clamp(0.52rem,1.3vw,0.63rem);
  letter-spacing: 0.12em;
  color: #00ff8855;
  z-index: 20;
  background: #020c06dd;
}
.hud-top { top: 0; border-bottom: 1px solid #00ff8812; }
.hud-bottom { bottom: 0; border-top: 1px solid #00ff8812; }

.blink { animation: blinkAnim 1s step-end infinite; }
@keyframes blinkAnim {
  0%,100% { opacity:1; } 50% { opacity:0; }
}

.corner {
  position: fixed;
  width: 24px; height: 24px;
  z-index: 20; pointer-events: none;
}
.corner--tl { top:36px; left:16px; border-top:1.5px solid #00ff8888; border-left:1.5px solid #00ff8888; }
.corner--tr { top:36px; right:16px; border-top:1.5px solid #00ff8888; border-right:1.5px solid #00ff8888; }
.corner--bl { bottom:36px; left:16px; border-bottom:1.5px solid #00ff8888; border-left:1.5px solid #00ff8888; }
.corner--br { bottom:36px; right:16px; border-bottom:1.5px solid #00ff8888; border-right:1.5px solid #00ff8888; }

/* Stamp */
.stamp {
  position: fixed;
  top: 50%; left: 50%;
  transform: translate(-50%,-50%) rotate(-18deg) scale(0.5);
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  font-size: clamp(2.8rem,9vw,5.5rem);
  letter-spacing: 0.28em;
  color: transparent;
  border: 3px solid #ff333388;
  padding: 6px 20px;
  opacity: 0;
  transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
  pointer-events: none;
  z-index: 60;
  white-space: nowrap;
  -webkit-text-stroke: 2px #ff333366;
}
.stamp--in {
  opacity: 1;
  transform: translate(-50%,-50%) rotate(-18deg) scale(1);
}

/* Briefing */
.briefing {
  width: 100%;
  max-width: 660px;
  display: flex;
  flex-direction: column;
  gap: clamp(14px,2.8vh,22px);
  opacity: 0;
  transition: opacity 0.4s;
  position: relative;
  z-index: 10;
}
.briefing--visible { opacity: 1; }

.brief-header { animation: glitchIn 0.4s ease both; }
.brief-tag {
  font-size: clamp(0.6rem,1.5vw,0.72rem);
  color: #00ff8866;
  letter-spacing: 0.2em;
  line-height: 1.9;
}
.brief-tag em { color: #00ff88; font-style: normal; }

.file-block {
  border: 1px solid #00ff8820;
  border-left: 2px solid #00ff8866;
  padding: clamp(12px,2.5vh,18px) clamp(14px,3vw,22px);
  display: flex;
  flex-direction: column;
  gap: 9px;
  background: #00ff880a;
  animation: glitchIn 0.4s ease both;
}
.file-row {
  display: flex;
  gap: clamp(12px,3vw,28px);
  align-items: baseline;
  flex-wrap: wrap;
}
.file-key {
  font-size: clamp(0.55rem,1.3vw,0.63rem);
  color: #00ff8844;
  letter-spacing: 0.13em;
  min-width: clamp(80px,18vw,125px);
  flex-shrink: 0;
}
.file-val {
  font-size: clamp(0.65rem,1.7vw,0.78rem);
  color: #00ff88bb;
  letter-spacing: 0.05em;
}
.file-val.green { color: #00ff88; text-shadow: 0 0 8px #00ff8844; }
.file-val.yellow { color: #ffcc00; text-shadow: 0 0 8px #ffcc0033; }

.radar-block { display:flex; flex-direction:column; gap:9px; animation: glitchIn 0.4s ease both; }
.radar-label {
  font-size: clamp(0.55rem,1.3vw,0.63rem);
  color: #00ff8840;
  letter-spacing: 0.18em;
  margin-bottom: 2px;
}
.radar-row { display:flex; align-items:center; gap:clamp(8px,2vw,14px); }
.radar-name {
  font-size: clamp(0.55rem,1.3vw,0.63rem);
  color: #00ff8860;
  letter-spacing: 0.06em;
  min-width: clamp(105px,20vw,155px);
  flex-shrink: 0;
}
.radar-bar {
  flex: 1; height: 2px;
  background: #00ff8810;
  overflow: hidden;
}
.radar-fill {
  height: 100%;
  background: linear-gradient(90deg, #00cc66, #00ff88);
  box-shadow: 0 0 5px #00ff8844;
  transition: width 1.3s cubic-bezier(0.16,1,0.3,1);
}
.radar-pct {
  font-size: clamp(0.52rem,1.3vw,0.6rem);
  color: #00ff8844;
  min-width: 30px;
  text-align: right;
}

.objective { animation: glitchIn 0.4s ease both; }
.objective-label {
  font-size: clamp(0.55rem,1.3vw,0.63rem);
  color: #00ff8840;
  letter-spacing: 0.18em;
  margin-bottom: 7px;
}
.objective-text {
  font-size: clamp(0.66rem,1.7vw,0.78rem);
  color: #00ff8877;
  line-height: 1.9;
  letter-spacing: 0.03em;
}

.progress-block { display:flex; flex-direction:column; gap:5px; }
.progress-label {
  display:flex; justify-content:space-between;
  font-size: clamp(0.52rem,1.3vw,0.6rem);
  color: #00ff8844;
  letter-spacing: 0.12em;
}
.progress-track { height:2px; background:#00ff8810; overflow:hidden; }
.progress-fill {
  height: 100%;
  background: #00ff88;
  box-shadow: 0 0 8px #00ff88;
  transition: width 0.12s linear;
}

.action-row { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; }

.access-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: #00ff8810;
  border: 1px solid #00ff8855;
  color: #00ff88;
  font-family: 'Share Tech Mono', monospace;
  font-size: clamp(0.68rem,1.8vw,0.82rem);
  letter-spacing: 0.18em;
  cursor: pointer;
  padding: clamp(11px,2vh,15px) clamp(18px,4vw,32px);
  overflow: hidden;
  transition: all 0.3s;
}
.access-btn:hover {
  background: #00ff8820;
  border-color: #00ff88;
  box-shadow: 0 0 22px #00ff8828, inset 0 0 18px #00ff8806;
}
.access-icon { font-size: 0.7em; }
.access-ping {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, #00ff8812, transparent);
  animation: sweep 2s linear infinite;
}
@keyframes sweep {
  from { transform: translateX(-100%); }
  to   { transform: translateX(200%); }
}

.skip-btn {
  background: none; border: none;
  color: #00ff8830;
  font-family: 'Share Tech Mono', monospace;
  font-size: clamp(0.55rem,1.3vw,0.63rem);
  letter-spacing: 0.12em;
  cursor: pointer;
  transition: color 0.2s;
  padding: 0;
}
.skip-btn:hover { color: #00ff8866; }

/* Idle */
.idle {
  display: flex; flex-direction: column;
  align-items: center; gap: clamp(16px,3vh,28px);
  position: relative; z-index: 10;
  animation: glitchIn 0.6s ease both;
}
.idle-title {
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  font-size: clamp(1.1rem,3.5vw,1.9rem);
  letter-spacing: 0.2em;
  color: #00ff88;
  text-shadow: 0 0 20px #00ff8844;
  text-align: center;
}
.idle-sub {
  font-size: clamp(0.6rem,1.5vw,0.72rem);
  color: #00ff8844;
  letter-spacing: 0.14em;
  animation: blinkAnim 1.8s step-end infinite;
}
.start-btn {
  position: relative;
  display: inline-flex; align-items: center; gap: 12px;
  background: transparent;
  border: 1px solid #00ff8855;
  color: #00ff88;
  font-family: 'Share Tech Mono', monospace;
  font-size: clamp(0.68rem,1.8vw,0.82rem);
  letter-spacing: 0.2em;
  cursor: pointer;
  padding: clamp(13px,2.5vh,17px) clamp(26px,6vw,44px);
  overflow: hidden;
  transition: all 0.3s;
}
.start-btn:hover {
  background: #00ff8810;
  border-color: #00ff88;
  box-shadow: 0 0 28px #00ff8828;
}
.start-ping {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, #00ff8812, transparent);
  animation: sweep 1.8s linear infinite;
}

@keyframes glitchIn {
  0%   { opacity:0; transform:translateX(-5px); filter:brightness(2); }
  30%  { opacity:1; transform:translateX(2px); }
  60%  { transform:translateX(-1px); }
  100% { opacity:1; transform:translateX(0); filter:brightness(1); }
}

@media (max-width: 480px) {
  .hud-bottom span:last-child { display: none; }
  .corner { width: 16px; height: 16px; }
  .file-key { min-width: 78px; }
  .radar-name { min-width: 95px; }
}
</style>