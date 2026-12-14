import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Catalog } from '@/components/shop/catalog';
import { pageHead, perfumes } from '@/lib/perfumes';

export const Route = createFileRoute('/')({ head: () => pageHead('The Night Collection', 'Discover the immersive basalt showroom, four small-batch perfume extraits and one pièce unique. Explore the collection from DU Jardin.'), component: Index });

const pillars = [
  { title: 'Made in small batches', text: 'Each extrait is blended in limited runs, so every flacon is filled with care rather than at speed.' },
  { title: 'Sculptural flacons', text: 'The bottle is part of the composition: glass, stone and metal shaped to live on a shelf long after the last drop.' },
  { title: 'Extrait concentration', text: 'Our perfumes are made at extrait strength — richer on skin, slower to unfold, closer to the wearer.' },
];

const figures = [
  { value: '04', label: 'Extraits in the night collection' },
  { value: '01', label: 'Pièce unique, made once' },
  { value: '100', label: 'Millilitres in every flacon' },
  { value: 'Nº1', label: 'Our first collection' },
];

const ritual = [
  { step: '01', title: 'Choose by the hour', text: 'Warm and resinous for late evenings, mineral and green for the first cool hours after sunset.' },
  { step: '02', title: 'Apply to pulse points', text: 'A touch at the wrists, the base of the throat and behind the ears. Let it rest — never rub it in.' },
  { step: '03', title: 'Let it unfold', text: 'An extrait opens slowly. The heart arrives within the hour; the base stays close to skin long after.' },
];

const moods = perfumes.filter(p => !p.unique);

function Index() {
  return <>
    <section className="showroom-hero" aria-label="The night collection showroom">
      <iframe title="The night collection — interactive perfume showroom" src="/showroom/index.html?embedded=1" allow="autoplay" className="showroom-frame" />
      <a href="#collection" className="scroll-cue">Discover the collection <ArrowDown size={15} /></a>
    </section>
    <div className="collection-intro"><span>Extrait de parfum</span><span>Made in small batches</span><span>Four extraits · One pièce unique</span></div>

    <section className="shop-section" id="collection">
      <div className="section-heading">
        <div><span className="eyebrow">The night collection · Nº1</span><h2>A scent for every<br /><em>shade of night.</em></h2></div>
        <div><p>Intimate compositions. Sculptural flacons.<br />Find the fragrance that feels like you.</p><Link to="/products" className="text-link">Explore all fragrances <ArrowUpRight size={17} /></Link></div>
      </div>
      <Catalog />
    </section>

    <section className="shop-section about-brief" id="about" aria-labelledby="about-brief-title">
      <div className="about-brief-lead">
        <span className="eyebrow">About DU Jardin</span>
        <h2 id="about-brief-title">A small maison<br />with a <em>long memory.</em></h2>
        <p>DU Jardin is a perfume house built around the quiet hours. We make a handful of fragrances and give each one the time, materials and flacon it deserves — perfume meant to be kept, not simply used.</p>
        <Link to="/about" className="text-link">Read our story <ArrowUpRight size={17} /></Link>
      </div>
      <ol className="pillar-list">
        {pillars.map((pillar, i) => <li key={pillar.title}><span className="pillar-index">{['I', 'II', 'III'][i]}</span><div><h3>{pillar.title}</h3><p>{pillar.text}</p></div></li>)}
      </ol>
      <dl className="figure-row">
        {figures.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </dl>
    </section>

    <section className="night-banner" aria-labelledby="night-banner-title">
      <video className="night-banner-smoke" autoPlay muted loop playsInline poster="/showroom/img/wall.jpg" aria-hidden="true" tabIndex={-1}>
        <source src="/showroom/img/smoke.webm" type="video/webm" />
        <source src="/showroom/img/smoke.mp4" type="video/mp4" />
      </video>
      <div className="night-banner-copy">
        <span className="eyebrow">Made after dark</span>
        <h2 id="night-banner-title">For the hours after<br />the <em>lights go down.</em></h2>
        <p>Resin, petal, stone and blue wood. Four ways to wear the evening — and one flacon that exists only once.</p>
        <div className="night-banner-actions">
          <Button asChild className="shop-action"><Link to="/products">Shop the collection <ArrowUpRight /></Link></Button>
          <Button asChild variant="outline" className="shop-action"><Link to="/contact">Request a private viewing <ArrowUpRight /></Link></Button>
        </div>
      </div>
      <img className="night-banner-flacon" src="/showroom/img/saphir.jpg" alt="Saphir Nocturne flacon lit in a basalt niche" loading="lazy" />
    </section>

    <section className="shop-section mood-section" aria-labelledby="mood-title">
      <div className="section-heading">
        <div><span className="eyebrow">Find your fragrance</span><h2 id="mood-title">Choose by <em>mood.</em></h2></div>
        <div><p>Not sure where to begin? Start with how you want the evening to feel, and let the notes follow.</p></div>
      </div>
      <div className="mood-grid">
        {moods.map(p => <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className={`mood-tile perfume-${p.slug}`}>
          <img src={`/showroom/img/${p.slug}.jpg`} alt="" loading="lazy" />
          <span className="mood-word">{p.mood}</span>
          <span className="mood-meta"><strong>{p.name}</strong><span>{p.family}</span></span>
          <span className="photo-arrow"><ArrowUpRight size={18} /></span>
        </Link>)}
      </div>
    </section>

    <section className="shop-section editorial">
      <div className="editorial-photo"><img src="/showroom/img/galet.jpg" alt="Galet in a softly lit, chiselled stone niche" loading="lazy" /></div>
      <div><span className="eyebrow">The art of the maison</span><h2>Quiet objects.<br /><em>Lasting impressions.</em></h2><p>We believe a perfume should be more than a passing note. From the first touch of glass to the last trace on skin, every detail is part of the experience.</p><p>Born from contrasts: stone and light, softness and depth, the familiar and the unexpected.</p><Button asChild variant="outline" className="shop-action"><Link to="/about">Inside the maison <ArrowUpRight /></Link></Button></div>
    </section>

    <section className="unique-feature"><img src="/showroom/img/souverain.jpg" alt="Le Souverain, a unique crystal flacon wrapped in gold filigree" loading="lazy" /><div><span className="eyebrow">Haute parfumerie · 1 of 1</span><h2>Le <em>Souverain.</em></h2><p>A singular expression of fragrance and haute joaillerie. Not a collection. A collector’s piece.</p><Button asChild variant="outline" className="shop-action"><Link to="/products/$slug" params={{ slug: 'souverain' }}>Discover the pièce unique <ArrowUpRight /></Link></Button></div></section>

    <section className="shop-section ritual-section" aria-labelledby="ritual-title">
      <div className="section-heading">
        <div><span className="eyebrow">How to wear an extrait</span><h2 id="ritual-title">The evening <em>ritual.</em></h2></div>
        <div><p>Extrait de parfum is the most concentrated form of fragrance. A little goes a long way — here is how to get the most from it.</p></div>
      </div>
      <ol className="ritual-steps">
        {ritual.map(r => <li key={r.step}><span>{r.step}</span><h3>{r.title}</h3><p>{r.text}</p></li>)}
      </ol>
    </section>
  </>;
}
