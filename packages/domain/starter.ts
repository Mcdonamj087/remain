import type { Catalog, Exercise } from "@remain/domain/catalog"

function draft(
  details: Pick<
    Exercise,
    "id" | "name" | "aliases" | "movement" | "equipmentOptions" | "muscles"
  >
): Exercise {
  return {
    ...details,
    source: "Remain Training designs and original draft classifications",
    guidance: null,
    review: null,
    mediaKeys: []
  }
}

export const starter: Catalog = {
  version: 1,
  media: {},
  exercises: [
    draft({
      id: "ab14ed14-20c4-45c4-9944-abbf437a854d",
      name: "Goblet squat",
      aliases: ["Dumbbell goblet squat"],
      movement: "Squat",
      equipmentOptions: ["Dumbbell"],
      muscles: ["Quadriceps", "Glutes"]
    }),
    draft({
      id: "4db4bf46-2063-4318-a5c9-10b664a46ac9",
      name: "Dumbbell Romanian deadlift",
      aliases: ["Dumbbell RDL", "RDL"],
      movement: "Hip hinge",
      equipmentOptions: ["Dumbbells"],
      muscles: ["Hamstrings", "Glutes"]
    }),
    draft({
      id: "1be3695a-ea03-4d76-8bd9-648462aad5ab",
      name: "Reverse lunge",
      aliases: ["Backward lunge"],
      movement: "Lunge",
      equipmentOptions: ["Bodyweight", "Dumbbells"],
      muscles: ["Quadriceps", "Glutes"]
    }),
    draft({
      id: "ada7c85b-cda2-4423-9700-eba1f035e479",
      name: "Push-up",
      aliases: ["Pushup", "Push up"],
      movement: "Horizontal push",
      equipmentOptions: ["Bodyweight"],
      muscles: ["Chest", "Triceps"]
    })
  ]
}
