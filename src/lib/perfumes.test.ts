import { describe, expect, it } from 'vitest';
import { changeCart, contactSchema, perfumes, money } from './perfumes';
describe('Night collection shopping rules', () => {
  it('formats prices and bag subtotals in INR with Indian grouping', () => { expect(money(165)).toBe('₹165'); expect(money(5000)).toBe('₹5,000'); expect(money(100000)).toBe('₹1,00,000'); expect(money(165 * 2)).toBe('₹330'); });
  it.each([['ambre', 165], ['rose', 170], ['galet', 160], ['saphir', 480], ['souverain', 5000]])('%s uses its stated price', (slug, price) => { expect(perfumes.find(p => p.slug === slug)?.price).toBe(price); });
  it('adds and adjusts perfume quantities', () => { const cart = changeCart([], 'ambre', 1); expect(cart).toEqual([{ slug: 'ambre', quantity: 1 }]); expect(changeCart(cart, 'ambre', 1)).toEqual([{ slug: 'ambre', quantity: 2 }]); expect(changeCart(cart, 'ambre', -1)).toEqual([]); });
  it('does not sell the pièce unique through the bag', () => { expect(changeCart([], 'souverain', 1)).toEqual([]); expect(perfumes.find(p => p.slug === 'souverain')?.unique).toBe(true); });
  it('rejects invalid perfume identifiers', () => { expect(changeCart([], 'missing', 1)).toEqual([]); });
  it('validates enquiry input instead of accepting an invalid email', () => { expect(contactSchema.safeParse({ name: 'A Reader', email: 'invalid', message: 'A private viewing please.' }).success).toBe(false); expect(contactSchema.safeParse({ name: 'A Reader', email: 'reader@example.com', message: 'A private viewing please.' }).success).toBe(true); });
});
