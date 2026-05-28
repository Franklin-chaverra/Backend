# TODO - Integración MySQL (XAMPP) con puerto 3306

## Paso 1
- [ ] Confirmar conexión MySQL en backend/config/db.js
- [ ] Agregar `port: process.env.DB_PORT || 3306`

## Paso 2
- [ ] Verificar existencia de `backend/.env`
- [ ] Si no existe, crear `backend/.env` con:
  - DB_HOST=localhost
  - DB_PORT=3306
  - DB_USER=root
  - DB_PASSWORD=
  - DB_NAME=proyecto_mediacion

## Paso 3
- [ ] Ejecutar seed para poblar BD (backend/npm run seed)
- [ ] Levantar backend y revisar logs de conexión a MySQL

