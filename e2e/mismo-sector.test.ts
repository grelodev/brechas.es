import { expect, test } from 'bun:test'
import { $, delServidor } from './navegador'

test('enseña otras brechas del sector en tarjetas con su logo, riesgo, datos y fecha', async () => {
  const pagina = await delServidor('/brecha/icav-2026-12-29/')
  const tarjetas = [...pagina.querySelectorAll('.mismo-sector > li')]
  expect(tarjetas.length).toBeGreaterThan(0)
  expect(tarjetas.length).toBeLessThanOrEqual(6)
  for (const tarjeta of tarjetas) {
    // Un solo enlace por tarjeta, que se lee con el nombre de la entidad.
    expect(tarjeta.querySelectorAll('a')).toHaveLength(1)
    const enlace = $('a', tarjeta)
    expect(enlace.getAttribute('href')).toMatch(/^\/brecha\/[a-z0-9-]+\/$/)
    expect(enlace.textContent!.trim()).not.toBe('')
    expect($('p', tarjeta).textContent!.trim()).not.toBe('')
    expect(tarjeta.querySelector('img')).not.toBeNull()
    expect($('.risk', tarjeta).textContent).toMatch(/^(Muy alto|Alto|Medio|Bajo)$/)
    expect($('time', tarjeta).getAttribute('datetime')).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    // Los iconos repiten el resumen: los lectores de pantalla se los saltan.
    expect($('.datos', tarjeta).getAttribute('aria-hidden')).toBe('true')
    expect(tarjeta.querySelectorAll('.datos svg').length).toBeLessThanOrEqual(5)
  }
  const destinos = tarjetas.map((t) => $('a', t).getAttribute('href'))
  expect(new Set(destinos).size).toBe(destinos.length)
  expect(destinos).not.toContain('/brecha/icav-2026-12-29/')
})
