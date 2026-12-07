import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cartTotal, chargedCents, multiBuyActive, type CartItem } from '../lib/shop/cart'

const item = (slug: string, amountCents: number, type?: string): CartItem => ({ slug, title: slug, price: '', amountCents, currency: 'eur', type })

test('two tracks keep the list price', () => {
  assert.deepEqual(chargedCents([item('wav-a-a', 150, 'TRACK'), item('wav-b-b', 150, 'TRACK')]), [150, 150])
})

test('three tracks: every track 20 % off, bundles and packs untouched', () => {
  const cart = [item('wav-a-a', 150, 'TRACK'), item('ep-x', 300, 'RELEASE'), item('wav-b-b', 150, 'TRACK'), item('wav-c-c', 150, 'TRACK'), item('pack', 1500, 'SAMPLE_PACK')]
  assert.deepEqual(chargedCents(cart), [120, 300, 120, 120, 1500])
  assert.equal(cartTotal(cart), 2160)
})

test('carts stored without type fall back to the wav- slug prefix', () => {
  assert.equal(multiBuyActive([item('wav-a-a', 150), item('wav-b-b', 150), item('wav-c-c', 150)]), true)
  assert.equal(multiBuyActive([item('ep-a', 300), item('wav-b-b', 150), item('wav-c-c', 150)]), false)
})
