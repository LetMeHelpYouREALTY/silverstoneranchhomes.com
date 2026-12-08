# Mobile PageSpeed — silverstoneranchhomes.com

Source: [PageSpeed run `sfyy88tz65qhrm2glhfv98`](https://pagespeed.web.dev/analysis/https-silverstoneranchhomes-com/sfyy88tz65qhrm2glhfv98?hl=en&form_factor=mobile)  
Lab fetch: **Dec 8, 2026, 9:02 AM PT** (CrUX field data: **No Data**)

## Scores (mobile lab)

| Category | Score |
| --- | --- |
| Performance | **68** |
| Accessibility | **85** |
| Best Practices | **54** |
| SEO | **100** |

## Core lab metrics

| Metric | Value | Notes |
| --- | --- | --- |
| FCP | 1.1 s | Strong |
| LCP | 1.1 s | Strong |
| TBT | **1,680 ms** | Primary performance drag |
| CLS | 0.083 | OK |
| Speed Index | 5.1 s | Weak |
| TTI | **31.2 s** | Dominated by third-party JS |
| Payload | ~5.0 MiB | Mostly Calendly / Stripe / tags |

## Top opportunities (mobile)

1. **Unused JavaScript ~1,838 KiB** — Calendly `booking-*.js` (~1,174 KiB), Stripe v3 (~237 KiB), widgetbe, Meta pixel.
2. **Render-blocking CSS ~710 ms** — `assets.calendly.com/.../widget.css` linked in `<head>`.
3. **Main-thread work 3.5 s** — script evaluation / parse from the same third parties.
4. **Cache lifetimes ~643 KiB** — third-party cache headers (limited first-party control).

## Accessibility fails (fixable)

- Color contrast on `bg-blue-500` CTAs
- Heading order: footer `<h4>` before section `<h3>`s
- Logo link missing accessible name on small viewports (brand text `hidden sm:block`)
- In-paragraph links relying on color alone (`hover:underline` only)
- widgetbe iframe missing `title` (third-party; deferred load only)

## Fixes shipped on this branch

- Remove global Calendly CSS/JS; load on demand via `lib/calendly-utils.ts`
- Site-wide scheduling section uses popup CTA (no always-on inline calendar / Stripe)
- Inline Calendly mounts only when scrolled into view
- Badge initializes after `requestIdleCallback`
- GA / Ads / Meta / FUB widgetbe → `lazyOnload`
- Contrast, heading-order, logo `aria-label`, underline on in-text links

Re-test after production deploy with the same PageSpeed URL pattern (mobile).
