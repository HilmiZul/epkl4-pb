/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("44myub55g4kvbva")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != '' ||\n@request.auth.program_keahlian = program_keahlian",
    "viewRule": "@request.auth.id != '' ||\n@request.auth.program_keahlian = program_keahlian\n"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("44myub55g4kvbva")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != ''",
    "viewRule": "@request.auth.id != ''"
  }, collection)

  return app.save(collection)
})
