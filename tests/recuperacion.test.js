const Recuperacion = require('../src/models/productoModel');

describe('CRUD Recuperacion de Medidores', () => {

  test('Debe crear una recuperacion', () => {
    const result = Recuperacion.create('MED-TEST', 'Andrea', 'Confirmada', 'Cliente Test');
    expect(result.lastInsertRowid).toBeDefined();
  });

  test('Debe obtener todas las recuperaciones', () => {
    const recuperaciones = Recuperacion.getAll();
    expect(Array.isArray(recuperaciones)).toBe(true);
  });

  test('Debe obtener una recuperacion por ID', () => {
    const recuperacion = Recuperacion.getById(1);
    expect(recuperacion).toBeDefined();
  });

  test('Debe actualizar una recuperacion', () => {
    const result = Recuperacion.update(1, 'MED-001', 'Andrea', 'Completada', 'Cliente Test');
    expect(result.changes).toBe(1);
  });

  test('Debe eliminar una recuperacion', () => {
    const all = Recuperacion.getAll();
    const ultimo = all[all.length - 1];
    const result = Recuperacion.remove(ultimo.id);
    expect(result.changes).toBe(1);
  });

});