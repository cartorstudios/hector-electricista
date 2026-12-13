# Héctor — Web Demo + Propuesta (Cartor Studios)

Sitio full-stack para Héctor, electricista matriculado y aire acondicionado (Don Torcuato, Buenos Aires).
Incluye: `/` web demo, `/propuesta` pitch de venta, `/panel` panel de consultas.

## Estructura
```
backend/    FastAPI + MongoDB (API /api/leads, /api/status)
frontend/   React + Tailwind + framer-motion + lenis
```

## Correr en local
1. MongoDB activo en tu máquina (o Mongo Atlas).
2. Backend:
   - `cd backend`
   - Crear `.env` con: `MONGO_URL="mongodb://localhost:27017"` y `DB_NAME="test_database"`
   - `pip install -r requirements.txt`
   - `uvicorn server:app --host 0.0.0.0 --port 8001`
3. Frontend:
   - `cd frontend`
   - Crear `.env` con: `REACT_APP_BACKEND_URL=http://localhost:8001`
   - `yarn install` (usar yarn, no npm)
   - `yarn start`

## Notas
- Los `.env` incluidos apuntan al entorno de preview de Emergent; ajustalos a tu local/servidor.
- Sin secretos: el sitio usa enlaces públicos de WhatsApp (wa.me) y el formulario guarda en Mongo.
- Rutas: `/` (demo de Héctor), `/propuesta` (venta), `/panel` (consultas guardadas).
