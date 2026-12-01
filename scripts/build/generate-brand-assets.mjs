import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const brands = [
  ['guangsu', '光速云', '#1677A5'],
  ['twilight', '暮光加速', '#7C3AED'],
  ['flycat', '飞猫云', '#D97706'],
  ['breezenet', '微风网络', '#059669'],
  ['dalao', '大佬云', '#DC2626'],
  ['xingdaomeng', '星岛梦', '#DB2777'],
  ['invisible', '隐形人', '#475569'],
  ['xiaoming-cloud', '小明 Cloud', '#0EA5E9'],
  ['worryfree', '无忧链接', '#65A30D'],
  ['v2tu', '唯兔云', '#EA580C'],
  ['firefly', 'Firefly', '#F59E0B'],
  ['ermao', '二猫云', '#8B5CF6'],
  ['yuzhou', '宇宙云', '#4F46E5'],
  ['u1s1', 'U1S1', '#0891B2'],
  ['civet', '灵猫网络', '#BE123C'],
  ['jilian', '极连云', '#2563EB'],
  ['guangnianti', '光年梯', '#0D9488'],
  ['yifan', '一翻云', '#9333EA'],
  ['sogo', 'SOGO云', '#C026D3'],
  ['kexin', '可信云', '#16A34A'],
  ['sujie', '速界', '#0284C7'],
  ['shanyue', '闪跃', '#F97316'],
  ['global', '全球云', '#0369A1'],
  ['shandianshu', '闪电鼠', '#CA8A04'],
  ['yunjiexian', '云界线', '#64748B'],
  ['liulian', '榴莲云', '#A16207'],
  ['shenxing', '神行加速', '#B91C1C'],
  ['huanqiuti', '环球梯', '#1D4ED8'],
  ['tiziyun', '梯子云', '#0F766E'],
  ['lingdong', '灵动云', '#7E22CE'],
  ['wavenet', '浪网', '#155E75'],
  ['edgenova', 'EdgeNova', '#334155'],
]

function hash(text) {
  let value = 2166136261
  for (const char of text) {
    value ^= char.codePointAt(0)
    value = Math.imul(value, 16777619)
  }
  return Math.abs(value)
}

function glyph(name) {
  if (/^[A-Za-z]/.test(name)) return name.replace(/\s/g, '').slice(0, 2).toUpperCase()
  return name.slice(0, 1)
}

function network(seed, accent) {
  const points = Array.from({ length: 7 }, (_, index) => {
    const angle = ((seed % 360) * Math.PI) / 180 + (index * Math.PI * 2) / 7
    const radius = 62 + ((seed >> (index + 2)) % 30)
    return [128 + Math.cos(angle) * radius, 128 + Math.sin(angle) * radius * 0.72]
  })
  const lines = points
    .map(([x, y], index) => {
      const [x2, y2] = points[(index + 3) % points.length]
      return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${accent}" stroke-opacity=".26" stroke-width="1"/>`
    })
    .join('')
  const dots = points
    .map(
      ([x, y], index) =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${index % 3 === 0 ? 3.2 : 1.8}" fill="${accent}" fill-opacity="${index % 3 === 0 ? 0.9 : 0.55}"/>`,
    )
    .join('')
  return `${lines}${dots}`
}

function brandSvg(name, accent, seed) {
  const g = glyph(name)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="${name} 站内文字标识（非官方 Logo）">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#101D30"/>
      <stop offset="1" stop-color="#142C45"/>
    </linearGradient>
    <radialGradient id="glow" cx="28%" cy="22%" r="80%">
      <stop offset="0" stop-color="${accent}" stop-opacity=".38"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="clip"><rect width="256" height="256" rx="48"/></clipPath>
  </defs>
  <g clip-path="url(#clip)">
    <rect width="256" height="256" fill="url(#bg)"/>
    <rect width="256" height="256" fill="url(#glow)"/>
    <g>${network(seed, accent)}</g>
    <circle cx="128" cy="116" r="59" fill="none" stroke="${accent}" stroke-opacity=".48" stroke-width="1.4"/>
    <circle cx="128" cy="116" r="76" fill="none" stroke="#FFFFFF" stroke-opacity=".08" stroke-width="1"/>
    <text x="128" y="142" text-anchor="middle" font-family="'Segoe UI','Microsoft YaHei',sans-serif" font-size="${g.length > 1 ? 52 : 72}" font-weight="700" fill="#F8FAFC">${g}</text>
    <text x="128" y="214" text-anchor="middle" font-family="'Segoe UI','Microsoft YaHei',sans-serif" font-size="11" letter-spacing="2" fill="#94A3B8">EDITORIAL MARK</text>
    <rect x="18" y="18" width="7" height="7" rx="3.5" fill="${accent}"/>
    <text x="32" y="26" font-family="'Segoe UI',sans-serif" font-size="9" letter-spacing="1.6" fill="#CBD5E1">CLASH CONNECT</text>
  </g>
</svg>`
}

const root = resolve('public/images/brands')
await mkdir(root, { recursive: true })

for (const [slug, name, accent] of brands) {
  await writeFile(resolve(root, `${slug}.svg`), brandSvg(name, accent, hash(slug)), 'utf8')
}

const siteLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="机场 Clash 标志：C 形连接轨道与网络节点">
  <defs>
    <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#38BDF8"/>
      <stop offset="1" stop-color="#1677A5"/>
    </linearGradient>
  </defs>
  <rect width="48" height="48" rx="13" fill="#142C45"/>
  <path d="M33.5 15.5a13 13 0 1 0 0 17" fill="none" stroke="url(#lg)" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="34" cy="15.5" r="3.1" fill="#38BDF8"/>
  <circle cx="34" cy="32.5" r="3.1" fill="#38BDF8"/>
  <circle cx="24" cy="24" r="2.4" fill="#F8FAFC"/>
  <path d="M26.2 22.5 31.5 17M26.2 25.5l5.3 5.5M14.5 24h7" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round"/>
</svg>`

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="12" fill="#142C45"/>
  <path d="M33.5 15.5a13 13 0 1 0 0 17" fill="none" stroke="#38BDF8" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="34" cy="15.5" r="3" fill="#F8FAFC"/>
  <circle cx="34" cy="32.5" r="3" fill="#F8FAFC"/>
  <circle cx="24" cy="24" r="2.2" fill="#38BDF8"/>
</svg>`

await mkdir(resolve('public'), { recursive: true })
await writeFile(resolve('public/logo.svg'), siteLogo, 'utf8')
await writeFile(resolve('public/favicon.svg'), favicon, 'utf8')
console.log(`Generated ${brands.length} editorial brand marks, logo.svg and favicon.svg`)
