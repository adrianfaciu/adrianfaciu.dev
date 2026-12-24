import { readFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../config';

/** The size LinkedIn, Bluesky and others expect for a large preview */
export const cardSize = { width: 1200, height: 630 };

export const defaultCard = 'default';
export const cardUrl = (name: string) => `${site.url}/social/${name}.png`;

const PHOTO_SIZE = 88;

// The dark theme's values from styles/_tokens.scss, as Satori can't read CSS variables
const colors = {
  background: '#161e27',
  text: '#e4e8ed',
  muted: '#a3aebb',
  accent: '#f7a046',
};

// Satori can't use system fonts, or the woff2 format
const readFont = (weight: 400 | 700) =>
  readFile(
    `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`
  );

const readPhoto = async () => {
  const photo = await sharp('src/assets/myself.jpg')
    .resize(PHOTO_SIZE * 2)
    .png()
    .toBuffer();
  return `data:image/png;base64,${photo.toString('base64')}`;
};

// Shared by all the cards, so the files are only read once
const assets = Promise.all([readFont(400), readFont(700), readPhoto()]);

/** Satori takes React-like elements; this creates them without React */
const element = (
  type: string,
  style: Record<string, string | number>,
  children?: unknown,
  attributes = {}
) => ({
  type,
  key: null,
  props: { ...attributes, style: { display: 'flex', ...style }, children },
});

const titleSize = (title: string) => (title.length > 50 ? 72 : 88);

/** Draws the preview image shown when a page is shared, as a PNG. */
export async function renderSocialCard(title: string) {
  const [regular, bold, photo] = await assets;

  const heading = element(
    'div',
    {
      fontSize: titleSize(title),
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      textWrap: 'balance',
    },
    title
  );
  const author = element('div', { alignItems: 'center' }, [
    element(
      'img',
      { borderRadius: PHOTO_SIZE / 2, marginRight: 24 },
      undefined,
      { src: photo, width: PHOTO_SIZE, height: PHOTO_SIZE }
    ),
    element('div', { flexDirection: 'column' }, [
      element('div', { fontSize: 32, fontWeight: 700 }, site.author),
      element('div', { fontSize: 28, color: colors.muted }, site.title),
    ]),
  ]);
  const card = element(
    'div',
    {
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px 64px',
      borderTop: `12px solid ${colors.accent}`,
      backgroundColor: colors.background,
      color: colors.text,
      fontFamily: 'Inter',
    },
    [heading, author]
  );

  const svg = await satori(card, {
    ...cardSize,
    fonts: [
      { name: 'Inter', data: regular, weight: 400 },
      { name: 'Inter', data: bold, weight: 700 },
    ],
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
