import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/components/shop/store';
import { Catalog } from '@/components/shop/catalog';
import { perfumes, money, pageHead } from '@/lib/perfumes';
export const Route = createFileRoute('/products/$slug')({
  loader: ({ params }) => { const product = perfumes.find(p => p.slug === params.slug); if (!product) throw notFound(); return product; },
  head: ({ loaderData }) => pageHead(loaderData?.name ?? 'Fragrance unavailable', loaderData?.description ?? 'This fragrance could not be found.'),
  component: Product,
});
function Product() {
  const p = Route.useLoaderData(); const { change } = useStore();
  const number = perfumes.findIndex(product => product.slug === p.slug) + 1;
  return <><section className={`shop-section product-detail perfume-${p.slug}`}><Link to="/products" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link><div className="detail-grid"><div className="detail-photo"><img src={`/showroom/img/${p.slug}.jpg`} alt={`${p.name} perfume bottle`} /></div><div className="detail-copy"><span className="eyebrow">Nº0{number} — {p.unique ? 'Pièce unique' : 'Extrait de parfum'}</span><h1>{p.name}</h1><p className="detail-poem">{p.description}</p><span className="product-family">{p.family}</span><dl className="note-pyramid"><div><dt>Top</dt><dd>{p.top}</dd></div><div><dt>Heart</dt><dd>{p.heart}</dd></div><div><dt>Base</dt><dd>{p.base}</dd></div></dl><div className="detail-price"><strong>{money(p.price)}</strong><span>{p.unique ? 'PIÈCE UNIQUE · 1 OF 1' : 'EXTRAIT · 100 ML'}</span></div>{p.unique ? <Button asChild className="shop-action"><Link to="/contact">Request a private viewing <ArrowUpRight /></Link></Button> : <Button className="shop-action" onClick={() => change(p.slug, 1)}>Add to Cart <Plus /></Button>}<details><summary>The flacon</summary><p>{p.unique ? 'Hand-cut crystal, intricate gold filigree and a diamond-cut stopper. A single, singular creation.' : 'A sculptural glass flacon, designed as a lasting object. Presented as part of the night collection.'}</p></details><details><summary>Wearing your fragrance</summary><p>Apply gently to pulse points. Allow the fragrance to settle without rubbing. Store away from heat and direct light.</p></details></div></div></section><section className="shop-section related-section"><div className="section-heading"><span className="eyebrow">Another kind of night</span><h2>Continue <em>discovering.</em></h2></div><Catalog limit={3} /></section></>;
}
