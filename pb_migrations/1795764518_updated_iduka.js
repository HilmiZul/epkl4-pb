/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("44myub55g4kvbva")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian",
    "viewRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian\n"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("44myub55g4kvbva")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.id != '' ||\n@request.auth.program_keahlian = program_keahlian",
    "viewRule": "@request.auth.id != '' ||\n@request.auth.program_keahlian = program_keahlian\n"
  }, collection)

  return app.save(collection)
})
