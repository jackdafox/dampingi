import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import AppShell from '../src/AppShell'

test('all bottom navigation icons use solid fill instead of outline strokes', () => {
  const markup = renderToStaticMarkup(createElement(AppShell))
  const navigation = markup.match(/<nav aria-label="Navigasi utama"[^>]*>([\s\S]*?)<\/nav>/)

  assert.ok(navigation, 'bottom navigation should render')
  const icons = [...navigation[1].matchAll(/<svg\b[^>]*>/g)].map(([icon]) => icon)

  assert.equal(icons.length, 4)
  assert.equal(icons.every((icon) => icon.includes('fill="currentColor"') && icon.includes('stroke="none"')), true)
})