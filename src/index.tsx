'use client';

export { default } from './NhungHyTemplate';
export { resolveThemeTokens, themeToCssVars, NHUNG_HY_DEFAULT_THEME } from './theme';
export type { ThemeTokens } from './theme';
export type { NhungHyEventData } from './fields';

export const templateId = 'wedding-nhung-hy' as const;

export const templateMeta = {
  id: templateId,
  name: 'Nhung Hỷ — Song hỷ nhung đỏ',
  description:
    'Thiệp đỏ nhung với chữ Hỷ viền vàng, ảnh cưới khung vòm, album và danh sách phim cưới.',
};
