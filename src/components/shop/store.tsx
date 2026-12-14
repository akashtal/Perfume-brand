import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { cartSchema, changeCart, perfumes, type CartItem } from '@/lib/perfumes';
const StoreContext = createContext<{ items: CartItem[]; change: (slug: string, delta: number) => void; count: number; open: boolean; setOpen: (open: boolean) => void; notice: string }>({ items: [], change: () => {}, count: 0, open: false, setOpen: () => {}, notice: '' });
export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    try { const parsed = cartSchema.safeParse(JSON.parse(localStorage.getItem('jardin-cart') ?? '[]')); if (parsed.success) setItems(parsed.data.filter(item => perfumes.some(p => p.slug === item.slug && !p.unique))); } catch { /* Storage can be unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem('jardin-cart', JSON.stringify(items)); } catch { /* Cart still works in memory. */ } } }, [items, ready]);
  const change = (slug: string, delta: number) => {
    setItems(prev => changeCart(prev, slug, delta));
    const p = perfumes.find(p => p.slug === slug && !p.unique);
    if (p && delta > 0) setNotice(`${p.name} added to your bag.`);
  };
  useEffect(() => { if (!notice) return; const timer = setTimeout(() => setNotice(''), 3000); return () => clearTimeout(timer); }, [notice]);
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      const frame = document.querySelector<HTMLIFrameElement>('.showroom-frame');
      if (event.origin !== window.location.origin || event.source !== frame?.contentWindow) return;
      const data = event.data;
      if (data?.type === 'jardin-add' && typeof data.slug === 'string') change(data.slug, 1);
      if (data?.type === 'jardin-bag') setOpen(true);
      if (data?.type === 'jardin-viewing') window.location.assign('/contact');
    };
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);
  return <StoreContext.Provider value={{ items, change, count: items.reduce((sum, p) => sum + p.quantity, 0), open, setOpen, notice }}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
