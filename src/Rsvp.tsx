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
    <section className="nh-section nh-section--paper nh-rsvp-section" id="nh-rsvp" aria-labelledby="nh-rsvp-title">
      <p className="nh-kicker">{t.rsvp}</p>
      <h2 id="nh-rsvp-title" className="nh-title nh-rsvp-section__title">
        {t.rsvp}
      </h2>
      <p className="nh-lead">{t.rsvpLead}</p>
      <span className="nh-rsvp-section__rule" aria-hidden="true" />
      {deadline ? (
        <p className="nh-rsvp-section__deadline">
          {t.rsvpBefore} <span>{deadline}</span>
        </p>
      ) : null}

      {status === 'done' ? (
        <div className="nh-rsvp-done">
          <p className="nh-thanks">{t.thanks}</p>
          {!eventSlug ? <small className="nh-preview">{t.previewNote}</small> : null}
        </div>
      ) : (
        <form className="nh-rsvp" onSubmit={submit} noValidate>
          <label className="nh-field" htmlFor="nh-rsvp-name">
            <span className="nh-field__label">{t.nameLabel}</span>
            <input
              id="nh-rsvp-name"
              className="nh-field__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder=" "
              autoComplete="name"
              maxLength={80}
            />
          </label>

          <div className="nh-field">
            <span className="nh-field__label">{t.attendingLabel}</span>
            <div className="nh-seg" role="group" aria-label={t.attendingLabel}>
              <button type="button" aria-pressed={attending} onClick={() => setAttending(true)}>
                {t.yes}
              </button>
              <button type="button" aria-pressed={!attending} onClick={() => setAttending(false)}>
                {t.no}
              </button>
            </div>
          </div>

          <div className="nh-field">
            <span className="nh-field__label">{t.guestOf}</span>
            <div className="nh-seg" role="group" aria-label={t.guestOf}>
              <button type="button" aria-pressed={side === 'groom'} onClick={() => setSide('groom')}>
                {t.groomGuest}
              </button>
              <button type="button" aria-pressed={side === 'bride'} onClick={() => setSide('bride')}>
                {t.brideGuest}
              </button>
            </div>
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
