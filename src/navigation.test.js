import assert from 'node:assert/strict'
import test from 'node:test'
import { getAppUrl } from './navigation.js'

test('builds URLs at the root base path', () => {
  assert.equal(getAppUrl(undefined, '/'), '/')
  assert.equal(getAppUrl('default', '/'), '/?example=default')
  assert.equal(getAppUrl('chips', '/'), '/?example=chips')
})

test('builds URLs at a non-root base path', () => {
  const baseUrl = '/multiselect-examples-mui/'

  assert.equal(getAppUrl(undefined, baseUrl), '/multiselect-examples-mui/')
  assert.equal(
    getAppUrl('default', baseUrl),
    '/multiselect-examples-mui/?example=default',
  )
  assert.equal(
    getAppUrl('chips', baseUrl),
    '/multiselect-examples-mui/?example=chips',
  )
})

test('encodes example query parameter values', () => {
  assert.equal(getAppUrl('custom view', '/app/'), '/app/?example=custom%20view')
})
