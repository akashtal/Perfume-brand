import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef, type ReactNode } from 'react';
import { ShoppingBag, X, Plus, Minus, ArrowUpRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, perfumes } from '@/lib/perfumes';
import { useStore } from './store';
import { ContactForm } from './contact-form';
export function ShopShell({ children }: { children: ReactNode }) {
  const { count, setOpen, notice } = useStore();
  const path = useRouterState({ select: s => s.location.pathname });
  return <div className="shop-site"><header className="shop-header"><Link to="/" className="brand"><strong>DU Jardin</strong></Link><nav aria-label="Main navigation"><Link to="/" className={path === '/' ? 'selected' : ''}>Home</Link><Link to="/products" className={path.startsWith('/products') ? 'selected' : ''}>Products</Link><Link to="/about" className={path === '/about' ? 'selected' : ''}>About</Link><Link to="/contact" className={path === '/contact' ? 'selected' : ''}>Contact</Link></nav><Button variant="ghost" className="bag-button" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} items`}><ShoppingBag size={17} /><span>Bag</span><span className="bag-count">{count}</span></Button></header>
    <main>{children}</main><Footer /><CartDrawer />{notice && <div className="cart-notice" role="status">{notice}<Button variant="link" onClick={() => setOpen(true)}>View bag <ArrowUpRight /></Button></div>}
  </div>;
}
function Footer() { return <footer className="shop-footer"><div className="footer-top"><div><span className="eyebrow">Stay close to the maison</span><h2>A conversation<br />worth <em>having.</em></h2><div className="contact-details"><p>Phone — <a href="tel:9365224458">9365224458</a></p><p>Email — to be confirmed</p><p>Atelier address — to be confirmed</p></div><nav aria-label="Footer navigation"><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></nav></div><ContactForm compact /></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DU Jardin</span><span>Made in small batches. Remembered for longer.</span><Link to="/" className="footer-brand">DU Jardin</Link></div></footer>; }
function CartDrawer() {
  const { items, change, open, setOpen } = useStore();
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const element = dialog.current; if (open && !element?.open) element?.showModal(); else if (!open && element?.open) element.close(); }, [open]);
  const total = items.reduce((sum, item) => sum + (perfumes.find(p => p.slug === item.slug)?.price ?? 0) * item.quantity, 0);
  return <dialog ref={dialog} className="cart-drawer" onCancel={() => setOpen(false)} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left) setOpen(false); } }}><div className="cart-head"><h2>Your bag</h2><Button variant="ghost" size="icon" aria-label="Close bag" onClick={() => setOpen(false)}><X /></Button></div>
    {items.length === 0 ? <div className="empty-bag"><ShoppingBag size={36} /><h3>A little room for the extraordinary.</h3><p>Your bag is empty.</p><Button asChild variant="outline" onClick={() => setOpen(false)}><Link to="/products">Explore the collection <ArrowUpRight /></Link></Button></div> : <><div className="cart-items">{items.map(item => { const p = perfumes.find(p => p.slug === item.slug); if (!p) return null; return <article className="cart-item" key={p.slug}><img src={`/showroom/img/${p.slug}.jpg`} alt={p.name} /><div><Link to="/products/$slug" params={{ slug: p.slug }} onClick={() => setOpen(false)}>{p.name}</Link><p>Extrait · 100 ml</p><strong>{money(p.price * item.quantity)}</strong><div className="quantity"><Button variant="ghost" size="icon" aria-label={`Decrease ${p.name}`} onClick={() => change(p.slug, -1)}><Minus /></Button><span>{item.quantity}</span><Button variant="ghost" size="icon" aria-label={`Increase ${p.name}`} disabled={item.quantity >= 99} onClick={() => change(p.slug, 1)}><Plus /></Button><Button variant="ghost" size="icon" aria-label={`Remove ${p.name}`} onClick={() => change(p.slug, -item.quantity)}><Trash2 /></Button></div></div></article>; })}</div><div className="cart-total"><span>Subtotal</span><strong>{money(total)}</strong></div><p className="form-note">This is a local shopping bag. Checkout and payments are not connected.</p><Button asChild className="shop-action" onClick={() => setOpen(false)}><Link to="/contact">Enquire about your selection <ArrowUpRight /></Link></Button></>}
  </dialog>;
}
