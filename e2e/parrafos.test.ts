import { expect, test } from 'bun:test'
import { parrafos, resaltar } from '../src/data/parrafos'

const frase = (letras: number) => 'A' + 'a'.repeat(letras - 2) + '.'

test('deja en un solo párrafo los textos cortos', () => {
  expect(parrafos('Una frase. Otra.')).toEqual(['Una frase. Otra.'])
})

test('reparte los largos sin partir frases ni perder texto', () => {
  const texto = [150, 100, 120, 90, 200].map(frase).join(' ')
  const partes = parrafos(texto)
  expect(partes.map((p) => p.length)).toEqual([251, 211, 200])
  expect(partes.join(' ')).toBe(texto)
})

test('no deja una frase corta sola al final', () => {
  expect(parrafos([200, 150, 120, 30].map(frase).join(' ')).map((p) => p.length)).toEqual([200, 302])
})

test('separa las frases en negrita y deja igual el resto', () => {
  const texto = 'Alguien entró (sin permiso) y copió datos.'
  expect(resaltar(texto, ['entró (sin permiso)', 'copió datos', 'no está'])).toEqual([
    'Alguien ',
    'entró (sin permiso)',
    ' y ',
    'copió datos',
    '.',
  ])
  expect(resaltar(texto, [])).toEqual([texto])
})

test('no corta en las abreviaturas ni en los dominios', () => {
  const texto = `${frase(200)} Lo contó elDiario.es a las 9.30 y afecta a 1.200 personas de la empresa S.A. de Madrid.`
  expect(parrafos(texto)).toHaveLength(2)
})
