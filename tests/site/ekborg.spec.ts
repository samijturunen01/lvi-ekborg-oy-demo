/**
 * LVI-Ekborg Oy – customer-specific browser tests: verified contact details, the first screen
 * (H1, CTA, phone and the hero photo), the hero frame, the service selector (keyboard, hover
 * preview, constant height), the quote form (first on the contact page, preselection, demo
 * delivery), the Google reviews with their source, the click-to-load area map, the signature
 * moment, scroll reveals without vertical motion, whole words in display text and the absence of
 * links to the old website.
 */
import { expect, test, type Page } from '@playwright/test'
import { site } from '../../site.config'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const PHONE = 'tel:+358406531855'

/** Whole visible box of the element is inside the viewport, above the phone call bar. */
async function fullyInFirstScreen(page: Page, selector: string) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel)!
    const r = el.getBoundingClientRect()
    const bar = [...document.querySelectorAll<HTMLElement>('div.fixed.bottom-0')].find((b) => getComputedStyle(b).display !== 'none')
    const limit = bar ? bar.getBoundingClientRect().top : window.innerHeight
    return r.top >= 0 && r.bottom <= limit && r.height > 0
  }, selector)
}

test('home: H1, value proposition, quote CTA and phone are in the first screen', async ({ page }) => {
  await page.goto(url('/'))
  const h1 = page.locator('h1')
  await expect(h1).toHaveText('LVI-työt ja kodin remontit Pohjois-Karjalassa')
  await expect(h1).toBeInViewport()
  await expect(page.locator('#main').getByRole('link', { name: /Pyydä tarjous/ }).first()).toBeInViewport()
  await expect(page.locator(`#main a[href="${PHONE}"]`).first()).toBeInViewport()
})

test('home: the hero photo is fully visible without scrolling at the reference sizes', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  for (const [width, height] of [
    [1366, 768],
    [1280, 720],
    [390, 844],
    [360, 740],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto(url('/'))
    await ready(page)
    expect(await fullyInFirstScreen(page, '[data-hero-frame]'), `hero photo at ${width}×${height}`).toBe(true)
    expect(await fullyInFirstScreen(page, 'h1'), `H1 at ${width}×${height}`).toBe(true)
  }
})

test('hero: the nut frame stays inside the hero section and clear of the text', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  const sizes = [
    [1920, 1080],
    [1536, 864],
    [1366, 768],
    [1280, 720],
    [1024, 768],
    [390, 844],
    [360, 740],
  ] as const
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    await page.goto(url('/'))
    await ready(page)
    const m = await page.evaluate(() => {
      const hero = document.querySelector('section[aria-labelledby="hero-title"]')!.getBoundingClientRect()
      const frame = document.querySelector('[data-hero-frame]')!.getBoundingClientRect()
      const overlaps = [...document.querySelectorAll('section[aria-labelledby="hero-title"] :is(h1, p, a, li)')]
        .map((el) => el.getBoundingClientRect())
        .some((r) => r.width > 0 && r.left < frame.right && r.right > frame.left && r.top < frame.bottom && r.bottom > frame.top)
      return { top: frame.top - hero.top, bottom: hero.bottom - frame.bottom, left: frame.left - hero.left, right: hero.right - frame.right, overlaps }
    })
    const at = `${width}×${height}`
    for (const side of ['top', 'bottom', 'left', 'right'] as const) expect(m[side], `${side} inside the hero at ${at}`).toBeGreaterThanOrEqual(12)
    expect(m.overlaps, `frame clear of the hero text at ${at}`).toBe(false)
  }
})

test('every page shows the verified phone, e-mail, business ID and the demo notice in the footer', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const footer = page.locator('footer')
    await expect(footer.locator(`a[href="${PHONE}"]`)).toHaveCount(1)
    await expect(footer.locator(`a[href="mailto:${site.business.email}"]`)).toHaveCount(1)
    await expect(footer).toContainText('Y-tunnus 2816991-6')
    await expect(footer.locator('[data-demo-notice]')).toContainText('Konseptidemo')
  }
})

