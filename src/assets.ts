/**
 * Static assets live inside this package. Next (transpilePackages) bundles
 * them — no copy into the host `public/` folder is required.
 */
import velvet from '../assets/decor/nen-nhung.webp';
import envelopeClosed from '../assets/decor/phong-bi-dong.webp';
import envelopeOpen from '../assets/decor/phong-bi-mo.webp';
import lantern from '../assets/decor/hoa-giay.webp';
import plum from '../assets/decor/hoa-mai.webp';
import cloud from '../assets/decor/may-vang.webp';
import petals from '../assets/decor/canh-hoa.webp';
import roses from '../assets/decor/hoa-hong.webp';
import hy from '../assets/decor/chu-hy.svg';
import cover from '../assets/demo/bia.webp';
import groom from '../assets/demo/chu-re.webp';
import bride from '../assets/demo/co-dau.webp';
import album01 from '../assets/demo/album-01.webp';
import album02 from '../assets/demo/album-02.webp';
import album03 from '../assets/demo/album-03.webp';
import album04 from '../assets/demo/album-04.webp';
import album05 from '../assets/demo/album-05.webp';
import album06 from '../assets/demo/album-06.webp';
import album07 from '../assets/demo/album-07.webp';

function src(mod: string | { src: string }): string {
  return typeof mod === 'string' ? mod : mod.src;
}

export const NH = {
  velvet: src(velvet),
  envelopeClosed: src(envelopeClosed),
  envelopeOpen: src(envelopeOpen),
  lantern: src(lantern),
  plum: src(plum),
  cloud: src(cloud),
  petals: src(petals),
  roses: src(roses),
  hy: src(hy),
  cover: src(cover),
  groom: src(groom),
  bride: src(bride),
  album: [
    src(album01),
    src(album02),
    src(album03),
    src(album04),
    src(album05),
    src(album06),
    src(album07),
  ],
} as const;
