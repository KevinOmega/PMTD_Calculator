<template>
  <div class="calc-layout">
    <div class="calc-container">

      <!-- COLUMNA IZQUIERDA -->
      <section class="col-left">
        <div class="card">
          <h2 class="card-title">Datos Operativos</h2>

          <div class="tiempo-grupo">
            <span class="tiempo-label">Recepción de la OGO del Escalón Superior</span>
            <div class="tiempo-inputs">
              <div class="dia-input-group">
                <span class="dia-d">D</span>
                <input type="number" v-model.number="recepcion.dia" class="input-dia" placeholder="−1" />
              </div>
              <input v-model="recepcion.hora" type="time" class="input-hora" />
            </div>
          </div>

          <div class="tiempo-grupo">
            <span class="tiempo-label">Inicio de la Operación</span>
            <div class="tiempo-inputs">
              <div class="dia-input-group">
                <span class="dia-d">D</span>
                <input type="number" v-model.number="inicioOp.dia" class="input-dia" placeholder="+1" />
              </div>
              <input v-model="inicioOp.hora" type="time" class="input-hora" />
            </div>
          </div>

          <div class="tiempo-grupo">
            <span class="tiempo-label">Fin de la Operación</span>
            <div class="tiempo-inputs">
              <div class="dia-input-group">
                <span class="dia-d">D</span>
                <input type="number" v-model.number="finOp.dia" class="input-dia" placeholder="+1" />
              </div>
              <input v-model="finOp.hora" type="time" class="input-hora" />
            </div>
          </div>

          <div class="tipo-planeamiento">
            <span class="tipo-label">Tipo de Planeamiento</span>
            <div class="tipo-opciones">
              <label class="tipo-radio" :class="{ selected: tipo === 'SUCESIVO' }">
                <input type="radio" v-model="tipo" value="SUCESIVO" />
                Sucesivo
              </label>
              <label class="tipo-radio" :class="{ selected: tipo === 'SIMULTANEO' }">
                <input type="radio" v-model="tipo" value="SIMULTANEO" />
                Simultáneo
              </label>
              <label class="tipo-radio" :class="{ selected: tipo === 'PARALELO' }">
                <input type="radio" v-model="tipo" value="PARALELO" />
                Paralelo
              </label>
            </div>

            <!-- Descripción breve del tipo seleccionado -->
            <div class="tipo-desc">
              <span v-if="tipo === 'SUCESIVO'">El superior completa su PMTD y emite la orden completa. Los subordinados empiezan desde cero al recibirla.</span>
              <span v-else-if="tipo === 'SIMULTANEO'">Al terminar el PICB, el superior emite la Ord Prep N°1. Los subordinados inician su propio PICB con un desfase de una fase.</span>
              <span v-else>Ambos escalones planean desde t=0. El superior comparte su intención inicial de inmediato.</span>
            </div>
          </div>
        </div>

        <div v-if="errorMsg" class="error-banner">
          <span class="error-icon">⚠</span> {{ errorMsg }}
        </div>

        <button class="btn-calcular" @click="calcular">CALCULAR</button>
      </section>

      <!-- COLUMNA DERECHA -->
      <section class="col-right">
        <div v-if="!resultados" class="resultados-placeholder">
          <div class="placeholder-icon">◈</div>
          <p>Complete los datos y presione <strong>CALCULAR</strong> para obtener la línea del tiempo.</p>
        </div>

        <template v-else>
          <div class="resultados-wrapper">

            <!-- SECCIÓN I -->
            <div class="card result-card">
              <h2 class="card-title">I. Plazos del Tiempo para la Operación</h2>
              <div class="tipo-badge">Planeamiento {{ tipoLabel }}</div>

              <div class="metricas-grid">
                <div class="metrica">
                  <span class="metrica-valor">
                    <template v-if="resultados.totalDisponible.dias > 0">{{ resultados.totalDisponible.dias }}<small>d</small> </template>{{ resultados.totalDisponible.horas }}<small>h</small> {{ String(resultados.totalDisponible.minutos).padStart(2,'0') }}<small>m</small>
                  </span>
                  <span class="metrica-label">Tiempo Total Disponible</span>
                </div>
                <div class="metrica">
                  <span class="metrica-valor">
                    <template v-if="resultados.ejecucion.dias > 0">{{ resultados.ejecucion.dias }}<small>d</small> </template>{{ resultados.ejecucion.horas }}<small>h</small> {{ String(resultados.ejecucion.minutos).padStart(2,'0') }}<small>m</small>
                  </span>
                  <span class="metrica-label">Tiempo de Ejecución</span>
                </div>
                <div class="metrica">
                  <span class="metrica-valor">
                    <template v-if="resultados.disponible.dias > 0">{{ resultados.disponible.dias }}<small>d</small> </template>{{ resultados.disponible.horas }}<small>h</small> {{ String(resultados.disponible.minutos).padStart(2,'0') }}<small>m</small>
                  </span>
                  <span class="metrica-label">Tiempo Disponible</span>
                </div>
                <div class="metrica metrica-blue">
                  <span class="metrica-valor">
                    <template v-if="resultados.planeamiento.dias > 0">{{ resultados.planeamiento.dias }}<small>d</small> </template>{{ resultados.planeamiento.horas }}<small>h</small> {{ String(resultados.planeamiento.minutos).padStart(2,'0') }}<small>m</small>
                  </span>
                  <span class="metrica-label">Planeamiento Escalón Sup. (1/3)</span>
                </div>
                <div class="metrica metrica-gold">
                  <span class="metrica-valor">
                    <template v-if="resultados.subordinadas.dias > 0">{{ resultados.subordinadas.dias }}<small>d</small> </template>{{ resultados.subordinadas.horas }}<small>h</small> {{ String(resultados.subordinadas.minutos).padStart(2,'0') }}<small>m</small>
                  </span>
                  <span class="metrica-label">{{ resultados.etiquetaSubordinadas }}</span>
                </div>
              </div>

              <div class="imparticion-row">
                <span class="imparticion-label">{{ resultados.etiquetaImparticion }}:</span>
                <span class="imparticion-valor">{{ resultados.imparticion }}</span>
              </div>
            </div>

            <!-- SECCIÓN II -->
            <div class="card result-card">
              <h2 class="card-title">II. Administración del Tiempo de Planeamiento — Escalón Superior</h2>

              <table class="fases-tabla">
                <thead>
                  <tr>
                    <th>Fase</th>
                    <th class="col-pct">%</th>
                    <th class="col-tiempo">Tiempo Asignado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="f in resultados.fases" :key="f.nombre">
                    <td>
                      <span class="fase-dot" :style="{ background: f.color }"></span>
                      {{ f.nombre }}
                    </td>
                    <td class="text-center">{{ Math.round(f.porcentaje * 100) }}%</td>
                    <td class="text-center tiempo-cell">
                      {{ f.horas }} Hrs. {{ String(f.minutos).padStart(2,'0') }} Min.
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="total-row">
                    <td><strong>TOTAL</strong></td>
                    <td class="text-center"><strong>100%</strong></td>
                    <td class="text-center tiempo-cell"><strong>{{ resultados.planeamiento.texto }}</strong></td>
                  </tr>
                </tfoot>
              </table>

              <!-- Barra visual -->
              <div class="barra-fases">
                <div
                  v-for="f in resultados.fases"
                  :key="f.nombre"
                  class="barra-segmento"
                  :style="{ width: (f.porcentaje * 100) + '%', background: f.color }"
                  :title="`${f.nombre}: ${f.horas} Hrs. ${String(f.minutos).padStart(2,'0')} Min.`"
                >
                  <span v-if="f.porcentaje >= 0.1" class="barra-label">
                    {{ Math.round(f.porcentaje * 100) }}%
                  </span>
                </div>
              </div>

              <div class="barra-leyenda">
                <div v-for="f in resultados.fases" :key="f.nombre + '-ley'" class="leyenda-item">
                  <span class="leyenda-dot" :style="{ background: f.color }"></span>
                  <span class="leyenda-texto">{{ f.nombre.replace(' (PICB)', '') }}</span>
                </div>
              </div>
            </div>

            <button class="btn-exportar" @click="exportar" :disabled="exportando">
              <span class="export-icon">📄</span>
              {{ exportando ? 'GENERANDO...' : 'EXPORTAR A WORD' }}
            </button>

            <div v-if="exportMsg" class="export-msg" :class="exportMsgTipo">
              {{ exportMsg }}
            </div>
          </div>
        </template>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { calcularPMTD } from '../utils/pmtdCalculator.js'
