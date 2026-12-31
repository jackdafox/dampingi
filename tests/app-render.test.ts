import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import AppShell from '../src/AppShell'

test('home screen keeps prototype disclosures and accessible navigation', () => {
  const markup = renderToStaticMarkup(createElement(AppShell))

  assert.match(markup, /Ruang demo/)
  assert.match(markup, /Contoh fiktif · bukan jadwal tersedia/)
  assert.match(markup, /Halo, Alya/)
  assert.match(markup, /Nama psikolog/)
  assert.match(markup, /aria-label="Navigasi utama"/)
  assert.match(markup, /aria-current="page"/)
  assert.match(markup, /Jadwal — kalender contoh/)
})
