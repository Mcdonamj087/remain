import { test } from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const cli = createRequire(
  require.resolve("@expo/cli/package.json", {
    paths: [require.resolve("expo/package.json")]
  })
)
const { getEvents } = cli(
  "./build/src/start/server/metro/waitForMetroToObserveTypeScriptFile.js"
) as { getEvents: (change: unknown) => unknown }

test("Expo watcher accepts grouped Metro changes and legacy queues", () => {
  const metadata = { modifiedTime: 123, isSymlink: false }
  const changes = {
    addedFiles: new Map([["src/New.tsx", metadata]]),
    modifiedFiles: new Map([[".env", metadata]]),
    removedFiles: new Map([["old.ts", metadata]])
  }
  const eventsQueue = [
    { type: "add", filePath: "/app/src/New.tsx", metadata },
    { type: "change", filePath: "/app/.env", metadata },
    { type: "delete", filePath: "/app/old.ts", metadata }
  ]
  assert.deepEqual(getEvents({ changes, rootDir: "/app" }), eventsQueue)
  assert.equal(getEvents({ eventsQueue }), eventsQueue)
})
