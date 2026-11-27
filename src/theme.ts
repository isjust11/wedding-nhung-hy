import type { CSSProperties } from 'react';
import { isEffectEnabled } from '@eventlab/effects/catalog';

export type ThemeTokens = {
  accent: string;
  accentSoft: string;
  ink: string;
  muted: string;
  bg: string;
  bgSoft: string;
  onAccent: string;
  gold: string;
  velvet: string;
  fontDisplay: string;
  fontScript: string;
  fontBody: string;
  fontSans: string;
};

type ThemeBlob = Partial<ThemeTokens> & Record<string, unknown>;

/** Velvet red + gold — matched to Invio Nhung Hỷ type stack. */
export const NHUNG_HY_DEFAULT_THEME: ThemeTokens = {
  accent: '#9b1b2f',
  accentSoft: '#c45c6a',
  ink: '#2a1216',
  muted: '#7a555c',
  bg: '#fbf7f2',
  bgSoft: '#f3ebe3',
  onAccent: '#fff8f0',
  gold: '#d4af37',
  velvet: '#8e1b26',
  fontDisplay: '"Cormorant Garamond", "Times New Roman", serif',
  fontScript: '"Great Vibes", "Cormorant Garamond", cursive',
  fontBody: '"Be Vietnam Pro", system-ui, sans-serif',
  fontSans: '"Montserrat", "Be Vietnam Pro", system-ui, sans-serif',
};

const FONT_AXES: Record<string, string> = {
  'Cormorant Garamond': 'ital,wght@0,500;0,600;1,500;1,600',
  'Great Vibes': '',
  Montserrat: 'wght@400;500;600',
  'Be Vietnam Pro': 'wght@300;400;500;600',
  'Noto Serif SC': 'wght@700;900',
};

const NOT_ON_GOOGLE = new Set(['serif', 'sans-serif', 'cursive', 'monospace', 'system-ui']);

export function fontStylesheets(tokens: ThemeTokens): string[] {
  const families = [tokens.fontDisplay, tokens.fontScript, tokens.fontBody, tokens.fontSans, 'Noto Serif SC']
    .map((stack) => stack.split(',')[0]?.trim().replace(/^["']|["']$/g, '') || '')
    .filter((name) => name && !NOT_ON_GOOGLE.has(name.toLowerCase()));
  return Array.from(new Set(families)).map((name) => {
    const axes = FONT_AXES[name];
    const family = encodeURIComponent(name).replace(/%20/g, '+');
    const textParam = name === 'Noto Serif SC' ? '&text=%E5%9B%8D' : '';
    return `https://fonts.googleapis.com/css2?family=${family}${axes ? `:${axes}` : ''}&display=swap${textParam}`;
  });
}

export const DOUBLE_HAPPINESS_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@900&text=%E5%9B%8D&display=swap';

function readThemeBlob(raw: unknown): ThemeBlob {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return readThemeBlob(JSON.parse(raw));
    } catch {
      return {};
    }
  }
  if (typeof raw !== 'object') return {};
  const obj = raw as Record<string, unknown>;
  const { tokens, value, defaul, type, id: _id, css: _css, ...siblings } = obj;
  let inner: ThemeBlob = {};
  if (tokens && typeof tokens === 'object') inner = readThemeBlob(tokens);
  else if (type === 'RAW' || type === 'THEME') inner = readThemeBlob(value ?? defaul);
  else return obj as ThemeBlob;
  return { ...inner, ...(siblings as ThemeBlob) };
}

export function readTheme(data: Record<string, unknown> | null | undefined): ThemeBlob {
  return readThemeBlob(data?.theme);
}

export function resolveThemeTokens(data: Record<string, unknown>): ThemeTokens {
  const blob = readTheme(data);
  return {
    accent: String(blob.accent || NHUNG_HY_DEFAULT_THEME.accent),
    accentSoft: String(blob.accentSoft || NHUNG_HY_DEFAULT_THEME.accentSoft),
    ink: String(blob.ink || NHUNG_HY_DEFAULT_THEME.ink),
    muted: String(blob.muted || NHUNG_HY_DEFAULT_THEME.muted),
    bg: String(blob.bg || NHUNG_HY_DEFAULT_THEME.bg),
    bgSoft: String(blob.bgSoft || NHUNG_HY_DEFAULT_THEME.bgSoft),
    onAccent: String(blob.onAccent || NHUNG_HY_DEFAULT_THEME.onAccent),
    gold: String(blob.gold || NHUNG_HY_DEFAULT_THEME.gold),
    velvet: String(blob.velvet || NHUNG_HY_DEFAULT_THEME.velvet),
    fontDisplay: String(blob.fontDisplay || NHUNG_HY_DEFAULT_THEME.fontDisplay),
    fontScript: String(blob.fontScript || NHUNG_HY_DEFAULT_THEME.fontScript),
    fontBody: String(blob.fontBody || NHUNG_HY_DEFAULT_THEME.fontBody),
    fontSans: String(blob.fontSans || NHUNG_HY_DEFAULT_THEME.fontSans),
  };
}

export function themeToCssVars(tokens: ThemeTokens): CSSProperties {
  return {
    ['--el-accent' as string]: tokens.accent,
    ['--el-accent-soft' as string]: tokens.accentSoft,
    ['--el-ink' as string]: tokens.ink,
    ['--el-muted' as string]: tokens.muted,
    ['--el-bg' as string]: tokens.bg,
    ['--el-bg-soft' as string]: tokens.bgSoft,
    ['--el-on-accent' as string]: tokens.onAccent,
    ['--el-gold' as string]: tokens.gold,
    ['--el-velvet' as string]: tokens.velvet,
    ['--el-font-display' as string]: tokens.fontDisplay,
    ['--el-font-script' as string]: tokens.fontScript,
    ['--el-font-body' as string]: tokens.fontBody,
    ['--el-font-sans' as string]: tokens.fontSans,
    ['--el-primary-color' as string]: tokens.accent,
    ['--el-font-heading' as string]: tokens.fontDisplay,
    ['--el-background' as string]: tokens.bg,
  } as CSSProperties;
}

export function readInviteEffects(data: Record<string, unknown>) {
  const theme = readTheme(data);
  const speed = theme.autoScrollSpeed;
  return {
    gate: isEffectEnabled(theme, 'envelope'),
    confetti: isEffectEnabled(theme, 'confetti'),
    petals: isEffectEnabled(theme, 'petals'),
    hearts: isEffectEnabled(theme, 'hearts'),
    musicEnabled: isEffectEnabled(theme, 'music'),
    musicUrl: typeof theme.musicUrl === 'string' ? theme.musicUrl.trim() : '',
    autoScroll: isEffectEnabled(theme, 'auto-scroll'),
    autoScrollSpeed: (speed === 'slow' || speed === 'fast' ? speed : 'normal') as
      | 'slow'
      | 'normal'
      | 'fast',
  };
}

export function readStoredThemeCss(data: Record<string, unknown>): string {
  const theme = readTheme(data);
  return typeof theme.css === 'string' ? theme.css : '';
}
