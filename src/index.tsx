'use client';

export { default } from './NhungHyTemplate';
export { resolveThemeTokens, themeToCssVars, NHUNG_HY_DEFAULT_THEME } from './theme';
export type { ThemeTokens } from './theme';
export type { NhungHyEventData } from './fields';

export const templateId = 'wedding-template-1' as const;

export const templateMeta = {
  id: templateId,
  name: 'Nhung Hỷ — Song hỷ nhung đỏ',
  description:
    'Thiệp truyền thống Á Đông: phong bì đỏ dấu sáp, cửa vàng 囍, ấn triện hai họ, quạt ảnh và phong bao mừng cưới.',
};
