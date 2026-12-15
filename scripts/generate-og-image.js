/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path')
const sharp = require('sharp')

const PUBLIC = path.join(__dirname, '..', 'public')
const OUT = path.join(PUBLIC, 'og.jpeg')
const SOURCE = path.join(PUBLIC, 'bg.jpeg')
const width = 1200
const height = 630
const background = '#0b0b0d'
const accent = '#ff687e'
const blue = '#55c8ff'

// Match the homepage's left-aligned introduction and FK monogram.
const overlay = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="Arial, Helvetica, sans-serif" fill="#fafafa">
  <defs>
    <linearGradient id="shade">
      <stop offset="0.32" stop-color="${background}"/>
      <stop offset="0.48" stop-color="${background}" stop-opacity=".88"/>
      <stop offset="0.67" stop-color="${background}" stop-opacity=".18"/>
      <stop offset="1" stop-color="${background}" stop-opacity=".25"/>
    </linearGradient>
    <linearGradient id="line">
      <stop stop-color="${accent}"/>
      <stop offset=".5" stop-color="#bb88ff"/>
      <stop offset="1" stop-color="${blue}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#shade)"/>
  <g transform="translate(72 54) scale(1.15)">
    <path d="M1 3h24v6H8v6h13v6H8v12H1zm26 0h7v12L45 3h9L40 17l14 16h-9L34 20v13h-7z"/>
    <circle cx="57" cy="30" r="3" fill="${accent}"/>
  </g>
  <rect x="74" y="216" width="50" height="3" rx="1.5" fill="${accent}"/>
  <text x="140" y="225" font-family="monospace" font-weight="bold" font-size="22" letter-spacing="3" fill="${accent}">FULL STACK DEVELOPER</text>
  <text x="66" y="354" font-size="120" font-weight="bold" letter-spacing="-7">Fatih Kurt<tspan fill="${accent}">.</tspan></text>
  <text x="74" y="417" fill="#c9c9d2" font-size="30">React  ·  React Native  ·  Node.js</text>
  <text x="74" y="554" font-size="26" font-weight="bold">fatih-kurt.com</text>
  <path d="M260 552l16-16m-14 0h14v14" stroke="${blue}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <rect x="74" y="568" width="204" height="4" rx="2" fill="url(#line)"/>
</svg>`

async function main() {
  // Keep the face clear of the text and crop only the right edge of the photo.
  const left = 380
  const portrait = await sharp(SOURCE)
    .resize(width - left, height, { fit: 'cover', position: 'west' })
    .png()
    .toBuffer()

  const meta = await sharp({
    create: { width, height, channels: 3, background },
  })
    .composite([
      { input: portrait, top: 0, left },
      { input: Buffer.from(overlay), top: 0, left: 0 },
    ])
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(OUT)

  console.log('Wrote', OUT, `${meta.width}x${meta.height}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