import { exportarWord } from '../utils/wordExporter.js'

const STORAGE_KEY = 'pmtd_state_v2'

const recepcion = ref({ dia: -1, hora: '14:30' })
const inicioOp  = ref({ dia:  1, hora: '12:00' })
const finOp     = ref({ dia:  1, hora: '18:00' })
const tipo      = ref('SUCESIVO')

const resultados    = ref(null)
const errorMsg      = ref('')
const exportando    = ref(false)
const exportMsg     = ref('')
const exportMsgTipo = ref('success')

const tipoLabel = computed(() => {
  const m = { SUCESIVO: 'Sucesivo', SIMULTANEO: 'Simultáneo', PARALELO: 'Paralelo' }
  return m[tipo.value] || tipo.value
})

function parseDia(val) {
  const n = Number(val)
  return isNaN(n) ? 0 : Math.round(n)
}

function parseHora(horaStr) {
  const [h, m] = horaStr.split(':').map(Number)
  return { hora: h || 0, minuto: m || 0 }
}

function calcular() {
  errorMsg.value  = ''
  resultados.value = null

  try {
    const rec = { dia: parseDia(recepcion.value.dia), ...parseHora(recepcion.value.hora) }
    const ini = { dia: parseDia(inicioOp.value.dia),  ...parseHora(inicioOp.value.hora) }
    const fin = { dia: parseDia(finOp.value.dia),     ...parseHora(finOp.value.hora) }

    resultados.value = calcularPMTD(rec, ini, fin, tipo.value)
    guardarEstado()
  } catch (e) {
    errorMsg.value = e.message
  }
}

