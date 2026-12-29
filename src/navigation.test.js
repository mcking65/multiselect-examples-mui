import assert from 'node:assert/strict'
import test from 'node:test'
import { getAppUrl } from './navigation.js'

test('builds URLs at the root base path', () => {
  assert.equal(getAppUrl(undefined, '/'), '/')
  assert.equal(getAppUrl('default', '/'), '/?example=default')
  assert.equal(getAppUrl('default2', '/'), '/?example=default2')
  assert.equal(getAppUrl('default3', '/'), '/?example=default3')
  assert.equal(getAppUrl('chips', '/'), '/?example=chips')
  assert.equal(getAppUrl('chips2', '/'), '/?example=chips2')
  assert.equal(getAppUrl('chips3', '/'), '/?example=chips3')
})

test('builds URLs at a non-root base path', () => {
  const baseUrl = '/multiselect-examples-mui/'

  assert.equal(getAppUrl(undefined, baseUrl), '/multiselect-examples-mui/')
  for (const id of [
    'default',
    'default2',
    'default3',
    'chips',
    'chips2',
    'chips3',
  ]) {
    assert.equal(
      getAppUrl(id, baseUrl),
      `/multiselect-examples-mui/?example=${id}`,
    )
  }
})

test('encodes example query parameter values', () => {
  assert.equal(getAppUrl('custom view', '/app/'), '/app/?example=custom%20view')
})
