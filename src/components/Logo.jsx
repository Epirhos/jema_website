/**
 * Logo Jema : une pierre taillée (le roman) et le J qui en épouse la forme sans la toucher (Jema).
 * Trois tailles : pierre pleine sous 24 px, facettes au trait élargi jusqu'à 48, dessin complet au-dessus.
 * Sur fond sombre, définir --logo-j sur un parent (voir Footer.astro). La pierre ne s'utilise jamais sans le J.
 */
const PETIT = {
  j: 'M26.85 44.75A8.30 8.30 0 0 1 16.57 46.82L9.53 43.12A1.00 1.00 0 0 0 9.07 43.00A11.08 11.08 0 0 0 7.72 43.00A1.01 1.01 0 0 0 6.99 44.59A28.00 28.00 0 0 0 60.00 32.00L60.00 5.00A1.00 1.00 0 0 0 59.00 4.00L43.44 4.00A1.00 1.00 0 0 0 42.70 5.68A25.82 25.82 0 0 1 47.50 13.01A8.30 8.30 0 0 1 46.17 21.31L26.85 44.75Z',
  pierre: 'M40.39 17.00A1.10 1.10 0 0 0 40.39 15.59L31.60 4.90A1.10 1.10 0 0 0 30.74 4.50L14.84 4.50A1.10 1.10 0 0 0 13.93 4.98L4.84 18.17A1.10 1.10 0 0 0 4.68 19.09L8.80 34.19A1.10 1.10 0 0 0 9.35 34.88L19.92 40.45A1.10 1.10 0 0 0 21.29 40.18L40.39 17.00Z'
}
// Même contour que PETIT, facettes séparées par un vide plus large : lisibles dès 24 px.
const MOYEN = {
  j: PETIT.j,
  pierre: 'M31.60 4.90L31.22 4.60L30.74 4.50L15.22 4.50L20.80 18.55L40.35 15.55ZM20.61 40.56L21.00 40.43L21.29 40.18L39.95 17.53L21.13 20.42ZM8.80 34.19L9.00 34.59L9.35 34.88L18.73 39.82L19.23 20.50L4.86 19.75ZM18.77 18.57L13.57 5.50L5.06 17.86Z'
}
const GRAND = {
  j: 'M25.60 44.54A7.20 7.20 0 0 1 16.60 46.29L10.83 43.15A1.20 1.20 0 0 0 10.26 43.00A18.22 18.22 0 0 0 8.02 43.01A1.21 1.21 0 0 0 7.15 44.90A28.00 28.00 0 0 0 60.00 32.00L60.00 5.20A1.20 1.20 0 0 0 58.80 4.00L42.39 4.00A1.21 1.21 0 0 0 41.65 6.16A24.81 24.81 0 0 1 46.48 13.42A7.20 7.20 0 0 1 45.32 20.61L25.60 44.54Z',
  pierre: 'M4.69 17.80L19.28 18.63L13.70 4.88A1.59 1.59 0 0 0 13.52 5.09L4.69 17.80ZM19.69 20.25L4.42 19.38L8.33 34.82A1.60 1.60 0 0 0 9.11 35.83L19.27 41.37L19.31 41.39L19.34 41.40L19.69 20.25ZM40.79 17.30A1.57 1.57 0 0 0 40.89 17.16L21.29 20.19L20.94 41.28A1.59 1.59 0 0 0 21.27 40.98L40.79 17.30ZM40.97 15.53A1.59 1.59 0 0 0 40.80 15.28L32.48 4.99A1.60 1.60 0 0 0 31.24 4.40L15.23 4.40L21.00 18.61L40.97 15.53Z'
}

export default function Logo({ size = 30 }) {
  const trace = size < 24 ? PETIT : size < 48 ? MOYEN : GRAND
  return (
    <span className="inline-flex select-none items-center gap-2.5" style={{ fontFamily: 'var(--f-disp)', fontWeight: 600, fontSize: size * 0.85, letterSpacing: '-0.01em', color: 'var(--ink)' }}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <path fill="var(--logo-j, #4a1734)" d={trace.j} />
        <path fill="#ea7f97" d={trace.pierre} />
      </svg>
      Jema
    </span>
  )
}
