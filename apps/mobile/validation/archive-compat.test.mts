// Exercises the Expo CLI's streamed template extraction, including its file-name transform.
import { test } from "node:test"
import assert from "node:assert/strict"
import { createReadStream, mkdtempSync } from "node:fs"
import * as fs from "node:fs/promises"
import { createHash } from "node:crypto"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import path from "node:path"
import { Readable } from "node:stream"

const require = createRequire(import.meta.url)
const expoPackage = require.resolve("expo/package.json")
const cliPackage = require.resolve("@expo/cli/package.json", { paths: [expoPackage] })
const cliRequire = createRequire(cliPackage)
const tar = cliRequire("tar") as {
  create(
    options: { cwd: string; file: string; gzip: boolean },
    files: string[]
  ): Promise<void>
}
const cli = cliRequire("./build/src/utils/npm.js") as {
  extractNpmTarballAsync(
    input: Readable,
    options: { cwd: string; strip: number }
  ): Promise<string>
}

test("Expo extracts a streamed template, applies its transform, and computes its checksum", async (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "remain-expo-archive-"))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const input = path.join(root, "input")
  const output = path.join(root, "output")
  const archive = path.join(root, "template.tgz")
  await fs.mkdir(path.join(input, "package"), { recursive: true })
  await fs.writeFile(path.join(input, "package", "gitignore"), "sample\n")
  await fs.mkdir(output)
  await tar.create({ cwd: input, file: archive, gzip: true }, ["package"])
  const expected = createHash("md5")
    .update(await fs.readFile(archive))
    .digest("hex")
  const actual = await cli.extractNpmTarballAsync(createReadStream(archive), {
    cwd: output,
    strip: 1
  })
  assert.equal(await fs.readFile(path.join(output, ".gitignore"), "utf8"), "sample\n")
  assert.equal(actual, expected)
})

test("Expo rejects a malformed streamed archive", { timeout: 5000 }, async (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "remain-expo-invalid-"))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  await assert.rejects(
    cli.extractNpmTarballAsync(Readable.from([Buffer.from("not an archive")]), {
      cwd: root,
      strip: 1
    })
  )
})
