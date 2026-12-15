import { useState, type FormEvent } from 'react';
import { api } from '../api';
import { SITE, waLink } from '../config';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | string>('idle');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus('sending');
    try {
      await api.quote({ name: String(f.get('name')), phone: String(f.get('phone')), message: String(f.get('message')) });
      setStatus('done');
    } catch (err) {
      setStatus((err as Error).message);
    }
  };

  const field = 'mt-1 w-full rounded-lg border border-night/20 bg-white px-3 py-2';

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 grid gap-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold">Demander un devis</h1>
        <p className="mt-3 text-night/75">Laissez votre numéro, nous vous rappelons. Pour une réponse immédiate, écrivez-nous sur WhatsApp.</p>
        <ul className="mt-6 space-y-1 text-sm">
          <li>{SITE.phone}</li><li>{SITE.address}</li><li>{SITE.hours}</li>
        </ul>
        <a href={waLink('Bonjour, j’aimerais un devis.')} className="mt-6 inline-block rounded-full bg-leaf px-6 py-3 font-semibold text-white">Discuter sur WhatsApp</a>
      </div>
      {status === 'done' ? (
        <p role="status" className="rounded-xl bg-sky p-6 font-semibold">Demande envoyée. Nous vous rappelons très vite.</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-semibold">Nom<input name="name" required className={field} /></label>
          <label className="block text-sm font-semibold">Téléphone<input name="phone" type="tel" required className={field} /></label>
          <label className="block text-sm font-semibold">Votre besoin<textarea name="message" rows={4} className={field} /></label>
          {status !== 'idle' && status !== 'sending' && <p role="alert" className="text-sm text-red-700">{status}</p>}
          <button disabled={status === 'sending'} className="rounded-lg bg-night px-6 py-3 font-semibold text-white disabled:opacity-60">Envoyer ma demande</button>
        </form>
      )}
    </section>
  );
}
