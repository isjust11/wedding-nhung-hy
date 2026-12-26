import type { CSSProperties } from 'react';

export type FieldConfig = {
  display?: string;
  color?: string;
  font?: string;
  size?: string;
};

export type Field<T> = T | { type?: string; value?: T; defaul?: T; config?: FieldConfig; id?: number };

export type EventItem = {
  label: Field<string>;
  time: Field<string>;
  dateDisplay?: Field<string>;
  venue?: Field<string>;
  address?: Field<string>;
  mapsUrl?: Field<string>;
};

export type ScheduleItem = {
  time: Field<string>;
  label: Field<string>;
};

export type VideoItem = {
  url: Field<string>;
  title?: Field<string>;
  poster?: Field<string>;
};

export type GiftItem = {
  owner: Field<string>;
  bank: Field<string>;
  accountNumber: Field<string>;
  qrImage?: Field<string>;
};

export type NhungHyEventData = {
  theme?: unknown;
  coverImage?: Field<string>;
  envelopeTitle?: Field<string>;
  inviteHeadline?: Field<string>;
  groomName: Field<string>;
  brideName: Field<string>;
  groomTitle?: Field<string>;
  brideTitle?: Field<string>;
  eventDate: Field<string>;
  eventDateDisplay: Field<string>;
  lunarDate?: Field<string>;
  city: Field<string>;
  venue: Field<string>;
  address?: Field<string>;
  mapsUrl?: Field<string>;
  hosts?: Field<string>;
  welcomeLines?: Field<string[]>;
  groomFather?: Field<string>;
  groomMother?: Field<string>;
  groomAddress?: Field<string>;
  brideFather?: Field<string>;
  brideMother?: Field<string>;
  brideAddress?: Field<string>;
  groomPhoto?: Field<string>;
  bridePhoto?: Field<string>;
  couplePhoto?: Field<string>;
  events?: Field<EventItem[]>;
  schedule?: Field<ScheduleItem[]>;
  album?: Field<Array<string | { url?: Field<string>; image?: Field<string> }>>;
  videos?: Field<Array<string | VideoItem>>;
  videoUrl?: Field<string>;
  gifts?: Field<GiftItem[]>;
  rsvpDeadline?: Field<string>;
  footerMessage?: Field<string>;
  footerCredit?: Field<string>;
  locale?: Field<string>;
};

function isWrapped(field: unknown): field is { value?: unknown; defaul?: unknown; config?: FieldConfig } {
  return (
    !!field &&
    typeof field === 'object' &&
    !Array.isArray(field) &&
    ('type' in field || 'value' in field || 'defaul' in field)
  );
}

export function unwrap<T>(field: Field<T> | undefined): T | undefined {
  if (isWrapped(field)) return (field.value ?? field.defaul) as T | undefined;
  return field as T | undefined;
}

export function text(field: unknown): string {
  const value = unwrap(field as Field<unknown>);
  if (value == null || typeof value === 'object') return '';
  return String(value).trim();
}

