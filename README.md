# Plataforma de Eventos e Inscripciones — Pre-entrega 5

Backend REST con Express, MongoDB/Mongoose, Passport.js, JWT en cookie HTTP-only y autorización por roles.

## Roles
- `user`: consulta eventos publicados.
- `organizer`: consulta, crea y modifica/cancela sus propios eventos.
- `admin`: todas las acciones anteriores, puede modificar cualquier evento y consultar todos los usuarios.

## Matriz de permisos
| Acción | user | organizer | admin |
|---|:---:|:---:|:---:|
| Consultar eventos publicados | ✅ | ✅ | ✅ |
| Crear eventos | ❌ | ✅ | ✅ |
| Modificar/cancelar eventos propios | ❌ | ✅ | ✅ |
| Modificar cualquier evento | ❌ | ❌ | ✅ |
| Ver todos los usuarios | ❌ | ❌ | ✅ |

## 401 vs 403
- **401 No autenticado**: no existe una sesión válida. El JWT de `currentUser` falta, expiró, fue manipulado o no corresponde a un usuario existente.
- **403 Sin permisos**: existe una sesión válida, pero el rol no está autorizado para la acción.

## Middlewares
`src/middlewares/auth.middleware.js` valida la cookie mediante la estrategia Passport `current`, carga `req.user` y responde 401 cuando no hay sesión válida.

`src/middlewares/authorize.middleware.js` recibe roles reutilizables, por ejemplo `authorize('organizer','admin')`, y responde 403 cuando el rol autenticado no coincide.

## Passport
Las estrategias están centralizadas en `src/config/passport.config.js`:
- `register`: validación, normalización, hash, unicidad y rol `user`.
- `login`: valida credenciales.
- `current`: valida JWT desde cookie y carga usuario sin password.

## Rutas
### Públicas
- `GET /api/health`
- `GET /api/events` — eventos publicados.
- `POST /api/sessions/register`
- `POST /api/sessions/login`
- `POST /api/sessions/logout`

### Autenticadas
- `GET /api/sessions/current` — 401 sin sesión.
- `POST /api/events` — organizer/admin.
- `PUT /api/events/:id` — organizer/admin; organizer solo puede modificar propios.
- `PATCH /api/events/:id/cancel` — organizer/admin; organizer solo puede cancelar propios.

### Administrativa
- `GET /api/sessions/users` — únicamente admin.

## Ejemplos de autorización
Usuario autenticado con rol `user` intentando crear:
```json
{
  "status": "error",
  "message": "No tenés permisos para realizar esta acción"
}
```
HTTP `403`.

Sin cookie:
```json
{
  "status": "error",
  "message": "No autenticado"
}
```
HTTP `401`.

## Registro
El endpoint público ignora cualquier `role` enviado por el cliente y siempre crea usuarios con `role: user`.

## Variables de entorno
Copiar `.env.example` como `.env` y configurar:
- `PORT`
- `MONGO_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `NODE_ENV`
- `BCRYPT_SALT_ROUNDS`

Nunca subir `.env` al repositorio.

## Instalación
```bash
npm install
npm run dev
```

Requiere MongoDB accesible mediante `MONGO_URL`.

## Flujo de prueba recomendado
1. Registrar un usuario y verificar que su rol sea `user`.
2. Login y guardar la cookie `currentUser`.
3. `GET /api/sessions/current` → 200.
4. `POST /api/events` como `user` → 403.
5. Promover manualmente un usuario a `organizer` en MongoDB para pruebas.
6. `POST /api/events` como organizer → 201.
7. `GET /api/sessions/users` como organizer → 403.
8. Promover otro usuario a `admin` → ruta administrativa 200.
9. Quitar la cookie → cualquier ruta privada → 401.
10. Como organizer, intentar modificar un evento ajeno → 403.

## Arquitectura
Request → Route → Middleware → Controller → Service → Repository → DAO → Model.

La autorización de roles se realiza en middleware; la propiedad del recurso se valida en el servicio porque requiere conocer el dueño concreto del evento.
