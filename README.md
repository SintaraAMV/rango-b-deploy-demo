# Deploy Express | LeadBoard

Independent Express deployment fixture with synthetic leads, a status filter and a health endpoint. This repository provides the source used in the deployment evidence; it is not a live customer system. See the evidence index for the separate publication and verification context.

[Rango B evidence index](https://github.com/SintaraAMV/rango-b-hub) · [Sintara Studios technical services](https://sintara-studios.com/rango-b)

## Original technical documentation

Aplicación web sencilla para consultar leads comerciales. Muestra un resumen por estado y una tabla de leads con filtro por estado. Los datos son sintéticos y viven en memoria (sin base de datos).

## Requisitos

- Node.js 18 o superior
- npm

## Uso

```bash
npm install
npm start
```

La aplicación queda disponible en http://localhost:3000.

## Endpoints

| Método | Ruta | Descripción |
| ------ | ---- | ----------- |
| GET | `/` | Interfaz web |
| GET | `/api/leads` | Lista de leads (JSON) |
| GET | `/api/leads?status=qualified` | Filtra por estado: `new`, `contacted`, `qualified`, `won`, `lost`. Un estado inválido devuelve 400 |
| GET | `/health` | Estado del servicio: `{"status":"ok","app":"...","version":"..."}` |

Las rutas `/api/*` desconocidas devuelven 404 en JSON.

## Variables de entorno (opcionales)

- `PORT`: puerto de escucha (por defecto `3000`).
- `APP_NAME`: nombre mostrado en la interfaz y en `/health` (por defecto `LeadBoard`).
