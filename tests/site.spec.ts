import { test, expect, type Page } from '@playwright/test'

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  return errors
}

test('homepage renders original hero, navigation and no runtime errors', async ({ page }) => {
  const errors = collectErrors(page)
  const response = await page.goto('/', { waitUntil: 'networkidle' })
  expect(response?.status()).toBe(200)
  await expect(page.locator('h1').first()).toContainText('机场 Clash')
  await expect(page.locator('.hero__visual')).toBeVisible()
  await expect(page.locator('.entries-grid .entry-card')).toHaveCount(9)
  await expect(page.locator('.site-footer')).toBeVisible()
  await expect(page.locator('.VPFooter')).toHaveCount(0)
  await expect(page.locator('.VPNavBarMenuGroup')).toHaveCount(8)
  expect(errors).toEqual([])
})

test('navigation dropdown opens and reaches a section hub', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const clientsGroup = page.locator('.VPNavBarMenuGroup').filter({ hasText: 'Clash 客户端' })
  await clientsGroup.locator('.button').hover()
  await expect(clientsGroup.locator('.menu')).toBeVisible()
  await clientsGroup.getByRole('link', { name: '客户端中心' }).click()
  await expect(page).toHaveURL(/\/clients\/?$/)
  await expect(page.locator('h1')).toContainText('Clash 客户端中心')
})

test('brand page exposes data status, plans and affiliate disclosure', async ({ page }) => {
  const errors = collectErrors(page)
  const response = await page.goto('/brands/guangsu', { waitUntil: 'networkidle' })
  expect(response?.status()).toBe(200)
  await expect(page.locator('h1')).toContainText('光速云')
  await expect(page.locator('.brand-hero .status').first()).toContainText('资料记录')
  await expect(page.locator('.plan-table tbody tr')).toHaveCount(7)
  const affiliate = page.locator('a[rel*="sponsored"]').first()
  await expect(affiliate).toHaveAttribute('target', '_blank')
  await expect(affiliate).toHaveAttribute('rel', /nofollow/)
  expect(errors).toEqual([])
})

test('tablet header uses the custom menu and keeps search reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('.VPNavBarMenu')).toBeHidden()
  const trigger = page.getByRole('button', { name: '打开栏目菜单' })
  await expect(trigger).toBeVisible()
  await trigger.click()
  await expect(page.locator('.tablet-menu')).toBeVisible()
  await expect(page.locator('.tablet-menu__group')).toHaveCount(8)
  await page.getByRole('button', { name: '搜索全站' }).click()
  await expect(page.locator('.search-panel')).toBeVisible()
})

test('mobile menu exposes navigation and search', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('.VPNavBarHamburger').click()
  const search = page.getByRole('button', { name: '搜索全站' })
  await expect(search).toBeVisible()
  await search.click()
  await expect(page.locator('.search-panel')).toBeVisible()
})

test('mobile layout has no horizontal overflow on key pages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const path of ['/', '/brands/guangsu', '/clients/compatibility', '/tools/plan-finder', '/pricing/yearly']) {
    await page.goto(path, { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    expect(overflow.scrollWidth, `${path} horizontal overflow`).toBeLessThanOrEqual(overflow.innerWidth + 2)
  }
})

test('Pagefind search finds a Chinese brand name', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('.site-search-trigger').click()
  const input = page.locator('.pagefind-ui__search-input')
  await expect(input).toBeVisible()
  await input.fill('光速云')
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.pagefind-ui__result').first()).toContainText('光速云')
})

test('plan finder filters real plans', async ({ page }) => {
  await page.goto('/tools/plan-finder', { waitUntil: 'networkidle' })
  await page.locator('input[type="number"]').first().fill('30')
  await page.locator('input[type="number"]').nth(1).fill('100')
  await expect(page.locator('.result-row').first()).toBeVisible()
  const count = await page.locator('.result-row').count()
  expect(count).toBeGreaterThan(0)
  await page.locator('select').first().selectOption('yearly')
  await expect(page.locator('.tool-results__head')).toContainText('符合条件')
})

test('brand comparison tool updates the table', async ({ page }) => {
  await page.goto('/tools/brand-compare', { waitUntil: 'networkidle' })
  await expect(page.locator('.compare-table thead th')).toHaveCount(4)
  await page.locator('.compare-add select').selectOption('breezenet')
  await page.getByRole('button', { name: '添加' }).click()
  await expect(page.locator('.compare-table thead th')).toHaveCount(5)
})

