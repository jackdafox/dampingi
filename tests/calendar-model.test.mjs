import assert from 'node:assert/strict'
import test from 'node:test'
import { getMonthGrid, isSampleAvailableDate } from '../src/calendar-model.mjs'

test('month grid starts Monday and covers every day in January 2027', () => {
  const days = getMonthGrid(2027, 0)

  assert.equal(days[0].isoDate, '2026-12-28')
  assert.equal(days.at(-1).isoDate, '2027-01-31')
  assert.equal(days.filter((day) => day.inMonth).length, 31)
})

test('only the labeled January demo dates are marked sample-available', () => {
  assert.equal(isSampleAvailableDate('2027-01-04'), true)
  assert.equal(isSampleAvailableDate('2027-01-06'), true)
  assert.equal(isSampleAvailableDate('2027-01-07'), true)
  assert.equal(isSampleAvailableDate('2027-01-05'), false)
  assert.equal(isSampleAvailableDate('2027-02-04'), false)
})
