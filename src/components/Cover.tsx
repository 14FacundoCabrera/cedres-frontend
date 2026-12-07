/**
 * Imagen de portada. Si el contenido no define "cover", dibuja una ilustración
 * de silos/galpones para que las tarjetas nunca queden vacías.
 */
interface Props {
  src?: string
  alt: string
  seed?: string
  className?: string
}

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

const skies = [
  ['#2a3640', '#556673'],
  ['#3b2f25', '#a0703a'],
  ['#1d2b24', '#4f6b55'],
  ['#232a35', '#6b7f99'],
]

export default function Cover({ src, alt, seed = alt, className = '' }: Props) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  }

  const h = hash(seed)
  const [top, bottom] = skies[h % skies.length]
  const silos = 2 + (h % 3)
  const id = `g${h}`

  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={alt}
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill={`url(#${id})`} />
      <circle cx={60 + (h % 260)} cy="60" r="22" fill="#eeb84a" opacity="0.35" />
      {/* galpón */}
      <path d="M210 200V150l70-30 70 30v50z" fill="#0e1114" opacity="0.55" />
      {/* silos */}
      {Array.from({ length: silos }).map((_, i) => {
        const x = 40 + i * 52
        const hgt = 95 + ((h >> i) % 30)
        return (
          <g key={i} fill="#0e1114" opacity={0.75 + i * 0.05}>
            <rect x={x} y={200 - hgt} width="40" height={hgt} />
            <path d={`M${x - 2} ${200 - hgt}l22-20 22 20z`} />
            {[0.3, 0.55, 0.8].map((f) => (
              <rect key={f} x={x} y={200 - hgt * f} width="40" height="2" fill="#d99a1e" opacity="0.5" />
            ))}
          </g>
        )
      })}
      <rect y="200" width="400" height="50" fill="#0e1114" opacity="0.85" />
      <rect y="200" width="400" height="3" fill="#d99a1e" opacity="0.8" />
    </svg>
  )
}