test('no link, image or file points to the old website', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    expect(await page.content(), route.path).not.toMatch(/ekborg\.fi/i)
  }
})

test('service selector: arrow keys select a service and its panel shows the right content', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tablist = page.getByRole('tablist', { name: 'Palvelut' })
  await tablist.scrollIntoViewIfNeeded()
  const tabs = tablist.getByRole('tab')
  const panel = page.locator('[role="tabpanel"]:not([inert])')
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Putkityöt ja putkiremontit')
  await tabs.first().focus()
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.nth(1)).toBeFocused()
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Lämmitysjärjestelmät')
  await page.keyboard.press('End')
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Kylpyhuone- ja huoneistoremontit')
  await expect(panel.getByRole('link', { name: 'Pyydä tarjous' })).toHaveAttribute('href', /palvelu=remontit#lomake$/)
})

test('service selector: mouse hover previews without selecting and returns when the pointer leaves', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse hover only')
  await page.goto(url('/'))
  await ready(page)
  const tablist = page.getByRole('tablist', { name: 'Palvelut' })
  await tablist.scrollIntoViewIfNeeded()
  const tabs = tablist.getByRole('tab')
  const shown = page.locator('[role="tabpanel"]:not([inert])').getByRole('heading', { level: 3 })
  await tabs.nth(2).hover()
  await expect(shown).toHaveText('Ilmanvaihtotyöt')
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'false')
  // Moving into the content keeps the preview, so its links can be reached.
  await page.locator('[role="tabpanel"]:not([inert]) h3').hover()
  await expect(shown).toHaveText('Ilmanvaihtotyöt')
  await page.mouse.move(2, 2)
  await expect(shown).toHaveText('Putkityöt ja putkiremontit')
  await tabs.nth(3).click()
  await page.mouse.move(2, 2)
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true')
  await expect(shown).toHaveText('Kylpyhuone- ja huoneistoremontit')
})

test('service selector: selecting or previewing any service never moves the page below it', async ({ page, isMobile }) => {
  await page.goto(url('/'))
  await ready(page)
  const tablist = page.getByRole('tablist', { name: 'Palvelut' })
  await tablist.scrollIntoViewIfNeeded()
  const tabs = tablist.getByRole('tab')
  const y = () => page.evaluate(() => Math.round(document.querySelector('#pipe-title')!.getBoundingClientRect().top + window.scrollY))
  const start = await y()
  for (let i = 0; i < 4; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect(await y(), `after selecting service ${i + 1}`).toBe(start)
    if (!isMobile) {
      await tabs.nth((i + 1) % 4).hover()
      await page.waitForTimeout(200)
      expect(await y(), `while previewing service ${((i + 1) % 4) + 1}`).toBe(start)
    }
  }
})

test('contact page: the quote form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  const sections = page.locator('#main section')
  await expect(sections.nth(0).locator('h1')).toHaveText('Yhteystiedot ja tarjouspyyntö')
  await expect(sections.nth(1)).toHaveAttribute('id', 'lomake')
  await expect(sections.nth(1).locator('form[data-form="contact"]')).toHaveCount(1)
})

test('service page quote CTA preselects the service in the form', async ({ page }) => {
  await page.goto(url('/palvelut/ilmanvaihto'))
  await ready(page)
  await page.locator('#main').getByRole('link', { name: 'Pyydä tarjous' }).first().click()
  await expect(page).toHaveURL(/yhteystiedot\?palvelu=ilmanvaihto#lomake$/)
  await ready(page)
  await expect(page.locator('form[data-form="contact"] select[name="service"]')).toHaveValue('ilmanvaihto')
})

test('quote form: validation keeps the input, e-mail is optional and the demo sends nothing', async ({ page }) => {
  await page.goto(url('/yhteystiedot#lomake'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (r.method() !== 'GET' || !r.url().startsWith(origin)) requests.push(`${r.method()} ${r.url()}`)
  })
  const form = page.locator('form[data-form="contact"]')
  await form.getByText('Koti tai mökki', { exact: true }).click()
  await form.locator('select[name="service"]').selectOption('putkityot')
  await form.locator('textarea[name="message"]').fill('Omakotitalon putkiremontti, talo vuodelta 1978.')
  await form.locator('input[name="name"]').fill('Testi Asiakas')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-error-summary]')).toContainText('Puhelinnumero')
  await expect(form.locator('[data-error-summary]')).not.toContainText('Sähköposti')
  await expect(form.locator('input[name="name"]')).toHaveValue('Testi Asiakas')
  await form.locator('input[name="phone"]').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toHaveText('Demoversio – viestiä ei lähetetty.')
  await expect(form).toContainText('040 653 1855')
  expect(requests).toEqual([])
})

