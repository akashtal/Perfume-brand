import { createFileRoute } from '@tanstack/react-router';
import { ContactForm } from '@/components/shop/contact-form';
import { pageHead } from '@/lib/perfumes';
export const Route = createFileRoute('/contact')({ head: () => pageHead('Contact the Maison', 'Enquire about our fragrances, your selection or a private viewing of Le Souverain.'), component: Contact });
function Contact() { return <section className="shop-section contact-page"><div className="page-heading"><span className="eyebrow">Contact the maison</span><h1>Let’s begin<br />a <em>conversation.</em></h1><p>For a fragrance recommendation, a question about your selection, or a private viewing of Le Souverain.</p><div className="contact-details"><p>Phone — <a href="tel:9365224458">9365224458</a></p><p>Email — to be confirmed</p><p>Atelier address — to be confirmed</p></div></div><div className="contact-form-area"><h2>Write to us.</h2><ContactForm /></div></section>; }
