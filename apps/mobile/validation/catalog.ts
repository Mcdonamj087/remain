import { catalogErrors } from "@remain/domain/catalog"
import { starter } from "@remain/domain/starter"

const errors = catalogErrors(starter, "internal", [])
if (errors.length) throw new Error(errors.join("\n"))
