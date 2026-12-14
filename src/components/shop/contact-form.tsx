import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Download } from 'lucide-react';
import { contactSchema } from '@/lib/perfumes';
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({ name: form.get('name'), email: form.get('email'), message: form.get('message') });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Please check your enquiry.'); setSaved(false); return; }
    setError('');
    const data = parsed.data;
    const url = URL.createObjectURL(new Blob([`DU Jardin — Enquiry\nName: ${data.name}\nEmail: ${data.email}\n\n${data.message}`], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'jardin-enquiry.txt'; link.click(); URL.revokeObjectURL(url); setSaved(true);
  }
  return <form className={`enquiry-form ${compact ? 'compact' : ''}`} onSubmit={submit}>
    <div className="form-pair"><label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Name" /></label><label>Email address<input name="email" type="email" required maxLength={255} autoComplete="email" placeholder="Email" /></label></div>
    <label>Your enquiry<textarea name="message" required minLength={10} maxLength={1000} rows={compact ? 2 : 4} placeholder="A fragrance, a question, a private viewing…" /></label>
    <p className="form-note">Enquiries are not sent yet. Save a draft while our contact details are being confirmed.</p>
    <Button type="submit" variant="outline" className="shop-action">Save enquiry <Download size={15} /></Button>
    {error && <p role="alert" className="form-error">{error}</p>}{saved && <p role="status">Your enquiry has been downloaded, not sent. <ArrowUpRight size={14} className="inline" /></p>}
  </form>;
}
