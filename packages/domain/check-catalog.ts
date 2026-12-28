import { catalogErrors } from "@remain/domain/catalog"
import { starter } from "@remain/domain/starter"

const mode = process.argv.includes("--release") ? "release" : "internal"
const errors = catalogErrors(starter, mode, [])
console.table(
  starter.exercises.map(({ name, aliases, equipmentOptions, review }) => ({
    name,
    aliases: aliases.join(", "),
    equipment: equipmentOptions.join(" or "),
    review: review?.date ?? "Pending"
  }))
)
if (errors.length) {
  console.error(errors.join("\n"))
  process.exitCode = 1
}