async function exportar() {
  if (!resultados.value) return
  exportando.value = true
  exportMsg.value  = ''

  try {
    const uint8 = await exportarWord(resultados.value, tipo.value)
    const arr   = Array.from(uint8)

    const fecha  = new Date().toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' })
    const nombre = `Linea_del_Tiempo_${tipoLabel.value}_${fecha.replace(/\//g, '-')}.docx`

    if (window.electronAPI) {
      const res = await window.electronAPI.saveDocx(arr, nombre)
      if (res.success) {
        exportMsg.value = 'Documento guardado correctamente.'
        exportMsgTipo.value = 'success'
      } else {
        exportMsg.value = res.error ? `Error: ${res.error}` : 'Operación cancelada.'
        exportMsgTipo.value = 'info'
      }
    } else {
      const blob = new Blob([uint8], {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      })
      const url = URL.createObjectURL(blob)
      const a   = document.createElement('a')
      a.href = url; a.download = nombre; a.click()
      URL.revokeObjectURL(url)
      exportMsg.value = 'Documento descargado.'
      exportMsgTipo.value = 'success'
    }
  } catch (e) {
    exportMsg.value = `Error al generar el documento: ${e.message}`
    exportMsgTipo.value = 'error'
  } finally {
    exportando.value = false
    setTimeout(() => { exportMsg.value = '' }, 4000)
  }
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      recepcion: recepcion.value,
      inicioOp: inicioOp.value,
      finOp: finOp.value,
      tipo: tipo.value
    }))
  } catch {}
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const s = JSON.parse(saved)
      if (s.recepcion) Object.assign(recepcion.value, s.recepcion)
      if (s.inicioOp)  Object.assign(inicioOp.value, s.inicioOp)
      if (s.finOp)     Object.assign(finOp.value, s.finOp)
      if (s.tipo)      tipo.value = s.tipo
    }
  } catch {}
})

