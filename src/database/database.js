const Database = require('better-sqlite3');

const db = new Database('src/database/recuperaciones.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS recuperaciones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_interno TEXT NOT NULL,
    gestiona TEXT NOT NULL,
    accion_bia_confirmada TEXT NOT NULL,
    usuario TEXT NOT NULL
  )
`);

module.exports = db;