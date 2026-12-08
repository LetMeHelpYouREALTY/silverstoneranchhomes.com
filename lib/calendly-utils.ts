const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css'
const CALENDLY_JS = 'https://assets.calendly.com/assets/external/widget.js'

type CalendlyNamespace = NonNullable<Window['Calendly']>

let loadPromise: Promise<CalendlyNamespace> | null = null

function ensureCalendlyStylesheet(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`link[href="${CALENDLY_CSS}"]`)) return

  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = CALENDLY_CSS
  document.head.appendChild(link)
}

function ensureCalendlyScript(): Promise<void> {
  if (typeof document === 'undefined') {
    return Promise.reject(new Error('Calendly is only available in the browser'))
  }

  if (window.Calendly) return Promise.resolve()

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${CALENDLY_JS}"]`)
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Calendly script failed to load')), {
        once: true,
      })
      // Already loaded before listeners attached
      if (window.Calendly) resolve()
    })
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = CALENDLY_JS
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Calendly script failed to load'))
    document.body.appendChild(script)
  })
}

/** Load Calendly CSS/JS on demand (avoids render-blocking CSS + unused booking JS on first paint). */
export function loadCalendly(): Promise<CalendlyNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Calendly is only available in the browser'))
  }

  if (window.Calendly) {
    ensureCalendlyStylesheet()
    return Promise.resolve(window.Calendly)
  }

  if (!loadPromise) {
    ensureCalendlyStylesheet()
    loadPromise = ensureCalendlyScript().then(() => {
      if (!window.Calendly) {
        throw new Error('Calendly script loaded without initializing window.Calendly')
      }
      return window.Calendly
    })
  }

  return loadPromise
}

export function waitForCalendly(timeoutMs = 15000): Promise<CalendlyNamespace> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Calendly is only available in the browser'))
      return
    }

    loadCalendly()
      .then(resolve)
      .catch(() => {
        /* fall through to poll below for race with other injectors */
      })

    if (window.Calendly) {
      resolve(window.Calendly)
      return
    }

    const startedAt = Date.now()
    const interval = window.setInterval(() => {
      if (window.Calendly) {
        window.clearInterval(interval)
        resolve(window.Calendly)
        return
      }

      if (Date.now() - startedAt >= timeoutMs) {
        window.clearInterval(interval)
        reject(new Error('Calendly script did not load in time'))
      }
    }, 100)
  })
}
