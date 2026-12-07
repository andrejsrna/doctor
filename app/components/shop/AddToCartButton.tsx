'use client'

import { useSyncExternalStore } from 'react'
import { FaCartPlus, FaCheck, FaPlus } from 'react-icons/fa'
import { addManyToCart, announceAdded, cartTotal, formatMoney, openCart, readCart, serverCart, subscribeCart, withItem, type CartItem } from '@/lib/shop/cart'
import type { BuyOffer } from './BuyButton'
import { shopItem, trackShop } from '@/app/utils/shopAnalytics'

export const useCart = () => useSyncExternalStore(subscribeCart, readCart, serverCart)

const cents = (o: Pick<BuyOffer, 'amount' | 'amountCents'>) => o.amountCents ?? Math.round((o.amount ?? 0) * 100)

export function toCartItem(offer: BuyOffer): CartItem {
  const b = offer.bundle
  return {
    slug: offer.productSlug,
    title: offer.title,
    price: offer.price,
    amountCents: cents(offer),
    currency: (offer.currency ?? 'EUR').toLowerCase(),
    image: offer.image ?? null,
    href: offer.href ?? null,
    type: offer.type,
    bundle: b
      ? { slug: b.productSlug, title: b.title, price: b.price, amountCents: cents(b), currency: (b.currency ?? 'EUR').toLowerCase(), image: b.image ?? null, href: b.href ?? null, type: b.type }
      : null,
  }
}

/** Adds offers to the cart without interrupting browsing (a toast confirms); returns the newly added ones. */
export function addOffers(offers: BuyOffer[]) {
  const added = addManyToCart(offers.filter((o) => cents(o) > 0).map(toCartItem))
  if (added.length) {
    const fresh = offers.filter((o) => added.some((a) => a.slug === o.productSlug))
    trackShop('add_to_cart', fresh.map(shopItem), { currency: fresh[0].currency })
    announceAdded(added.map((a) => a.title))
  }
  return added
}

/** Adds a product to the cart (toast, no drawer); once inside, the button opens the cart. */
export default function AddToCartButton({ offer, className, compact }: { offer: BuyOffer; className?: string; compact?: boolean }) {
  const inCart = useCart().some((i) => i.slug === offer.productSlug)
  const name = offer.title.replace(/\s*\(WAV\)$/, '')

  return (
    <button
      type="button"
      className={className}
      data-in-cart={inCart ? '' : undefined}
      aria-label={compact ? (inCart ? `${name} is in your cart, open cart` : `Add ${name} to cart, ${offer.price}`) : undefined}
      onClick={() => (inCart ? openCart() : addOffers([offer]))}
    >
      {inCart ? <FaCheck aria-hidden="true" /> : compact ? <FaCartPlus aria-hidden="true" /> : <FaPlus aria-hidden="true" />}{' '}
      {compact ? (inCart ? 'In cart' : `Add · ${offer.price}`) : inCart ? 'In cart' : 'Add to cart'}
    </button>
  )
}

/** One click for a whole list (all tracks of a mix): adds the ones not yet in the cart. */
export function AddAllToCartButton({ offers, className, label }: { offers: BuyOffer[]; className?: string; label?: string }) {
  const items = useCart()
  const missing = offers.filter((o) => !items.some((i) => i.slug === o.productSlug))
  if (offers.length < 2) return null
  // What the cart total grows by, multi-buy discount included.
  const after = missing.map(toCartItem).reduce(withItem, items)
  const total = formatMoney(cartTotal(after) - cartTotal(items), offers[0].currency ?? 'EUR')
  return (
    <button type="button" className={className} data-in-cart={missing.length ? undefined : ''} onClick={() => (missing.length ? addOffers(missing) : openCart())}>
      {missing.length ? <FaCartPlus aria-hidden="true" /> : <FaCheck aria-hidden="true" />}{' '}
      {missing.length ? `${label ?? 'Add all to cart'} · ${missing.length} × WAV · ${total}` : 'All in cart · open cart'}
    </button>
  )
}
