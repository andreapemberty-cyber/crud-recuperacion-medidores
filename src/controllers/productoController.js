const Recuperacion = require('../models/productoModel');

const getAll = (req, res) => {
  const recuperaciones = Recuperacion.getAll();
  res.json(recuperaciones);
};

const getById = (req, res) => {
  const recuperacion = Recuperacion.getById(req.params.id);
  if (!recuperacion) return res.status(404).json({ mensaje: 'Recuperación no encontrada' });
  res.json(recuperacion);
};

const create = (req, res) => {
  const { id_interno, gestiona, accion_bia_confirmada, usuario } = req.body;
  const result = Recuperacion.create(id_interno, gestiona, accion_bia_confirmada, usuario);
  res.status(201).json({ id: result.lastInsertRowid, id_interno, gestiona, accion_bia_confirmada, usuario });
};

const update = (req, res) => {
  const { id_interno, gestiona, accion_bia_confirmada, usuario } = req.body;
  Recuperacion.update(req.params.id, id_interno, gestiona, accion_bia_confirmada, usuario);
  res.json({ mensaje: 'Recuperación actualizada' });
};

const remove = (req, res) => {
  Recuperacion.remove(req.params.id);
  res.json({ mensaje: 'Recuperación eliminada' });
};

module.exports = { getAll, getById, create, update, remove };