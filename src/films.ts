import { NH, resolveAsset } from './assets';
import { imageUrl, isFieldVisible, list, text, type NhungHyEventData } from './fields';

export type Film = {
  title: string;
  url: string;
  poster: string;
  youtubeId?: string;
};

function filmSource(raw: string): Pick<Film, 'url' | 'youtubeId'> | null {
  if (!/^(https?:\/\/|\/(?!\/))/i.test(raw)) return null;
  let url: URL;
  try {
    url = new URL(raw, 'https://invite.local');
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^(www\.|m\.)/, '');
  if (!['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host)) {
    return { url: resolveAsset(raw) };
  }
  const [, route, id] = url.pathname.split('/');
  const youtubeId = host === 'youtu.be' ? route
    : route === 'watch' ? url.searchParams.get('v')
    : ['embed', 'shorts', 'live'].includes(route) ? id : null;
  if (!youtubeId || !/^[\w-]{11}$/.test(youtubeId)) return null;
  return { url: `https://www.youtube.com/watch?v=${youtubeId}`, youtubeId };
}

export function weddingFilms(data: NhungHyEventData, fallbackTitle: string): Film[] {
  if (!isFieldVisible(data.videos)) return [];
  const entries = data.videos == null && isFieldVisible(data.videoUrl)
    ? [text(data.videoUrl)]
    : list(data.videos);
  const cover = imageUrl(data.couplePhoto) || imageUrl(data.coverImage) || NH.cover;
  const films: Film[] = [];
  for (const item of entries) {
    if (!item || !isFieldVisible(item)) continue;
    const source = filmSource(typeof item === 'string' ? item.trim() : text(item.url));
    if (!source) continue;
    const title = typeof item === 'string' ? '' : text(item.title);
    const poster = typeof item === 'string' ? '' : imageUrl(item.poster);
    films.push({
      ...source,
      title: title || `${fallbackTitle} ${films.length + 1}`,
      poster: resolveAsset(poster || cover),
    });
  }
  return films;
}
