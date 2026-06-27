import {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, AlignmentType, BorderStyle, TabStopType, UnderlineType
} from 'docx'

function celda(text, opts = {}) {
  return new TableCell({
    children: [new Paragraph({
      children: [new TextRun({ text: String(text), bold: opts.bold, size: 22 })],
      alignment: opts.align || AlignmentType.LEFT
    })],
    borders: {
      top:    { style: BorderStyle.SINGLE, size: 1 },
      bottom: { style: BorderStyle.SINGLE, size: 1 },
      left:   { style: BorderStyle.SINGLE, size: 1 },
      right:  { style: BorderStyle.SINGLE, size: 1 }
    },
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    ...(opts.width ? { width: { size: opts.width, type: WidthType.PERCENTAGE } } : {})
  })
}

function lineaTab(label, valor, indent = 400) {
  return new Paragraph({
    children: [new TextRun({ text: `${label}\t:\t${valor}`, size: 22 })],
    tabStops: [
      { type: TabStopType.LEFT, position: 5800 },
      { type: TabStopType.LEFT, position: 6200 }
    ],
    indent: { left: indent },
    spacing: { after: 40 }
  })
}

export async function exportarWord(resultados, tipoPlaneamiento) {
  const tipoLabel = tipoPlaneamiento === 'SUCESIVO'
    ? 'SUCESIVO'
    : tipoPlaneamiento === 'SIMULTANEO'
      ? 'SIMULTÁNEO'
      : 'PARALELO'

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font: 'Arial', size: 22 } }
      }
    },
    sections: [{
      properties: {
        page: { margin: { top: 1000, bottom: 1000, left: 1200, right: 1200 } }
      },
      children: [

        // Título principal
        new Paragraph({
          children: [new TextRun({
            text: 'LÍNEA INICIAL DEL TIEMPO',
            bold: true,
            size: 28,
            underline: { type: UnderlineType.SINGLE }
          })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 100 }
        }),
        new Paragraph({
          children: [new TextRun({ text: `PLANEAMIENTO ${tipoLabel}`, bold: true, size: 24 })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 }
        }),

        // Sección I
        new Paragraph({
          children: [new TextRun({
            text: 'I.  PLAZOS DEL TIEMPO PARA LA OPERACIÓN',
            bold: true,
            size: 22,
            underline: { type: UnderlineType.SINGLE }
          })],
          spacing: { after: 160 }
        }),

        lineaTab('TIEMPO TOTAL DISPONIBLE', resultados.totalDisponible.texto),
        lineaTab('TIEMPO DISPONIBLE', resultados.disponible.texto),
        lineaTab('TIEMPO DE EJECUCIÓN', resultados.ejecucion.texto),
        lineaTab('TIEMPO DE PLANEAMIENTO (1/3)', resultados.planeamiento.texto),
        new Paragraph({
          children: [new TextRun({
            text: `${resultados.etiquetaSubordinadas.toUpperCase()}\t:\t${resultados.subordinadas.texto}`,
            size: 22
          })],
          tabStops: [
            { type: TabStopType.LEFT, position: 5800 },
            { type: TabStopType.LEFT, position: 6200 }
          ],
          indent: { left: 400 },
          spacing: { after: 40 }
        }),
        new Paragraph({
          children: [new TextRun({
            text: `${resultados.etiquetaImparticion.toUpperCase()}\t:\t${resultados.imparticion}`,
            bold: true,
            size: 22
          })],
          tabStops: [
            { type: TabStopType.LEFT, position: 5800 },
            { type: TabStopType.LEFT, position: 6200 }
          ],
          indent: { left: 400 },
          spacing: { after: 400 }
        }),

        // Sección II
        new Paragraph({
          children: [new TextRun({
            text: 'II.  PLAZOS DEL TIEMPO PARA EL PLANEAMIENTO',
            bold: true,
            size: 22,
            underline: { type: UnderlineType.SINGLE }
          })],
          spacing: { after: 160 }
        }),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              tableHeader: true,
              children: [
                celda('FASES DEL PMTD', { bold: true, width: 52 }),
                celda('PORCENTAJE', { bold: true, align: AlignmentType.CENTER, width: 18 }),
                celda('TIEMPO ASIGNADO', { bold: true, align: AlignmentType.CENTER, width: 30 })
              ]
            }),
            ...resultados.fases.map(f =>
              new TableRow({
                children: [
                  celda(f.nombre, { width: 52 }),
                  celda(`${Math.round(f.porcentaje * 100)}%`, { align: AlignmentType.CENTER, width: 18 }),
                  celda(`${f.horas} Hrs. ${String(f.minutos).padStart(2, '0')} Min.`, { align: AlignmentType.CENTER, width: 30 })
                ]
              })
            ),
            new TableRow({
              children: [
                celda('TOTAL', { bold: true, width: 52 }),
                celda('100%', { bold: true, align: AlignmentType.CENTER, width: 18 }),
                celda(resultados.planeamiento.texto, { bold: true, align: AlignmentType.CENTER, width: 30 })
              ]
            })
          ]
        })
      ]
    }]
  })

  const blob = await Packer.toBlob(doc)
  const arrayBuffer = await blob.arrayBuffer()
  return new Uint8Array(arrayBuffer)
}
