import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import App from '../src/App'

test('all bottom navigation icons use solid fill instead of outline strokes', () => {
  const markup = renderToStaticMarkup(createElement(App))
  const navigation = markup.match(/<nav[^>]*class="bottom-nav"[^>]*>([\s\S]*?)<\/nav>/)

  assert.ok(navigation, 'bottom navigation should render')
  const icons = [...navigation[1].matchAll(/<svg\b[^>]*>/g)].map(([icon]) => icon)

  assert.equal(icons.length, 4)
  assert.equal(icons.every((icon) => icon.includes('fill="currentColor"') && icon.includes('stroke="none"')), true)
})