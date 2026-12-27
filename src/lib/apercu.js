/**
 * Thème des captures de l'application (clair, sombre, éditorial), commun à tout le site.
 * Le choix reste dans l'onglet du navigateur (sessionStorage) : ni cookie, ni envoi.
 */
export const THEMES = [
  { id: 'light', label: 'Clair' },
  { id: 'dark', label: 'Sombre' },
  { id: 'editorial', label: 'Éditorial' }
]
const CLE = 'jema-apercu'
const EVT = 'jema:apercu'
const connu = (t) => THEMES.some((x) => x.id === t)

// Stockage refusé par le navigateur : le choix vaut pour la page affichée.
let courant
export function themeApercu() {
  if (!courant) {
    try { courant = sessionStorage.getItem(CLE) } catch { /* refusé */ }
    if (!connu(courant)) courant = 'light'
  }
  return courant
}

export function choisirApercu(theme) {
  if (!connu(theme)) return
  courant = theme
  try { sessionStorage.setItem(CLE, theme) } catch { /* refusé */ }
  document.dispatchEvent(new CustomEvent(EVT))
}

/** Appelle `fn(theme)` tout de suite, puis à chaque changement. */
export function suivreApercu(fn) {
  document.addEventListener(EVT, () => fn(themeApercu()))
  fn(themeApercu())
}