test('diagnosis assistant changes steps by symptom', async ({ page }) => {
  await page.goto('/tools/diagnosis', { waitUntil: 'networkidle' })
  const before = await page.locator('.diagnosis-result .step-list li').count()
  expect(before).toBeGreaterThan(3)
  await page.locator('select').first().selectOption('nodes')
  await expect(page.locator('.diagnosis-result .step-list')).toContainText('切换网络验证')
})

test('traffic and cost calculators compute and explain assumptions', async ({ page }) => {
  await page.goto('/tools/traffic-calculator', { waitUntil: 'networkidle' })
  await page.locator('input[type="number"]').first().fill('10')
  await expect(page.locator('.metric-cards')).toContainText('预计月流量')
  await expect(page.locator('.tool-note')).toContainText('4K 7GB/小时')

  await page.goto('/tools/unlimited-cost', { waitUntil: 'networkidle' })
  await expect(page.locator('.metric-cards')).toContainText('预计可用时间')
  await expect(page.locator('.metric-cards')).toContainText('4.9')

  await page.goto('/tools/annual-cost', { waitUntil: 'networkidle' })
  await expect(page.locator('.metric-cards')).toContainText('折合每月')
  await expect(page.locator('.callout')).toContainText('年付')
})

test('compatibility lookup, client matcher and budget selector return real records', async ({ page }) => {
  await page.goto('/tools/compatibility', { waitUntil: 'networkidle' })
  await expect(page.locator('.result-row').first()).toBeVisible()
  await page.locator('.lookup-toggle input').check()
  await expect(page.locator('.result-row').first()).toBeVisible()

  await page.goto('/tools/client-matcher', { waitUntil: 'networkidle' })
  await expect(page.locator('.result-row').first()).toBeVisible()
  await page.locator('select').nth(2).selectOption('singbox')
  await expect(page.locator('.result-row').first()).toContainText(/sing-box|Karing|Hiddify|NekoBox/)

  await page.goto('/tools/budget', { waitUntil: 'networkidle' })
  await page.locator('input[type="range"]').fill('80')
  await expect(page.locator('.result-row').first()).toBeVisible()
})

test('content tables present the intended columns without desktop clipping', async ({ page }) => {
  await page.goto('/pricing/monthly', { waitUntil: 'networkidle' })
  await expect(page.locator('.price-board__table thead th')).toHaveCount(6)
  const priceTable = await page.locator('.price-board__table').boundingBox()
  expect(priceTable!.width).toBeLessThanOrEqual(760)

  await page.goto('/clients/compatibility', { waitUntil: 'networkidle' })
  await expect(page.locator('.compat-table thead th')).toHaveCount(6)
  await expect(page.locator('.compat-stats')).toContainText('28')

  await page.goto('/about/data-sources', { waitUntil: 'networkidle' })
  await expect(page.locator('.source-table tbody tr')).toHaveCount(5)
  await expect(page.locator('.source-table')).toContainText('推广机场品牌清单.txt')
})

test('diagnosis client resets when the operating system changes', async ({ page }) => {
  await page.goto('/tools/diagnosis', { waitUntil: 'networkidle' })
  await page.locator('select').nth(1).selectOption('iOS')
  await expect(page.locator('select').nth(2)).toHaveValue('shadowrocket')
  await expect(page.locator('.diagnosis-result__head')).toContainText('Shadowrocket')
})

test('PassWall2 points at the maintained official repository', async ({ page }) => {
  await page.goto('/clients/passwall2', { waitUntil: 'networkidle' })
  const link = page.getByRole('link', { name: /官方项目/ })
  await expect(link).toHaveAttribute('href', 'https://github.com/Openwrt-Passwall/openwrt-passwall2')
})

test('unknown paths return the custom 404 with recovery links', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist', { waitUntil: 'networkidle' })
  expect(response?.status()).toBe(404)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(page.locator('.not-found-page')).toBeVisible()
  await expect(page.locator('.not-found-page h1')).toContainText('没有到达页面')
})

test('canonical URLs are unique and absolute on sample pages', async ({ page }) => {
  const canonicals: string[] = []
  for (const path of ['/', '/brands/guangsu', '/clients/clash-verge-rev', '/pricing/monthly', '/reviews/guangsu']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' })
    const href = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(href).toMatch(/^https:\/\/jichangclash\.my\//)
    canonicals.push(href!)
  }
  expect(new Set(canonicals).size).toBe(canonicals.length)
})
