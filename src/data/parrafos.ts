/** Unas cinco líneas de la ficha en escritorio. */
const maximo = 280
/** Una frase final más corta se queda en el párrafo anterior. */
const minimo = 80

/** Separa del párrafo las frases que van en negrita: ocupan las posiciones impares. */
export function resaltar(parrafo: string, destacados: string[]): string[] {
  const frases = destacados.filter((frase) => parrafo.includes(frase)).map(RegExp.escape)
  return frases.length ? parrafo.split(new RegExp('(' + frases.join('|') + ')')) : [parrafo]
}

/** Reparte un texto largo en párrafos sin partir ninguna frase. */
export function parrafos(texto: string, ca = false): string[] {
  if (texto.length <= maximo) return [texto]
  const frases = new Intl.Segmenter(ca ? 'ca' : 'es', { granularity: 'sentence' }).segment(texto)
  const partes: string[] = []
  for (const { segment } of frases) {
    const ultima = partes.at(-1)
    if (ultima !== undefined && (ultima + segment).trimEnd().length <= maximo)
      partes[partes.length - 1] = ultima + segment
    else partes.push(segment)
  }
  if (partes.length > 1 && partes.at(-1)!.length < minimo) {
    const resto = partes.pop()!
    partes[partes.length - 1] += resto
  }
  return partes.map((parte) => parte.trim())
}