watch([recepcion, inicioOp, finOp, tipo], () => {
  if (resultados.value) guardarEstado()
}, { deep: true })
</script>

<style scoped>
.calc-layout {
  min-height: 100%;
  padding: 20px;
}

.calc-container {
  max-width: 1100px;
  margin: 0;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  align-items: start;
}

@media (max-width: 820px) {
  .calc-container { grid-template-columns: 1fr; }
}

/* Cards */
.card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
  margin-bottom: 16px;
}

.card-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--blue-slate);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

/* Grupos de tiempo */
.tiempo-grupo {
  margin-bottom: 14px;
}

.tiempo-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.tiempo-inputs {
  display: flex;
  gap: 8px;
}

/* Día input */
.dia-input-group {
  display: flex;
  align-items: stretch;
  flex: 0 0 88px;
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
  background: var(--off-white);
  transition: border-color 0.15s, box-shadow 0.15s;
}

.dia-input-group:focus-within {
  border-color: var(--blue-slate);
  box-shadow: 0 0 0 3px rgba(46,74,107,0.1);
}

.dia-d {
  padding: 7px 6px 7px 10px;
  font-size: 13px;
  font-weight: 700;
  color: var(--blue-slate);
  background: var(--blue-light);
  border-right: 1px solid var(--border);
  user-select: none;
  display: flex;
  align-items: center;
}

.input-dia {
  flex: 1;
  min-width: 0;
  width: 0;
  border: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  padding: 7px 6px !important;
  background: transparent !important;
  font-size: 13px;
  text-align: center;
  outline: none;
  color: var(--text-dark);
  font-family: inherit;
}

.input-dia::-webkit-inner-spin-button,
.input-dia::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }

/* Hora input */
.input-hora {
  flex: 1;
  min-width: 0;
  font-family: inherit;
  font-size: 13px;
  color: var(--text-dark);
  background: var(--off-white);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 7px 10px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.input-hora:focus {
  border-color: var(--blue-slate);
  box-shadow: 0 0 0 3px rgba(46,74,107,0.1);
  background: var(--white);
}

/* Tipo planeamiento */
.tipo-planeamiento { margin-top: 4px; }

.tipo-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}

.tipo-opciones {
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}

.tipo-radio {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--off-white);
  transition: all 0.15s;
  user-select: none;
  flex: 1;
  justify-content: center;
}

.tipo-radio input { display: none; }

.tipo-radio.selected {
  border-color: var(--blue-slate);
  background: var(--blue-light);
  color: var(--blue-slate);
  font-weight: 600;
}

.tipo-radio:hover:not(.selected) {
  border-color: var(--text-muted);
  background: var(--white);
}

.tipo-desc {
  font-size: 11px;
  color: var(--text-muted);
  line-height: 1.5;
  background: var(--off-white);
  border-left: 3px solid var(--blue-slate);
  border-radius: 0 4px 4px 0;
  padding: 8px 10px;
}

