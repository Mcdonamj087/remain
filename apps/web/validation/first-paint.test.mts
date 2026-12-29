import { palettes } from "@remain/ui/tokens"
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
  const css = styles.join("\n")
  const [light, dark] = css.split("@media (prefers-color-scheme: dark)")
  assert.ok(dark)
  for (const [mode, rules] of [
    ["light", light],
    ["dark", dark]
  ] as const) {
    for (const [role, value] of Object.entries(palettes[mode])) {
      assert.ok(rules.includes(`--remain-${role}:${value};`), `Missing ${mode} ${role}`)
    }
  }
})
