export function calcularPMTD(recepcion, inicioOp, finOp, tipo = 'SUCESIVO') {
  const toMinutos = ({ dia, hora, minuto }) =>
    dia * 24 * 60 + hora * 60 + minuto

  const minRecepcion = toMinutos(recepcion)
  const minInicioOp  = toMinutos(inicioOp)
  const minFinOp     = toMinutos(finOp)

  if (minFinOp <= minRecepcion)
    throw new Error('El fin de la operación debe ser posterior a la recepción de la OGO')
  if (minFinOp <= minInicioOp)
    throw new Error('El fin de la operación debe ser posterior al inicio de la operación')
  if (minInicioOp <= minRecepcion)
    throw new Error('El inicio de la operación debe ser posterior a la recepción de la OGO')

  const totalDisponibleMin = minFinOp - minRecepcion
  const ejecucionMin       = minFinOp - minInicioOp
  const disponibleMin      = totalDisponibleMin - ejecucionMin

  if (disponibleMin <= 0)
    throw new Error('No hay tiempo disponible para planear')

  // Tiempo de planeamiento del escalón superior: 1/3 redondeado a la hora siguiente
  const planeamientoHoras = Math.ceil(disponibleMin / 3 / 60)
  const planeamientoMin   = planeamientoHoras * 60

  // El PICB (Análisis de la Misión) ocupa el 40% del tiempo de planeamiento — fijo por reglamento
  // En Simultáneo, el escalón superior emite la Ord Prep N°1 al terminar el PICB,
  // por lo que los subordinados empiezan exactamente una fase después (desfase de un paso).
  const PICB_PCT = 0.40

  let subordinadasMin, imparticionMin, etiquetaImparticion, etiquetaSubordinadas

  if (tipo === 'PARALELO') {
    // Ambos escalones planean desde t=0. Los subordinados reciben intención inicial de inmediato.
    subordinadasMin      = disponibleMin
    imparticionMin       = minRecepcion
    etiquetaImparticion  = 'Emisión Intención Inicial'
    etiquetaSubordinadas = 'T. UU. Subordinadas (pleno)'
  } else if (tipo === 'SIMULTANEO') {
    // Superior completa PICB → emite Ord Prep N°1 → subordinados inician su PICB.
    // Desfase = duración del PICB del escalón superior.
    const picbMin        = planeamientoMin * PICB_PCT
    subordinadasMin      = disponibleMin - picbMin
    imparticionMin       = minRecepcion + Math.round(picbMin)
    etiquetaImparticion  = 'Impartición Ord Prep N°1'
    etiquetaSubordinadas = 'T. UU. Subordinadas (−PICB)'
  } else {
    // SUCESIVO: el superior completa todo el PMTD y luego emite la orden completa.
    subordinadasMin      = disponibleMin - planeamientoMin
    imparticionMin       = minRecepcion + planeamientoMin
    etiquetaImparticion  = 'Impartición de la Ord/Op'
    etiquetaSubordinadas = 'T. UU. Subordinadas (2/3)'
  }

  const fases = [
    { nombre: 'Análisis de la Misión (PICB)', porcentaje: 0.40, color: '#2E4A6B' },
    { nombre: 'Desarrollo de los CC.AA.',     porcentaje: 0.10, color: '#3D6491' },
    { nombre: 'Análisis de los CC.AA.',       porcentaje: 0.30, color: '#5B8AB5' },
    { nombre: 'Comparación de los CC.AA.',    porcentaje: 0.05, color: '#8BA8C4' },
    { nombre: 'Aprobar el C.A.',              porcentaje: 0.05, color: '#C9A84C' },
    { nombre: 'Elaborar la Orden',            porcentaje: 0.10, color: '#A8883C' },
  ]

  const fasesCalculadas = fases.map(f => {
    const mins = planeamientoMin * f.porcentaje
    return {
      ...f,
      horas: Math.floor(mins / 60),
      minutos: Math.round(mins % 60),
      minutosTotales: mins
    }
  })

  return {
    totalDisponibleMin,
    ejecucionMin,
    disponibleMin,
    planeamientoMin,
    subordinadasMin,
    imparticionMin,
    totalDisponible:     formatHrsMin(totalDisponibleMin),
    ejecucion:           formatHrsMin(ejecucionMin),
    disponible:          formatHrsMin(disponibleMin),
    planeamiento:        formatHrsMin(planeamientoMin),
    subordinadas:        formatHrsMin(subordinadasMin),
    imparticion:         formatDiaHora(imparticionMin),
    etiquetaImparticion,
    etiquetaSubordinadas,
    fases:               fasesCalculadas,
  }
}

export function formatHrsMin(totalMinutos) {
  const absMin = Math.abs(totalMinutos)
  const dias = Math.floor(absMin / (24 * 60))
  const restoMin = absMin % (24 * 60)
  const horas = Math.floor(restoMin / 60)
  const minutos = Math.round(restoMin % 60)

  let texto
  if (dias > 0) {
    texto = `${dias} ${dias === 1 ? 'Día' : 'Días'} ${horas} Hrs. ${String(minutos).padStart(2, '0')} Min.`
  } else {
    texto = `${horas} Hrs. ${String(minutos).padStart(2, '0')} Min.`
  }

  return { dias, horas, minutos, texto }
}

export function formatDiaHora(totalMinutos) {
  const sign = totalMinutos < 0 ? -1 : 1
  const absMin = Math.abs(totalMinutos)
  const diasAbs = Math.floor(absMin / (24 * 60))
  const restoMin = absMin % (24 * 60)
  const hora = Math.floor(restoMin / 60)
  const minuto = Math.round(restoMin % 60)
  const dia = sign * diasAbs

  const diaStr = dia === 0 ? 'D' : dia > 0 ? `D+${dia}` : `D${dia}`
  const horaStr = `${String(hora).padStart(2, '0')}${String(minuto).padStart(2, '0')}`
  return `${diaStr} (${horaStr})`
}
