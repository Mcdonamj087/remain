export interface Exercise {
  id: string
  name: string
  aliases: string[]
  equipmentOptions: string[]
  movement: string
  muscles: string[]
  source: string
  guidance: {
    setup: string
    steps: string[]
    easier: string
    harder: string
    caution: string
    stopIf: string
  } | null
  mediaKeys: string[]
  review: { reviewer: string; date: string } | null
}

export interface Catalog {
  version: number
  exercises: Exercise[]
  media: Record<
    string,
    {
      source: string
      license: string
      attribution: string
      rightsVerified: boolean
    }
  >
}

const present = (value: string) => typeof value === "string" && value.trim().length > 0

export function catalogErrors(
  catalog: Catalog,
  mode: "internal" | "release",
  bundledKeys: readonly string[]
) {
  const errors: string[] = []
  if (!Number.isSafeInteger(catalog.version) || catalog.version < 1)
    errors.push("Invalid catalog version")
  if (!catalog.exercises.length) errors.push("Empty catalog")
  const ids = new Set<string>()
  const names = new Set<string>()
  for (const exercise of catalog.exercises) {
    const {
      id,
      name,
      aliases,
      equipmentOptions,
      muscles,
      movement,
      source,
      guidance,
      mediaKeys,
      review
    } = exercise
    const report = (reason: string) => errors.push(`${id}: ${reason}`)
    if (!/^[a-z0-9-]+$/.test(id) || ids.has(id)) report("Invalid or duplicate ID")
    ids.add(id)
    if (
      ![name, movement, source].every(present) ||
      ![aliases, equipmentOptions, muscles].every(
        (items) => items.length && items.every(present)
      )
    )
      report("Missing exercise details")
    for (const term of [name, ...aliases]) {
      const key = term.trim().toLowerCase()
      if (names.has(key)) report("Duplicate name or alias")
      names.add(key)
    }
    if (
      guidance &&
      (![
        guidance.setup,
        guidance.easier,
        guidance.harder,
        guidance.caution,
        guidance.stopIf
      ].every(present) ||
        guidance.steps.length < 3 ||
        guidance.steps.length > 6 ||
        !guidance.steps.every(present))
    )
      report("Incomplete guidance")
    if (
      review &&
      (!present(review.reviewer) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(review.date) ||
        !Number.isFinite(Date.parse(review.date)) ||
        new Date(review.date).toISOString().slice(0, 10) !== review.date)
    )
      report("Invalid review")
    if (mode === "release" && (!review || !guidance || !mediaKeys.length))
      report("Needs reviewed guidance and demonstration")
    for (const key of mediaKeys) {
      if (!Object.hasOwn(catalog.media, key) || !bundledKeys.includes(key))
        report(`Missing local media: ${key}`)
    }
  }
  for (const [key, asset] of Object.entries(catalog.media)) {
    if (
      !present(key) ||
      !bundledKeys.includes(key) ||
      ![asset.source, asset.license, asset.attribution].every(present) ||
      !asset.rightsVerified
    )
      errors.push(`Missing or unverified media: ${key}`)
  }
  return errors
}
