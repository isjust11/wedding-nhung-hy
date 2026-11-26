'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { text } from './fields';
import { useNhungHy } from './context';

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function Rsvp() {
  const { data, t, guestName, eventSlug } = useNhungHy();
  const [name, setName] = useState('');
  const [attending, setAttending] = useState(true);
  const [side, setSide] = useState<'groom' | 'bride'>('groom');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const deadline = text(data.rsvpDeadline);

  useEffect(() => {
    if (guestName) setName((current) => current || guestName);
  }, [guestName]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.nameRequired);
      return;
    }
    setError('');
    if (!eventSlug) {
      setStatus('done');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          attending,
          guests: attending ? 1 : 0,
          note: side === 'groom' ? t.groomGuest : t.brideGuest,
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.error || body?.message || t.errorGeneric);
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : t.errorGeneric);
    }
  };

  return (
    <section className="nh-section nh-section--paper" id="nh-rsvp">
      <p className="nh-kicker">RSVP</p>
      <h2 className="nh-title">{t.rsvp}</h2>
      {deadline ? (
        <p className="nh-lead">
          {t.rsvpBefore} {deadline}
        </p>
      ) : null}

      {status === 'done' ? (
        <div>
          <p className="nh-thanks">{t.thanks}</p>
          {!eventSlug ? <small className="nh-preview">{t.previewNote}</small> : null}
        </div>
      ) : (
        <form className="nh-rsvp" onSubmit={submit} noValidate>
          <label className="nh-label" htmlFor="nh-rsvp-name">
            {t.nameLabel}
          </label>
          <input
            id="nh-rsvp-name"
            className="nh-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.nameLabel}
            autoComplete="name"
            maxLength={80}
          />

          <p className="nh-label">{t.attendingLabel}</p>
          <div className="nh-radios" role="radiogroup">
            {[
              { value: true, label: t.yes },
              { value: false, label: t.no },
            ].map((opt) => (
              <label key={String(opt.value)} className={`nh-radio${attending === opt.value ? ' is-on' : ''}`}>
                <input
                  type="radio"
                  name="attending"
                  checked={attending === opt.value}
                  onChange={() => setAttending(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>

          <p className="nh-label">{t.guestOf}</p>
          <div className="nh-radios" role="radiogroup">
            {[
              { value: 'groom' as const, label: t.groomGuest },
              { value: 'bride' as const, label: t.brideGuest },
            ].map((opt) => (
              <label key={opt.value} className={`nh-radio${side === opt.value ? ' is-on' : ''}`}>
                <input type="radio" name="side" checked={side === opt.value} onChange={() => setSide(opt.value)} />
                {opt.label}
              </label>
            ))}
          </div>

          {error ? <p className="nh-error">{error}</p> : null}
          <button type="submit" className="nh-submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.sending : t.submit}
          </button>
        </form>
      )}
    </section>
  );
}
