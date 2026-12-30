import { expect, test } from 'bun:test'
import { $, delServidor } from './navegador'

for (const [ruta, novedad] of [
  ['/brecha/icav-2026-12-29/', 'Última novedad'],
  ['/ca/bretxa/icav-2026-12-29/', 'Darrera novetat'],
])
  test('cuenta qué ha ido pasando, de lo último a lo primero: ' + ruta, async () => {
    const pagina = await delServidor(ruta!)
    const hitos = [...pagina.querySelectorAll('.cronologia li')]
    const dias = hitos.map((li) => $('time', li).getAttribute('datetime')!)
    expect(dias.length).toBeGreaterThan(1)
    expect(dias).toEqual([...new Set(dias)].sort().reverse())
    for (const li of hitos) expect($('a', li).getAttribute('href')).toStartWith('https://')

    const aviso = $('.ultima-novedad', pagina)
    expect(aviso.textContent).toContain(novedad!)
    expect($('time', aviso).getAttribute('datetime')).toBe(dias[0]!)
    expect(pagina.querySelector($('a', aviso).getAttribute('href')!)).not.toBeNull()
  })

test('no la muestra en los casos sin cronología', async () => {
  const pagina = await delServidor('/brecha/diputacioncadiz-2026-11-23/')
  expect(pagina.querySelector('.cronologia, .ultima-novedad')).toBeNull()
})
