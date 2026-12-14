import { z } from 'zod';
export const perfumes = [
  { slug: 'ambre', name: 'Ambre Nuit', price: 165, family: 'Amber · Woody', mood: 'Warm', description: 'Resin and smoke held in a glass of late afternoon.', top: 'Bergamot, pink pepper', heart: 'Labdanum, tonka', base: 'Smoked vanilla, oud', unique: false },
  { slug: 'rose', name: 'Rose Lune', price: 170, family: 'Floral · Musky', mood: 'Romantic', description: 'A rose that only opens after the lights go out.', top: 'Lychee, pink pepper', heart: 'Turkish rose, peony', base: 'White musk, ambrette', unique: false },
  { slug: 'galet', name: 'Galet', price: 160, family: 'Mineral · Green', mood: 'Fresh', description: 'The cool weight of a river stone still holding the day.', top: 'Fig leaf, bergamot', heart: 'Mineral accord, iris', base: 'Vetiver, cashmeran', unique: false },
  { slug: 'saphir', name: 'Saphir Nocturne', price: 480, family: 'Woody · Aromatic', mood: 'Deep', description: 'Blue hour, bottled the moment it starts to deepen.', top: 'Bergamot, juniper', heart: 'Blue iris, violet leaf', base: 'Guaiac wood, ambergris', unique: false },
  { slug: 'souverain', name: 'Le Souverain', price: 5000, family: 'Haute parfumerie', mood: 'Opulent', description: 'One flacon, cut once, for the person who needs no introduction.', top: 'Saffron, Calabrian bergamot', heart: 'Rose de Mai, orris butter', base: 'Aged oud, Mysore sandalwood', unique: true },
];
export type Perfume = typeof perfumes[number];
export const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
export const contactSchema = z.object({ name: z.string().trim().min(1, 'Please enter your name.').max(100), email: z.email('Please enter a valid email address.').max(255), message: z.string().trim().min(10, 'Please write at least 10 characters.').max(1000) });
export type CartItem = { slug: string; quantity: number };
export const cartSchema = z.array(z.object({ slug: z.string(), quantity: z.number().int().min(1).max(99) })).max(4);
export function changeCart(items: CartItem[], slug: string, delta: number): CartItem[] {
  const product = perfumes.find(p => p.slug === slug);
  if (!product || product.unique || !Number.isInteger(delta)) return items;
  const current = items.find(p => p.slug === slug);
  const quantity = Math.min(99, Math.max(0, (current?.quantity ?? 0) + delta));
  const remaining = items.filter(p => p.slug !== slug);
  return quantity > 0 ? [...remaining, { slug, quantity }] : remaining;
}
export const pageHead = (title: string, description: string) => ({ meta: [{ title: `${title} — DU Jardin` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — DU Jardin` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] });
