const db = require('../database/database');

const getAll = () => db.prepare('SELECT * FROM recuperaciones').all();

const getById = (id) => db.prepare('SELECT * FROM recuperaciones WHERE id = ?').get(id);

const create = (id_interno, gestiona, accion_bia_confirmada, usuario) => {
  const stmt = db.prepare('INSERT INTO recuperaciones (id_interno, gestiona, accion_bia_confirmada, usuario) VALUES (?, ?, ?, ?)');
  return stmt.run(id_interno, gestiona, accion_bia_confirmada, usuario);
};

const update = (id, id_interno, gestiona, accion_bia_confirmada, usuario) => {
  const stmt = db.prepare('UPDATE recuperaciones SET id_interno = ?, gestiona = ?, accion_bia_confirmada = ?, usuario = ? WHERE id = ?');
  return stmt.run(id_interno, gestiona, accion_bia_confirmada, usuario, id);
};

const remove = (id) => db.prepare('DELETE FROM recuperaciones WHERE id = ?').run(id);

module.exports = { getAll, getById, create, update, remove };