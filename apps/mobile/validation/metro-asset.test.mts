import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtempSync } from "node:fs"
import * as fs from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import path from "node:path"

const require = createRequire(import.meta.url)
const expoPackage = require.resolve("expo/package.json")
const metroPackage = require.resolve("@expo/metro/package.json", {
  paths: [expoPackage]
})
const metroRequire = createRequire(metroPackage)
const metroRoot = path.dirname(metroRequire.resolve("metro/package.json"))
const { getAssetData } = require(path.join(metroRoot, "src/Assets.js")) as {
  getAssetData(
    file: string,
    localPath: string,
    assetDataPlugins: string[],
    platform: string,
    publicPath: string
  ): Promise<{ width: number; height: number }>
}

test("Expo Metro reads dimensions from a real PNG file", async (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "remain-metro-asset-"))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const file = path.join(root, "pixel.png")
  // One-pixel PNG embedded as a test fixture; no external asset is used.
  await fs.writeFile(
    file,
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/aX0AAAAASUVORK5CYII=",
      "base64"
    )
  )
  const asset = await getAssetData(file, "pixel.png", [], "ios", "/assets")
  assert.equal(asset.width, 1)
  assert.equal(asset.height, 1)
})
