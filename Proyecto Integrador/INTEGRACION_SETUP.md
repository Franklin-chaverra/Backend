# Instrucciones de Integración Frontend-Backend

## Configuración de la integración

Se ha realizado la integración completa entre el frontend (Vite + React) y el backend (Express + MySQL).

### Cambios realizados:

1. **vite.config.js** - Agregado proxy al backend
   - Las solicitudes a `/api` se redirigen automáticamente a `http://localhost:3000`
   - Esto permite que el frontend se conecte fácilmente al backend sin problemas CORS

2. **.env.local** - Archivo de configuración del frontend
   - Define `VITE_API_URL=http://localhost:3000/api`
   - Las APIs ahora usan esta URL para todas las solicitudes

3. **Actualización de todas las APIs** - Migración a HTTP
   - `conflictosApi.js` - Usa endpoints HTTP del backend
   - `usuariosApi.js` - Usa endpoints HTTP del backend
   - `mediacionesApi.js` - Usa endpoints HTTP del backend
   - `perfilesApi.js` - Usa endpoints HTTP del backend
   - `authApi.js` - Ya estaba configurado correctamente

4. **Backend** - Verificación de configuración
   - Backend corre en puerto 3000
   - Rutas disponibles bajo `/api/`
   - CORS habilitado para aceptar solicitudes del frontend

## Cómo ejecutar el proyecto

### Opción 1: Ejecutar Backend y Frontend por separado

**Terminal 1 - Backend:**
```bash
cd backend
npm install  # Si aún no has instalado las dependencias
npm run dev
```
Verás: `Server listening on port 3000`

**Terminal 2 - Frontend:**
```bash
npm install  # Si aún no has instalado las dependencias
npm run dev
```
Verás: `Local: http://localhost:5173/`

### Opción 2: Ejecutar ambos simultáneamente (Windows)

Desde la raíz del proyecto:
```bash
npm run dev:full
```

Esto ejecutará:
- Backend en `http://localhost:3000`
- Frontend en `http://localhost:5173`

## Verificar que todo funciona

1. Abre `http://localhost:5173` en tu navegador
2. Intenta hacer login/register
3. Revisa la consola del navegador (F12) para asegurarte de que no hay errores CORS
4. Revisa la consola del backend para ver las solicitudes HTTP entrantes

## Estructura de endpoints del backend

Todos los endpoints están bajo `/api/`:
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Registro
- `GET /api/usuarios` - Obtener usuarios
- `GET /api/conflictos` - Obtener conflictos
- `GET /api/mediaciones` - Obtener mediaciones
- `GET /api/perfiles` - Obtener perfiles

Cada endpoint requiere un token JWT en el header `Authorization: Bearer {token}` (excepto login/register)

## Solución de problemas

**Error: "Cannot reach backend"**
- Asegúrate de que el backend esté ejecutándose en el puerto 3000
- Verifica que no haya un firewall bloqueando las conexiones

**Error: "CORS error"**
- Esto ya debe estar resuelto con la configuración del vite.config.js
- Si persiste, verifica que el backend tenga `cors` habilitado

**Error: "Token inválido"**
- Revisa que el JWT_SECRET en .env del backend sea correcto
- Borra el localStorage y vuelve a hacer login

## Base de datos

Para inicializar la base de datos:
```bash
cd backend
npm run seed
```

Esto ejecutará los scripts en `backend/scripts/seed.js`