/* Error */
.error-banner {
  background: #FEF2F2;
  border: 1px solid #FECACA;
  border-radius: 6px;
  color: var(--error);
  font-size: 13px;
  font-weight: 500;
  padding: 10px 14px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.error-icon { font-size: 16px; }

/* Botón calcular */
.btn-calcular {
  width: 100%;
  padding: 13px;
  background: var(--blue-slate);
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.btn-calcular:hover { background: #3a5c84; }
.btn-calcular:active { transform: scale(0.99); }

/* Columna derecha */
.col-right { min-height: 300px; }

.resultados-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: var(--text-muted);
  text-align: center;
  gap: 16px;
}

.placeholder-icon { font-size: 40px; color: var(--border); }
.resultados-placeholder p { font-size: 14px; max-width: 280px; line-height: 1.6; }

/* Animación resultados */
.result-card { animation: fadeIn 0.3s ease; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}

.tipo-badge {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--blue-slate);
  background: var(--blue-light);
  border: 1px solid rgba(46,74,107,0.2);
  border-radius: 4px;
  padding: 3px 10px;
  margin-bottom: 16px;
}

/* Métricas */
.metricas-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.metrica {
  background: var(--off-white);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}

.metrica-gold {
  background: var(--gold-light);
  border-color: rgba(201,168,76,0.4);
}

.metrica-blue {
  background: var(--blue-light);
  border-color: rgba(46,74,107,0.25);
}

.metrica-valor {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: var(--blue-slate);
  line-height: 1.2;
  margin-bottom: 4px;
}

.metrica-gold .metrica-valor { color: #8a6a1a; }

.metrica-valor small {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
}

.metrica-label {
  display: block;
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  line-height: 1.3;
}

/* Impartición */
.imparticion-row {
  background: var(--blue-light);
  border: 1px solid rgba(46,74,107,0.2);
  border-radius: 6px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.imparticion-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  flex-shrink: 0;
}

.imparticion-valor {
  font-size: 18px;
  font-weight: 700;
  color: var(--blue-slate);
}

/* Tabla fases */
.fases-tabla {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 14px;
  font-size: 13px;
}

.fases-tabla th {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  background: var(--off-white);
  padding: 8px 10px;
  border-bottom: 2px solid var(--border);
  text-align: left;
}

.fases-tabla th.col-pct,
.fases-tabla th.col-tiempo { text-align: center; }

.fases-tabla td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--border);
  color: var(--text-dark);
  vertical-align: middle;
}

.fases-tabla tbody tr:hover td { background: var(--off-white); }

.fases-tabla .total-row td {
  background: var(--blue-light);
  border-bottom: none;
  border-top: 2px solid var(--border);
}

.text-center { text-align: center; }
.tiempo-cell { font-family: 'Courier New', monospace; font-size: 12px; }

.fase-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: middle;
}

/* Barra de fases */
.barra-fases {
  display: flex;
  height: 34px;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 10px;
  border: 1px solid rgba(0,0,0,0.08);
}

.barra-segmento {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: filter 0.15s;
}

.barra-segmento:hover { filter: brightness(1.12); }

.barra-label {
  font-size: 11px;
  font-weight: 700;
  color: rgba(255,255,255,0.9);
  text-shadow: 0 1px 2px rgba(0,0,0,0.3);
}

.barra-leyenda {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-bottom: 2px;
}

.leyenda-item { display: flex; align-items: center; gap: 5px; }

.leyenda-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
  flex-shrink: 0;
}

.leyenda-texto { font-size: 11px; color: var(--text-muted); }

/* Botón exportar */
.btn-exportar {
  width: 100%;
  padding: 13px;
  background: var(--blue-slate);
  color: var(--gold);
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  border: 2px solid var(--gold);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 4px;
}

.btn-exportar:hover:not(:disabled) { background: #3a5c84; }
.btn-exportar:disabled { opacity: 0.6; cursor: not-allowed; }
.export-icon { font-size: 16px; }

.export-msg {
  margin-top: 10px;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  animation: fadeIn 0.2s ease;
}

.export-msg.success { background: #F0FDF4; color: var(--success); border: 1px solid #BBF7D0; }
.export-msg.error   { background: #FEF2F2; color: var(--error);   border: 1px solid #FECACA; }
.export-msg.info    { background: var(--off-white); color: var(--text-muted); border: 1px solid var(--border); }
</style>
