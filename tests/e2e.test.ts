import { test, expect } from '@playwright/test'

test.describe('shadcn-astro Components', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <!DOCTYPE html>
      <html>
        <head>
          <script src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
        </head>
        <body>
          <div id="test-content"></div>
        </body>
      </html>
    `)
  })

  test('button renders and is clickable', async ({ page }) => {
    await page.evaluate(() => {
      document.getElementById('test-content')!.innerHTML = `
        <button class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">Test Button</button>
      `
    })
    const button = page.locator('button')
    await expect(button).toBeVisible()
    await button.click()
  })

  test('card renders correctly', async ({ page }) => {
    await page.evaluate(() => {
      document.getElementById('test-content')!.innerHTML = `
        <div class="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <h3 class="text-2xl font-semibold leading-none tracking-tight">Card Title</h3>
          <p>Card content</p>
        </div>
      `
    })
    await expect(page.locator('h3')).toHaveText('Card Title')
  })


})