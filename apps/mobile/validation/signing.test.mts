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

test("only QA opts into the standalone developer entry and archives use Release", () => {
  const project = readFileSync(
    new URL("../ios/RemainSpike.xcodeproj/project.pbxproj", import.meta.url),
    "utf8"
  )
  const configs = project
    .split("isa = XCBuildConfiguration;")
    .slice(1)
    .map((block) => block.split("\n\t\t};")[0])
  const entries = configs.filter((config) => config.includes("ENTRY_FILE ="))
  assert.equal(entries.length, 1)
  assert.match(entries[0], /name = QA;/)
  assert.match(entries[0], /validation\/qa-entry\.ts/)
  for (const scheme of ["RemainSpike", "RemainQA"]) {
    const xml = readFileSync(
      new URL(
        `../ios/RemainSpike.xcodeproj/xcshareddata/xcschemes/${scheme}.xcscheme`,
        import.meta.url
      ),
      "utf8"
    )
    assert.match(xml, /<ArchiveAction\s+buildConfiguration = "Release"/)
    if (scheme === "RemainQA")
      assert.match(xml, /<LaunchAction\s+buildConfiguration = "QA"/)
  }
})
