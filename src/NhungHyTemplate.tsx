'use client';

import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AmbientFloaters, AutoScroll, useConfettiPlayer, useInviteMusic } from '@eventlab/effects';
import { NhungHyProvider, useGuestName, useLowPower, type NhungHyContextValue } from './context';
import { dictFor, resolveLocale, text, type NhungHyEventData } from './fields';
import {
  DOUBLE_HAPPINESS_FONT_HREF,
  fontStylesheets,
  readInviteEffects,
  readStoredThemeCss,
  resolveThemeTokens,
  themeToCssVars,
} from './theme';
import { NH } from './assets';
import { NHUNG_HY_CSS } from './styles';
import Envelope from './Envelope';
import Hero from './Hero';
import Families from './Families';
import Couple from './Couple';
import Meta from './Meta';
import Events from './Events';
import Schedule from './Schedule';
import Gallery from './Gallery';
import { weddingFilms } from './films';
import Videos from './Videos';
import MediaViewer from './MediaViewer';
import Rsvp from './Rsvp';
import Gifts from './Gifts';
import Footer from './Footer';
import Dock from './Dock';
import Reveal from './Reveal';

function FontLinks({ hrefs }: { hrefs: string[] }) {
  useEffect(() => {
    const nodes: HTMLLinkElement[] = [];
    for (const href of hrefs) {
      if (document.querySelector(`link[data-nh-font="${href}"]`)) continue;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.dataset.nhFont = href;
      document.head.appendChild(link);
      nodes.push(link);
    }
    return () => {
      nodes.forEach((n) => n.remove());
    };
  }, [hrefs]);
  return null;
}

export default function NhungHyTemplate({
  data: raw,
  eventSlug,
  isEditing = false,
}: {
  data: NhungHyEventData | Record<string, unknown>;
  eventSlug?: string;
  isEditing?: boolean;
}) {
  const data = raw as NhungHyEventData;
  const record = raw as Record<string, unknown>;
  const tokens = useMemo(() => resolveThemeTokens(record), [record]);
  const effects = readInviteEffects(record);
  const storedCss = readStoredThemeCss(record);
  const guestName = useGuestName();
  const lowPower = useLowPower();
  const fontHrefs = useMemo(
    () => Array.from(new Set([...fontStylesheets(tokens), DOUBLE_HAPPINESS_FONT_HREF])),
    [tokens],
  );

  const [opened, setOpened] = useState(!effects.gate || isEditing);
  const [opening, setOpening] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [filmIndex, setFilmIndex] = useState<number | null>(null);
  const music = useInviteMusic(effects.musicEnabled, effects.musicUrl);
  const playConfetti = useConfettiPlayer(effects.confetti && !lowPower);

  const ctx = useMemo<NhungHyContextValue>(() => {
    const { lang } = resolveLocale(data.locale);
    const liveSlug = eventSlug && eventSlug !== 'preview' ? eventSlug : undefined;
    return {
      data,
      t: dictFor(lang),
      lang,
      groom: text(data.groomName),
      bride: text(data.brideName),
      guestName,
      eventSlug: liveSlug,
      isEditing,
      lowPower,
    };
  }, [data, eventSlug, guestName, isEditing, lowPower]);

  const films = useMemo(() => weddingFilms(data, ctx.t.films), [data, ctx.t]);
  const watching = filmIndex !== null && !!films[filmIndex];
  const playing = effects.musicEnabled && musicOn && !watching;

  // Keep the guest's choice separate from the temporary mute while a film is open.
  useEffect(() => {
    if (music.muted === playing) music.toggleMute();
  }, [music.muted, music.toggleMute, playing]);

  const startMusic = useCallback(() => {
    if (!effects.musicEnabled) return;
    music.start();
    setMusicOn(true);
  }, [effects.musicEnabled, music]);

  const finishOpen = useCallback(() => {
    setOpened(true);
    window.setTimeout(playConfetti, 250);
  }, [playConfetti]);

  const openInvite = useCallback(() => {
    if (opening || opened) return;
    startMusic();
    setOpening(true);
    window.setTimeout(finishOpen, lowPower ? 200 : 900);
  }, [finishOpen, lowPower, opened, opening, startMusic]);

  const toggleSound = () => {
    if (musicOn) setMusicOn(false);
    else startMusic();
  };

  // Outside `.nh-column` (overflow: clip) so particles can fill the viewport.
  // Still show when OS prefers reduced motion — creator toggled the effect on;
  // density drops via petalCount/heartCount instead of hiding completely.
  const ambient = opened && !isEditing && (effects.petals || effects.hearts);

  return (
    <NhungHyProvider value={ctx}>
      <FontLinks hrefs={fontHrefs} />
      <style>{NHUNG_HY_CSS}</style>
      {storedCss ? <style>{storedCss}</style> : null}
      <MotionConfig reducedMotion={lowPower ? 'always' : 'user'}>
        <div
          className="nh el-invite-root"
          data-el-theme="1"
          data-template="wedding-nhung-hy"
          style={{
            ...themeToCssVars(tokens),
            ['--nh-velvet-img' as string]: `url(${NH.velvet})`,
            minHeight: '100%',
          }}
        >
          <Envelope open={opened} opening={opening} onOpen={openInvite} />

          {ambient ? (
            <AmbientFloaters
              petals={effects.petals}
              hearts={effects.hearts}
              palette="gold"
              zIndex={40}
              petalCount={lowPower ? 8 : 18}
              heartCount={lowPower ? 3 : 5}
            />
          ) : null}

          <AnimatePresence>
            {opened ? (
              <motion.div
                className="nh-column"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75 }}
              >
                <AutoScroll enabled={effects.autoScroll && !isEditing} speed={effects.autoScrollSpeed} />
                <main>
                  <Reveal delay={0.05}>
                    <Hero hasFilms={films.length > 0} />
                  </Reveal>
                  <Reveal delay={0.04}>
                    <Families />
                  </Reveal>
                  <Reveal>
                    <Couple />
                  </Reveal>
                  <Reveal>
                    <Meta />
                  </Reveal>
                  <Reveal>
                    <Events />
                  </Reveal>
                  <Reveal>
                    <Schedule />
                  </Reveal>
                  <Reveal>
                    <Gallery />
                  </Reveal>
                  {films.length > 0 && (
                    <Reveal>
                      <Videos films={films} onPlay={setFilmIndex} />
                    </Reveal>
                  )}
                  <Reveal>
                    <Rsvp />
                  </Reveal>
                  <Reveal>
                    <Gifts />
                  </Reveal>
                  <Reveal>
                    <Footer />
                  </Reveal>
                </main>
                <Dock
                  music={effects.musicEnabled}
                  playing={playing}
                  onToggleSound={toggleSound}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
          {watching && (
            <MediaViewer
              items={films}
              index={filmIndex}
              onSelect={setFilmIndex}
              onClose={() => setFilmIndex(null)}
            />
          )}
        </div>
      </MotionConfig>
    </NhungHyProvider>
  );
}
