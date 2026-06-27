<template>
  <div class="manual-layout">
    <div class="manual-container">
      <div class="manual-header">
        <h1>Manual de Uso — PMTD Línea del Tiempo</h1>
        <p class="manual-subtitle">Herramienta de cálculo de tiempos de planeamiento para oficiales P-3/G-3</p>
      </div>

      <div class="manual-body">

        <section class="manual-section">
          <h2>¿Qué es esta aplicación?</h2>
          <p>
            Esta herramienta calcula automáticamente la distribución del tiempo de planeamiento para el
            <strong>Proceso Militar de Toma de Decisiones (PMTD)</strong> conforme al reglamento del Ejército.
            Permite al oficial P-3 obtener en segundos la Línea del Tiempo inicial y exportarla directamente
            a un documento Word listo para incluir en la documentación de la operación.
          </p>
        </section>

        <section class="manual-section">
          <h2>¿Para qué se usa?</h2>
          <p>
            Al recibir una misión del escalón superior, el oficial de operaciones (P-3 / G-3) debe distribuir
            el tiempo disponible entre:
          </p>
          <ul>
            <li>Su propio planeamiento — <strong>1/3 del tiempo disponible</strong></li>
            <li>Las unidades subordinadas para su planeamiento y preparación — <strong>2/3 del tiempo disponible</strong></li>
          </ul>
          <p>Esta distribución es doctrinaria y obligatoria según el reglamento.</p>
        </section>

        <section class="manual-section">
          <h2>Tipos de planeamiento</h2>
          <div class="tabla-wrapper">
            <table class="manual-table">
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Descripción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Sucesivo</strong></td>
                  <td>El escalón superior completa su planeamiento antes de que los subordinados inicien el suyo. Se usa cuando el tiempo es extremadamente limitado.</td>
                </tr>
                <tr>
                  <td><strong>Simultáneo</strong></td>
                  <td>El escalón superior comparte información parcial mientras planea, permitiendo que los subordinados avancen en paralelo.</td>
                </tr>
                <tr>
                  <td><strong>Paralelo</strong></td>
                  <td>Todos los escalones planean al mismo tiempo desde el inicio, usando órdenes preparatorias continuas. Es el método más eficiente en tiempo.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="nota-info">
            <span class="nota-icon">ℹ</span>
            Los tres tipos usan la misma fórmula de distribución 1/3 – 2/3. La diferencia está en el método
            de coordinación, no en el tiempo total.
          </div>
        </section>

        <section class="manual-section">
          <h2>Cómo usar la aplicación — Paso a paso</h2>
          <ol class="pasos-lista">
            <li>
              <strong>Complete los Datos Administrativos</strong> (opcional, pero necesario para el documento Word):
              escalón superior, unidad, sección, número, iniciales y ubicación del PC.
            </li>
            <li>
              <strong>Ingrese los Datos Operativos:</strong>
              <ul>
                <li><strong>Recepción de la OGO:</strong> el día y hora en que su unidad recibió la Orden General de Operaciones del escalón superior.</li>
                <li><strong>Inicio de la Operación:</strong> el día y hora en que comienza la ejecución de la operación.</li>
                <li><strong>Fin de la Operación:</strong> el día y hora en que termina la fase de ejecución.</li>
              </ul>
            </li>
            <li><strong>Seleccione el Tipo de Planeamiento</strong> según la situación táctica.</li>
            <li><strong>Presione CALCULAR.</strong> Los resultados aparecen de inmediato.</li>
            <li>
              <strong>Revise los resultados:</strong>
              <ul>
                <li>La <em>Sección I</em> muestra los tiempos totales de la operación.</li>
                <li>La <em>barra visual</em> muestra la distribución proporcional de las 6 fases del PMTD.</li>
                <li>La <em>Sección II</em> muestra cuánto tiempo se asigna a cada fase.</li>
              </ul>
            </li>
            <li><strong>Presione EXPORTAR A WORD</strong> para generar el documento oficial. Elija dónde guardarlo.</li>
          </ol>
        </section>

        <section class="manual-section">
          <h2>¿Cómo se calculan los tiempos?</h2>
          <div class="formulas-card">
            <div class="formula-row">
              <span class="formula-nombre">Tiempo Total Disponible</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">Fin de la Operación − Recepción de la OGO</span>
            </div>
            <div class="formula-row">
              <span class="formula-nombre">Tiempo de Ejecución</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">Fin de la Operación − Inicio de la Operación</span>
            </div>
            <div class="formula-row">
              <span class="formula-nombre">Tiempo Disponible</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">Tiempo Total Disponible − Tiempo de Ejecución</span>
            </div>
            <div class="formula-row highlight">
              <span class="formula-nombre">Tiempo de Planeamiento</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">ceil(Tiempo Disponible ÷ 3) — redondeado a la hora entera siguiente</span>
            </div>
            <div class="formula-row">
              <span class="formula-nombre">T. para Subordinadas</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">Tiempo Disponible − Tiempo de Planeamiento</span>
            </div>
            <div class="formula-row highlight-gold">
              <span class="formula-nombre">Impartición de la Ord/Op</span>
              <span class="formula-sep">=</span>
              <span class="formula-desc">Recepción OGO + Tiempo de Planeamiento</span>
            </div>
          </div>
        </section>

        <section class="manual-section">
          <h2>Porcentajes de las fases del PMTD</h2>
          <p>Fijos por reglamento — no son editables.</p>
          <div class="tabla-wrapper">
            <table class="manual-table">
              <thead>
                <tr>
                  <th>Fase</th>
                  <th style="text-align:center">Porcentaje</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="f in fases" :key="f.nombre">
                  <td>
                    <span class="fase-punto" :style="{ background: f.color }"></span>
                    {{ f.nombre }}
                  </td>
                  <td style="text-align:center; font-weight:600">{{ f.pct }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="manual-section">
          <h2>Sobre el formato de tiempo</h2>
          <p>
            Todos los tiempos se muestran en formato <code>X Hrs. YY Min.</code>
            Los documentos exportados usan el mismo formato.
            El tiempo de planeamiento siempre se redondea <strong>hacia arriba</strong> a la hora entera
            para garantizar que el oficial disponga del tiempo mínimo requerido.
          </p>
        </section>

        <section class="manual-section">
          <h2>Sobre el formato del día</h2>
          <p>
            El sistema usa el <strong>Día D</strong> como referencia (día de inicio de la operación = D).
            Los días anteriores se expresan como D-1, D-2, etc.
            Los días posteriores como D+1, D+2, etc.
            La hora se muestra en formato 24h de 4 dígitos, por ejemplo: <code>D-1 (1430)</code>
          </p>
        </section>

      </div>
    </div>
  </div>
</template>

<script setup>
const fases = [
  { nombre: 'Análisis de la Misión (PICB)', pct: '40%', color: '#2E4A6B' },
  { nombre: 'Desarrollo de los CC.AA.',     pct: '10%', color: '#3D6491' },
  { nombre: 'Análisis de los CC.AA.',       pct: '30%', color: '#5B8AB5' },
  { nombre: 'Comparación de los CC.AA.',    pct: '5%',  color: '#8BA8C4' },
  { nombre: 'Aprobar el C.A.',              pct: '5%',  color: '#C9A84C' },
  { nombre: 'Elaborar la Orden',            pct: '10%', color: '#A8883C' },
]
</script>

<style scoped>
.manual-layout {
  min-height: 100%;
  padding: 24px 20px;
}

.manual-container {
  max-width: 780px;
  margin: 0 auto;
}

.manual-header {
  background: var(--blue-slate);
  border-radius: 10px;
  padding: 28px 32px;
  margin-bottom: 24px;
  color: white;
}

.manual-header h1 {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 8px;
}

.manual-subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.65);
}

