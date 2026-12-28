import { test } from "node:test"
import assert from "node:assert/strict"

// Run against a local Next server with REMAIN_TEST_WEB_URL set.
const base = process.env.REMAIN_TEST_WEB_URL
test("server response includes the layout rules and both system palettes before hydration", async () => {
  assert.ok(base, "Set REMAIN_TEST_WEB_URL to a running local web server")
  const response = await fetch(base)
  assert.equal(response.status, 200)
  const html = await response.text()
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(
    (match) => match[1]
  )
  const classes = new Set(
    [...html.matchAll(/class="([^"]+)"/g)].flatMap((match) => match[1].split(/\s+/))
  )
  assert.ok(styles.length, "Server HTML must include React Native Web styles")
  for (const name of classes)
    assert.ok(
      styles.some((css) => css.includes(`.${name}`)),
      `Missing server rule for ${name}`
    )
  assert.match(html, /var\(--remain-surface\)/)
  assert.match(html, /var\(--remain-text\)/)
  const stylesheets = [...html.matchAll(/<link[^>]+href="([^"]+\.css[^" ]*)"/g)]
  assert.ok(stylesheets.length, "Server HTML must reference a theme stylesheet")
  const css = (
    await Promise.all(
      stylesheets.map(async (match) =>
        (await fetch(new URL(match[1].replaceAll("&amp;", "&"), base))).text()
      )
    )
  ).join("\n")
  assert.match(css, /prefers-color-scheme\s*:\s*dark/)
  assert.match(css, /--remain-surface\s*:\s*#f8f6ef/i)
  assert.match(css, /--remain-surface\s*:\s*#18231e/i)
})