export function list<T>(field: Field<T[]> | undefined): T[] {
  const value = unwrap(field) as unknown;
  if (Array.isArray(value)) return value as T[];
  if (typeof value === 'string' && value.trim().startsWith('[')) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

export function imageUrl(item: unknown): string {
  if (typeof item === 'string') return item.trim();
  if (item && typeof item === 'object' && !isWrapped(item)) {
    const obj = item as { url?: unknown; image?: unknown; src?: unknown };
    return text(obj.url) || text(obj.image) || text(obj.src);
  }
  return text(item);
}

export function isFieldVisible(field: unknown): boolean {
  if (field && typeof field === 'object' && 'enabled' in field && field.enabled === false) return false;
  if (!isWrapped(field) || field.config?.display == null) return true;
  const d = String(field.config.display);
  return d !== '0' && d !== 'false';
}

export function fieldStyle(field: unknown): CSSProperties | undefined {
  if (!isWrapped(field) || !field.config) return undefined;
  const { display, color, font, size } = field.config;
  const style: CSSProperties = {};
  if (display === '0' || display === 'false') style.display = 'none';
  if (color) style.color = color;
  if (font) style.fontFamily = font;
  if (size) style.fontSize = /^\d+(\.\d+)?$/.test(size) ? `${size}px` : size;
  return Object.keys(style).length ? style : undefined;
}

export function parseEventDate(field: unknown): Date | null {
  const raw = text(field);
  if (!raw) return null;
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? null : d;
}

export type Dict = {
  openEnvelope: string;
  openInvite: string;
  songHy: string;
  dear: string;
  families: string;
  groomSide: string;
  brideSide: string;
  ceremonies: string;
  schedule: string;
  calendar: string;
  gallery: string;
  albumTitle: string;
  films: string;
  filmTitle: string;
  playFilm: string;
  filmError: string;
  openFilm: string;
  previous: string;
  next: string;
  close: string;
  couple: string;
  dateAndPlace: string;
  weddingDay: string;
  ourCelebration: string;
  rsvp: string;
  rsvpBefore: string;
  nameLabel: string;
  nameRequired: string;
  attendingLabel: string;
  yes: string;
  no: string;
  guestOf: string;
  groomGuest: string;
  brideGuest: string;
  submit: string;
  sending: string;
  thanks: string;
  previewNote: string;
  errorGeneric: string;
  gifts: string;
  openGift: string;
  copy: string;
  copied: string;
  directions: string;
  musicOn: string;
  musicOff: string;
  top: string;
};

const VI: Dict = {
  openEnvelope: 'Mở phong bì',
  openInvite: 'Mở thiệp hỷ',
  songHy: 'Song hỷ lâm môn',
  dear: 'Kính gửi',
  families: 'Gia đình hai họ',
  groomSide: 'Nhà trai',
  brideSide: 'Nhà gái',
  ceremonies: 'Các nghi lễ',
  schedule: 'Chương trình',
  calendar: 'Lịch',
  gallery: 'Kỷ niệm',
  albumTitle: 'Album ảnh cưới',
  films: 'Phim cưới',
  filmTitle: 'Chuyện đôi mình',
  playFilm: 'Xem phim cưới',
  filmError: 'Không phát được video này.',
  openFilm: 'Mở video gốc',
  previous: 'Trước',
  next: 'Tiếp',
  close: 'Đóng',
  couple: 'Chú rể & Cô dâu',
  dateAndPlace: 'Thời gian & Địa điểm',
  weddingDay: 'Ngày chung đôi',
  ourCelebration: 'Tiệc mừng',
  rsvp: 'Xác nhận tham dự',
  rsvpBefore: 'Vui lòng xác nhận trước',
  nameLabel: 'Tên của bạn',
  nameRequired: 'Vui lòng nhập tên',
  attendingLabel: 'Bạn sẽ tham dự chứ?',
  yes: 'Sẽ đến',
  no: 'Rất tiếc',
  guestOf: 'Khách của',
  groomGuest: 'Nhà trai',
  brideGuest: 'Nhà gái',
  submit: 'Gửi xác nhận',
  sending: 'Đang gửi…',
  thanks: 'Đa tạ quý khách',
  previewNote: 'Bản xem trước — RSVP không được lưu',
  errorGeneric: 'Không gửi được. Thử lại nhé.',
  gifts: 'Mừng cưới',
  openGift: 'Mở phong bao mừng cưới',
  copy: 'Sao chép',
  copied: 'Đã chép',
  directions: 'Chỉ đường',
  musicOn: 'Bật nhạc',
  musicOff: 'Tắt nhạc',
  top: 'Lên đầu thiệp',
};

const EN: Dict = {
  openEnvelope: 'Open envelope',
  openInvite: 'Open invitation',
  songHy: 'Double happiness',
  dear: 'Dear',
  families: 'Both families',
  groomSide: "Groom's family",
  brideSide: "Bride's family",
  ceremonies: 'Ceremonies',
  schedule: 'Schedule',
  calendar: 'Calendar',
  gallery: 'Gallery',
  albumTitle: 'Wedding album',
  films: 'Wedding films',
  filmTitle: 'Our story',
  playFilm: 'Watch wedding films',
  filmError: 'This video could not be played.',
  openFilm: 'Open original video',
  previous: 'Previous',
  next: 'Next',
  close: 'Close',
  couple: 'Groom & Bride',
  dateAndPlace: 'When & Where',
  weddingDay: 'Our wedding day',
  ourCelebration: 'Our celebration',
  rsvp: 'RSVP',
  rsvpBefore: 'Please confirm before',
  nameLabel: 'Your name',
  nameRequired: 'Please enter your name',
  attendingLabel: 'Will you attend?',
  yes: 'Joyfully yes',
  no: 'Regretfully no',
  guestOf: 'Guest of',
  groomGuest: "Groom's side",
  brideGuest: "Bride's side",
  submit: 'Send RSVP',
  sending: 'Sending…',
  thanks: 'Thank you',
  previewNote: 'Preview — RSVP is not saved',
  errorGeneric: 'Could not send. Please try again.',
  gifts: 'Wedding gift',
  openGift: 'Open gift envelope',
  copy: 'Copy',
  copied: 'Copied',
  directions: 'Directions',
  musicOn: 'Play music',
  musicOff: 'Mute music',
  top: 'Back to top',
};

export function resolveLocale(field: unknown): { lang: 'vi' | 'en'; intl: string } {
  const raw = text(field).toLowerCase();
  if (raw.startsWith('en')) return { lang: 'en', intl: 'en-US' };
  return { lang: 'vi', intl: 'vi-VN' };
}

export function dictFor(lang: 'vi' | 'en'): Dict {
  return lang === 'en' ? EN : VI;
}
