import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { perfumes, money, type Perfume } from '@/lib/perfumes';
import { useStore } from './store';
export function ProductCard({ product, index }: { product: Perfume; index: number }) {
  const { change } = useStore();
  return <article className={`product-card perfume-${product.slug}`}>
    <Link to="/products/$slug" params={{ slug: product.slug }} className="product-photo" aria-label={`Discover ${product.name}`}><span className="product-number">Nº0{index + 1}</span><img src={`/showroom/img/${product.slug}.jpg`} alt={`${product.name} flacon in a lit basalt niche`} loading="lazy" />{product.unique && <span className="unique-label">Pièce unique · 1 of 1</span>}<span className="photo-arrow"><ArrowUpRight size={20} /></span></Link>
    <div className="product-heading"><h3><Link to="/products/$slug" params={{ slug: product.slug }}>{product.name}</Link></h3><span>{money(product.price)}</span></div>
    <p className="product-family">{product.family} <span>·</span> {product.unique ? 'Pièce unique' : '100 ml extrait'}</p><p className="product-description">{product.description}</p>
    {product.unique ? <Button asChild variant="outline" className="shop-action"><Link to="/contact">Request a private viewing <ArrowUpRight /></Link></Button> : <Button variant="outline" className="shop-action" onClick={() => change(product.slug, 1)}>Add to Cart <Plus /></Button>}
  </article>;
}
export function Catalog({ limit }: { limit?: number }) { return <div className="product-grid">{perfumes.slice(0, limit ?? perfumes.length).map((p, index) => <ProductCard key={p.slug} product={p} index={index} />)}</div>; }
