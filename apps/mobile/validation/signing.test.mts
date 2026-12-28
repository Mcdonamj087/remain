import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { URL } from "node:url"

test("shared iOS settings exclude personal signing teams", () => {
  for (const file of ["RemainSpike.xcodeproj/project.pbxproj", "Signing.xcconfig"]) {
    const settings = readFileSync(new URL("../ios/" + file, import.meta.url), "utf8")
    const personalTeam =
      /(?:DEVELOPMENT_TEAM|DevelopmentTeam)(?:\[.*?\])?"?\s*=\s*"?[A-Z0-9]{10}\b/
    assert.equal(
      personalTeam.test(settings),
      false,
      "Keep the team in Signing.local.xcconfig"
    )
  }
})
