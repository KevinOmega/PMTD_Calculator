<template>
  <div id="app-shell">
    <header class="app-header">
      <div class="header-brand">
        <img src="/logo.jpeg" alt="Ejército de Bolivia" class="brand-logo" />
        <div class="brand-divider"></div>
        <span class="brand-title">PMTD — Línea del Tiempo</span>
        <span class="brand-version" v-if="version">v{{ version }}</span>
      </div>
      <nav class="header-nav">
        <button
          class="nav-btn"
          :class="{ active: vistaActiva === 'calculator' }"
          @click="vistaActiva = 'calculator'"
        >
          Calculadora
        </button>
        <button
          class="nav-btn nav-btn-manual"
          :class="{ active: vistaActiva === 'manual' }"
          @click="vistaActiva = 'manual'"
        >
          ? Manual
        </button>
      </nav>
    </header>

    <main class="app-main">
      <Calculator v-if="vistaActiva === 'calculator'" />
      <Manual v-else />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Calculator from './views/Calculator.vue'
import Manual from './views/Manual.vue'

const vistaActiva = ref('calculator')
const version = ref('')

onMounted(async () => {
  if (window.electronAPI) {
    version.value = await window.electronAPI.getVersion()
  }
})
</script>

<style>
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --white:       #FFFFFF;
  --off-white:   #F7F8FA;
  --blue-slate:  #2E4A6B;
  --blue-light:  #EBF0F7;
  --gold:        #C9A84C;
  --gold-light:  #FBF6E9;
  --text-dark:   #1A2333;
  --text-muted:  #6B7A90;
  --border:      #DDE3EC;
  --success:     #2D7A4F;
  --error:       #B03030;
}

html, body {
  height: 100%;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  font-size: 14px;
  color: var(--text-dark);
  background: var(--white);
  -webkit-font-smoothing: antialiased;
}

#app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 52px;
  background: var(--blue-slate);
  box-shadow: 0 2px 8px rgba(0,0,0,0.18);
  flex-shrink: 0;
  z-index: 10;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.brand-logo {
  height: 36px;
  width: 36px;
  object-fit: contain;
  border-radius: 50%;
  background: white;
  padding: 2px;
  flex-shrink: 0;
}

.brand-divider {
  width: 1px;
  height: 24px;
  background: rgba(255,255,255,0.2);
  flex-shrink: 0;
}

.brand-title {
  font-size: 15px;
  font-weight: 700;
  color: #FFFFFF;
  letter-spacing: 0.02em;
}

.brand-version {
  font-size: 11px;
  color: rgba(255,255,255,0.45);
  margin-left: 4px;
}

.header-nav {
  display: flex;
  gap: 6px;
}

.nav-btn {
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255,255,255,0.75);
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
}

.nav-btn:hover {
  background: rgba(255,255,255,0.1);
  color: #fff;
  border-color: rgba(255,255,255,0.4);
}

.nav-btn.active {
  background: rgba(255,255,255,0.18);
  color: #fff;
  border-color: rgba(255,255,255,0.5);
}

.nav-btn-manual {
  color: var(--gold);
  border-color: rgba(201,168,76,0.4);
}

.nav-btn-manual:hover, .nav-btn-manual.active {
  background: rgba(201,168,76,0.15);
  color: var(--gold);
  border-color: var(--gold);
}

.app-main {
  flex: 1;
  overflow-y: auto;
  background: var(--off-white);
}

/* Scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }
</style>
