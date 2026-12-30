import { beforeAll, expect, test } from 'bun:test'
import { $, abrir, delServidor, hasta } from './navegador'

beforeAll(() => abrir('/empresa/iberdrola/'))

test('copia la solicitud de acceso a los datos', async () => {
  const boton = $('[data-copiar="solicitud"]')
  expect(boton.hidden).toBe(false)
  boton.click()
  await hasta(() => boton.textContent === 'Texto copiado')
  expect(await navigator.clipboard.readText()).toBe($('#solicitud').textContent!)
})

test('marca la empresa como tuya', () => {
  const boton = $('[data-mia="iberdrola"]')
  boton.click()
  expect(boton.getAttribute('aria-pressed')).toBe('true')
  expect(localStorage.getItem('mis-empresas')).toBe('["iberdrola"]')
  expect($('#ver-mias').hidden).toBe(false)
  boton.click()
  expect(boton.getAttribute('aria-pressed')).toBe('false')
  expect(localStorage.getItem('mis-empresas')).toBeNull()
})

test('destaca en negrita lo esencial en los dos idiomas', async () => {
  for (const [ruta, frase] of [
    ['/brecha/icav-2026-12-29/', 'acceso no autorizado a sus servidores'],
    ['/ca/bretxa/icav-2026-12-29/', 'accés no autoritzat als seus servidors'],
  ]) {
    const pagina = await delServidor(ruta!)
    expect([...pagina.querySelectorAll('article > p > strong')].map((s) => s.textContent)).toContain(
      frase!,
    )
  }
})

test('muestra el riesgo con barras y explica los niveles en el botón', async () => {
  const pagina = await delServidor('/brecha/icav-2026-12-29/')
  const riesgo = $('.rating', pagina)
  expect(riesgo.textContent!.replace(/\s+/g, ' ').trim()).toMatch(
    /^Riesgo (Muy alto|Alto|Medio|Bajo) ?\?$/,
  )
  expect($('.risk > .sr', riesgo).textContent).toMatch(/^(Muy alto|Alto|Medio|Bajo)$/)
  expect(pagina.getElementById($('button', riesgo).getAttribute('popovertarget')!)).not.toBeNull()
})
