import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ProductCard } from '@/components/shop/catalog';
import { perfumes, pageHead } from '@/lib/perfumes';
export const Route = createFileRoute('/products/')({ head: () => pageHead('The Collection', 'Discover four perfume extraits and a singular haute-joaillerie flacon. Explore notes, prices and the night collection.'), component: Products });
function Products() {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('collection');
  const products = perfumes.filter(p => filter === 'all' || (filter === 'extrait' ? !p.unique : p.unique)).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : perfumes.indexOf(a) - perfumes.indexOf(b));
  return <section className="shop-section collection-page"><div className="page-heading"><span className="eyebrow">Collection Nº1</span><h1>The night <em>collection.</em></h1><p>Four extraits. One pièce unique. Five ways to leave an impression.</p></div><div className="catalog-toolbar"><span>{products.length} fragrances</span><label>Collection<select aria-label="Filter collection" value={filter} onChange={e => setFilter(e.target.value)}><option value="all">All fragrances</option><option value="extrait">Extraits</option><option value="unique">Pièce unique</option></select></label><label>Sort by<select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="collection">Collection order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div><div className="product-grid">{products.map(p => <ProductCard key={p.slug} product={p} index={perfumes.indexOf(p)} />)}</div></section>;
}
