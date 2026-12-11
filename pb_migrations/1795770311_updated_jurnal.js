/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("yr4k50nyt95w2do")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian ||\n@request.auth.siswa = siswa",
    "viewRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian ||\n@request.auth.siswa = siswa"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("yr4k50nyt95w2do")

  // update collection data
  unmarshal({
    "listRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian ||\n@request.auth.id = siswa",
    "viewRule": "@request.auth.role = 'admin' ||\n@request.auth.role = 'jurusan' ||\n@request.auth.role = 'guru' ||\n@request.auth.role = 'wakasek' ||\n@request.auth.program_keahlian = program_keahlian ||\n@request.auth.id = siswa"
  }, collection)

  return app.save(collection)
})
