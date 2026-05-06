# CRUD Recuperación de Medidores - BIA

Backend REST API con arquitectura MVC para gestión de recuperación de medidores.

## Tecnologías
- Node.js
- Express
- SQLite (better-sqlite3)

## Instalación
1. Clonar el repositorio
2. Ejecutar `npm install`
3. Ejecutar `node index.js`

## Endpoints
| Método | URL | Descripción |
|--------|-----|-------------|
| GET | /health | Estado del servicio |
| GET | /recuperaciones | Listar todas |
| GET | /recuperaciones/:id | Obtener una |
| POST | /recuperaciones | Crear nueva |
| PUT | /recuperaciones/:id | Actualizar |
| DELETE | /recuperaciones/:id | Eliminar |

## Pruebas
```bash
npm test
## Campos del modelo
- id_interno
- gestiona
- accion_bia_confirmada
- usuario