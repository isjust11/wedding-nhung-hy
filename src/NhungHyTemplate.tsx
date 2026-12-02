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
import Rsvp from './Rsvp';
import Gifts from './Gifts';
import Footer from './Footer';
import Dock from './Dock';
import Reveal from './Reveal';
import SectionBreak from './SectionBreak';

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
  const [musicStarted, setMusicStarted] = useState(false);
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

  const startMusic = useCallback(() => {
    if (!effects.musicEnabled) return;
    music.start();
    setMusicStarted(true);
  }, [effects.musicEnabled, music]);

  const finishOpen = useCallback(() => {
    setOpened(true);
    window.setTimeout(playConfetti, 250);
    window.setTimeout(() => {
      document.getElementById('nh-top')?.scrollIntoView({ behavior: lowPower ? 'auto' : 'smooth', block: 'start' });
    }, lowPower ? 80 : 420);
  }, [lowPower, playConfetti]);

  const openInvite = useCallback(() => {
    if (opening || opened) return;
    startMusic();
    setOpening(true);
    window.setTimeout(finishOpen, lowPower ? 200 : 900);
  }, [finishOpen, lowPower, opened, opening, startMusic]);

  const toggleSound = () => {
    if (!musicStarted) startMusic();
    else music.toggleMute();
  };

  // Outside `.nh-column` (overflow: clip) so particles can fill the viewport.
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
                <main id="nh-main">
                  {/* Cover story */}
                  <Reveal delay={0.05}>
                    <Hero />
                  </Reveal>

                  {/* Who is inviting */}
                  <Reveal delay={0.04}>
                    <Families />
                  </Reveal>
                  <SectionBreak />

                  {/* The couple */}
                  <Reveal>
                    <Couple />
                  </Reveal>
                  <SectionBreak />

                  {/* When & where */}
                  <Reveal>
                    <Meta />
                  </Reveal>
                  <Reveal>
                    <Events />
                  </Reveal>
                  <Reveal>
                    <Schedule />
                  </Reveal>
                  <SectionBreak />

                  {/* Memories */}
                  <Reveal>
                    <Gallery />
                  </Reveal>
                  <SectionBreak />

                  {/* Guest actions */}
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
                  playing={musicStarted && !music.muted}
                  onToggleSound={toggleSound}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </NhungHyProvider>
  );
}