.manual-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.manual-section {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 20px 24px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
}

.manual-section h2 {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--blue-slate);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.manual-section p {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-dark);
  margin-bottom: 10px;
}

.manual-section p:last-child { margin-bottom: 0; }

.manual-section ul,
.manual-section ol {
  padding-left: 20px;
  margin: 8px 0;
}

.manual-section li {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-dark);
  margin-bottom: 4px;
}

.manual-section ul li { list-style: disc; }
.manual-section ol li { list-style: decimal; }

.pasos-lista > li {
  margin-bottom: 10px;
}

.pasos-lista > li ul {
  margin-top: 4px;
}

/* Tabla */
.tabla-wrapper {
  overflow-x: auto;
  border-radius: 6px;
  border: 1px solid var(--border);
  margin: 12px 0;
}

.manual-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.manual-table th {
  background: var(--off-white);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 9px 14px;
  border-bottom: 2px solid var(--border);
  text-align: left;
}

.manual-table td {
  padding: 9px 14px;
  border-bottom: 1px solid var(--border);
  color: var(--text-dark);
  vertical-align: top;
}

.manual-table tr:last-child td {
  border-bottom: none;
}

.manual-table tbody tr:hover td {
  background: var(--off-white);
}

/* Nota info */
.nota-info {
  background: var(--blue-light);
  border: 1px solid rgba(46,74,107,0.2);
  border-radius: 6px;
  padding: 10px 14px;
  font-size: 13px;
  color: var(--blue-slate);
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 10px;
}

.nota-icon {
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}

/* Fórmulas */
.formulas-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 12px;
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
}

.formula-row {
  display: grid;
  grid-template-columns: 220px 20px 1fr;
  gap: 8px;
  align-items: center;
  padding: 9px 14px;
  font-size: 12px;
  border-bottom: 1px solid var(--border);
}

.formula-row:last-child { border-bottom: none; }

.formula-row.highlight {
  background: var(--blue-light);
}

.formula-row.highlight-gold {
  background: var(--gold-light);
}

.formula-nombre {
  font-weight: 600;
  color: var(--text-dark);
}

.formula-sep {
  color: var(--text-muted);
  font-weight: 700;
  text-align: center;
}

.formula-desc {
  color: var(--text-muted);
  font-family: 'Courier New', monospace;
  font-size: 11px;
}

/* Fase punto */
.fase-punto {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  margin-right: 8px;
  vertical-align: middle;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 12px;
  background: var(--off-white);
  border: 1px solid var(--border);
  border-radius: 3px;
  padding: 1px 5px;
  color: var(--blue-slate);
}
</style>
