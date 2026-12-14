import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { money, pageHead, perfumes } from '@/lib/perfumes';

export const Route = createFileRoute('/about')({ head: () => pageHead('The Maison', 'The story of DU Jardin: sculptural flacons, small-batch perfume and the quiet beauty of the night.'), component: About });

const values = [
  { title: 'Fewer, better', text: 'A short collection, made slowly. We would rather perfect four fragrances than release forty.' },
  { title: 'The object matters', text: 'Every flacon is designed as a sculpture in its own right — something to keep long after it is empty.' },
  { title: 'Contrast as a method', text: 'Cool against warm, mineral against floral. Each composition is built around one quiet tension.' },
  { title: 'Close to skin', text: 'Extrait strength means a fragrance that stays near the wearer — noticed by those who come close.' },
];

const process = [
  { step: 'I', title: 'The idea', text: 'Every perfume begins with a single moment of the night: a stone still warm from the sun, a rose after dark, the blue hour.' },
  { step: 'II', title: 'Composition', text: 'Top, heart and base are balanced so the fragrance changes on skin across the evening, rather than all at once.' },
  { step: 'III', title: 'Resting', text: 'Once blended, the extrait is left to settle before bottling, so the notes can round and come together.' },
  { step: 'IV', title: 'The flacon', text: 'Each bottle is filled, closed and finished by hand in small batches, then checked before it leaves the atelier.' },
];

const care = [
  'Keep your flacon away from direct sunlight and heat — a drawer or a cool shelf is ideal.',
  'Close the cap after each use to protect the fragrance from air.',
  'Apply to clean, moisturised skin; fragrance lasts longer on hydrated skin.',
  'Avoid storing perfume in the bathroom, where heat and humidity change constantly.',
];

const faqs = [
  { q: 'What is an extrait de parfum?', a: 'Extrait is the most concentrated form of fragrance. It is richer than an eau de parfum, wears closer to the skin and develops slowly over several hours.' },
  { q: 'What size are the flacons?', a: 'Every extrait in the night collection is presented in a 100 ml sculptural flacon.' },
  { q: 'Can I order online?', a: 'The bag on this site lets you gather your selection, but online checkout and payments are not connected yet. Send us an enquiry with your selection and the maison will reply personally.' },
  { q: 'How do I see Le Souverain?', a: 'Le Souverain is a one-of-one piece and is not sold through the bag. Request a private viewing through the contact page and we will arrange the details with you.' },
  { q: 'Which fragrance should I start with?', a: 'Choose by mood: Ambre Nuit for warmth, Rose Lune for romance, Galet for freshness and Saphir Nocturne for depth. If you are unsure, tell us what you usually wear and we will suggest one.' },
];

function About() {
  return <>
    <section className="shop-section about-opening"><div className="page-heading"><span className="eyebrow">The maison</span><h1>Not simply worn.<br /><em>Remembered.</em></h1><p>DU Jardin brings together the intimacy of fragrance and the permanence of an object.</p></div><img src="/showroom/img/souverain.jpg" alt="Le Souverain crystal and gold flacon" /></section>

    <section className="shop-section editorial"><img src="/showroom/img/galet.jpg" alt="Galet, a sculptural flacon with a river-pebble cap" loading="lazy" /><div><span className="eyebrow">A study in contrasts</span><h2>From stone.<br /><em>To skin.</em></h2><p>Cool mineral notes meet warm resins. Delicate petals meet the depth of oud. Each perfume in our first collection holds its own tension, its own private world.</p><p>Four extraits are made in small batches. Le Souverain stands apart: a one-of-one flacon that brings fragrance and haute joaillerie together.</p><Button asChild variant="outline" className="shop-action"><Link to="/products">Discover the collection <ArrowUpRight /></Link></Button></div></section>

    <section className="shop-section values-section" aria-labelledby="values-title">
      <div className="section-heading"><div><span className="eyebrow">What we believe</span><h2 id="values-title">Four quiet <em>principles.</em></h2></div><div><p>The ideas that shape every perfume, every flacon and every conversation with the maison.</p></div></div>
      <ul className="values-grid">{values.map(v => <li key={v.title}><h3>{v.title}</h3><p>{v.text}</p></li>)}</ul>
    </section>

    <section className="shop-section process-section" aria-labelledby="process-title">
      <div className="section-heading"><div><span className="eyebrow">From idea to flacon</span><h2 id="process-title">How a perfume <em>is made.</em></h2></div></div>
      <ol className="process-steps">{process.map(p => <li key={p.step}><span>{p.step}</span><h3>{p.title}</h3><p>{p.text}</p></li>)}</ol>
    </section>

    <section className="shop-section glance-section" aria-labelledby="glance-title">
      <div className="section-heading"><div><span className="eyebrow">The night collection · Nº1</span><h2 id="glance-title">The collection <em>at a glance.</em></h2></div><div><Link to="/products" className="text-link">Shop all fragrances <ArrowUpRight size={17} /></Link></div></div>
      <div className="glance-table" role="table" aria-label="Night collection overview">
        <div className="glance-row glance-head" role="row"><span role="columnheader">Fragrance</span><span role="columnheader">Mood</span><span role="columnheader">Top</span><span role="columnheader">Heart</span><span role="columnheader">Base</span><span role="columnheader">Price</span></div>
        {perfumes.map((p, i) => <div key={p.slug} className={`glance-row perfume-${p.slug}`} role="row">
          <span role="cell"><small>Nº0{i + 1}</small><Link to="/products/$slug" params={{ slug: p.slug }}>{p.name}</Link></span>
          <span role="cell" className="glance-mood">{p.mood}</span>
          <span role="cell" data-label="Top">{p.top}</span>
          <span role="cell" data-label="Heart">{p.heart}</span>
          <span role="cell" data-label="Base">{p.base}</span>
          <span role="cell">{money(p.price)}{p.unique && <small> · 1 of 1</small>}</span>
        </div>)}
      </div>
    </section>

    <section className="shop-section care-section" aria-labelledby="care-title">
      <div><span className="eyebrow">Care &amp; keeping</span><h2 id="care-title">Look after it, <em>and it lasts.</em></h2><ul className="care-list">{care.map(c => <li key={c}>{c}</li>)}</ul></div>
      <div><span className="eyebrow">Good to know</span><h2>Questions, <em>answered.</em></h2><div className="faq-list">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></div>
    </section>

    <section className="about-cta">
      <span className="eyebrow">Speak with the maison</span>
      <h2>A fragrance is best <em>chosen together.</em></h2>
      <p>Tell us what you usually wear, or what you are looking for, and we will help you find your scent. You can also call us on <a href="tel:9365224458">9365224458</a>.</p>
      <Button asChild className="shop-action"><Link to="/contact">Send an enquiry <ArrowUpRight /></Link></Button>
    </section>
  </>;
}