test('reviews show the true overall rating, their source and a link to Google; no rating markup', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.getByText('Kaikkien 5 Google-arvostelun keskiarvo, tarkistettu 7.12.2026.')).toBeVisible()
  await expect(page.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista.', { exact: false })).toBeVisible()
  await expect(page.getByText('Google-arvostelu', { exact: false }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: /Katso kaikki arvostelut Googlessa/ })).toHaveAttribute('href', /google\.com\/maps\/place\/LVI-Ekborg/)
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents()
  expect(ld.join('')).not.toMatch(/aggregateRating|"Review"/)
})

test('contact page: the area map loads only on request', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe')).toHaveAttribute('src', /q=Pohjois-Karjala/)
  expect(errors.filter((e) => !/google|maps|gstatic/i.test(e))).toEqual([])
})

test('stock photos are labelled as illustrations', async ({ page }) => {
  await page.goto(url('/palvelut'))
  const notes = page.locator('#main .cut-frame .photo-note')
  await expect(notes).toHaveCount(3)
  for (const note of await notes.all()) await expect(note).toHaveText('Kuvituskuva')
})

test('signature moment: plays on a fresh home load, ends, and never hides the H1 or CTA', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('[data-hero-frame]')).toBeVisible()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('#main').getByRole('link', { name: /Pyydä tarjous/ }).first()).toBeVisible()
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 4000 })
})

test('scroll reveals never move content up or down', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    await ready(page)
    const shifted = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown]), [data-reveal]:not([data-shown]) :is(h2, h3, p, li, a, figure, picture)')]
        .map((el) => ({ el, t: getComputedStyle(el).transform }))
        .filter(({ t }) => t !== 'none' && new DOMMatrix(t).m42 !== 0)
        .map(({ el }) => el.outerHTML.slice(0, 80)),
    )
    expect(shifted, route.path).toEqual([])
  }
})

test('display text never splits a word across two lines', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own viewports')
  test.setTimeout(240_000)
  const failures: string[] = []
  for (const width of [320, 360, 390, 768, 1024, 1366]) {
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      const broken = await page.evaluate(() => {
        const out: string[] = []
        const els = document.querySelectorAll<HTMLElement>('h1, h2, h3, summary, dt, .btn, .eyebrow, [data-nav-link], [role="tab"]')
        for (const el of els) {
          if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            // Visually hidden text (sr-only) is clipped on purpose.
            if ((node.parentElement?.getBoundingClientRect().width ?? 0) <= 1) continue
            const text = node.textContent ?? ''
            for (const m of text.matchAll(/\S+/g)) {
              const range = document.createRange()
              range.setStart(node, m.index!)
              range.setEnd(node, m.index! + m[0].length)
              const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
              // A compound may break after its own hyphen ("Pohjois-|Karjalassa").
              if (lines.size > 1 && !m[0].slice(0, -1).includes('-')) out.push(`${m[0]} in <${el.tagName.toLowerCase()}>`)
              const box = el.getBoundingClientRect()
              const r = range.getBoundingClientRect()
              if (r.right > box.right + 1 || r.right > document.documentElement.clientWidth) out.push(`${m[0]} overflows <${el.tagName.toLowerCase()}>`)
            }
          }
        }
        return out
      })
      failures.push(...broken.map((b) => `${route.path} @${width}: ${b}`))
    }
  }
  expect(failures).toEqual([])
})
