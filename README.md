# ColdTrace — Monitoreo de cadena de frío

Proyecto integrador **full stack** para el registro, trazabilidad y control térmico
de productos termosensibles.

| Capa | Tecnología |
|---|---|
| Backend | Spring Boot 4.1.1 · Java 21 · Spring Data JPA · Spring Security + JWT |
| Base de datos | MySQL 8.4 (Docker) · H2 para pruebas · PostgreSQL/Supabase en producción |
| Frontend | Angular 22 (standalone + signals) · TypeScript · SCSS (SASS) |
| Pruebas | JUnit + Mockito (backend) · Playwright (E2E) · Postman (API) |
| Despliegue | Render (backend) · Vercel (frontend) · Supabase (base de datos) |

**Repositorio:** <https://github.com/MrFenix27/ProyectoIntegradorWeb>

## Estructura del repositorio

```
.
├── backend/                 # API REST Spring Boot (Maven)
│   ├── src/main/java/...    # controllers, services, repositories, security
│   ├── src/test/java/...    # pruebas JUnit + Mockito
│   ├── docker-compose.yml   # MySQL 8.4 + phpMyAdmin
│   ├── Dockerfile           # imagen para Render
│   └── pom.xml
├── frontend/                # SPA Angular 22
│   ├── src/app/             # core / shared / features
│   ├── src/styles/          # SCSS: tokens, shell, componentes, login
│   ├── e2e/                 # pruebas Playwright + capturas
│   └── vercel.json
├── docs/
│   ├── DEPLOY.md            # guía de despliegue paso a paso
│   ├── INFORME-AVANCE.md    # cumplimiento de requerimientos
│   ├── reporte/             # informe técnico (HTML + PDF) y diagrama de clases
│   ├── evidencias/          # capturas de interfaz, Postman y Playwright
│   └── postman/             # colección Postman de la API
├── postman/                 # workspace Postman (formato v3)
├── supabase/                # scripts SQL opcionales para PostgreSQL
├── scripts/                 # verificación del despliegue en producción
├── start.cmd / start.ps1    # arranque local en un comando
├── stop.ps1                 # detiene backend y frontend
├── produccion.cmd           # despierta y verifica Render + Vercel
└── render.yaml              # Blueprint de Render
```

## Requisitos

- JDK 21
- Node.js 20+ (recomendado 22+)
- Docker Desktop (para MySQL) — o usar el perfil `h2` sin Docker

## Arranque rápido (local)

```powershell
# Todo en uno: base de datos + backend + frontend
.\start.cmd

# Con MySQL persistente (levanta docker compose)
.\start.cmd -Db mysql

# Detener todo
.\stop.ps1
```

`start.ps1` abre una ventana por servicio, espera a que el backend y el frontend
respondan y abre el navegador. Sin argumentos usa H2 en memoria (no requiere
Docker); con `-Db mysql` levanta MySQL y usa el perfil persistente.
Otros parámetros: `-NoBackend`, `-NoFrontend`, `-NoBrowser`.

### Arranque manual

```powershell
# 1) Base de datos MySQL + phpMyAdmin
cd backend
docker compose up -d

# 2) Backend en http://localhost:8080
.\mvnw.cmd spring-boot:run

# 3) Frontend en http://localhost:4200 (otra terminal)
cd frontend
npm install
npm start
```

- Aplicación: `http://localhost:4200/login`
- API: `http://localhost:8080/api`
- phpMyAdmin: `http://localhost:8081` (servidor `mysql`, usuario `coldtrace`, clave `coldtrace123`)
- Consola H2: solo con perfil `h2`

## Usuarios de prueba

| Usuario | Clave | Rol | Permisos |
|---|---|---|---|
| `admin` | `admin123` | ADMIN | Lectura, alta, edición y eliminación |
| `user` | `user123` | USER | Lectura, alta y edición |
| `guest` | `guest123` | GUEST | Solo lectura |

También puedes crear una cuenta desde la pantalla **`/registro`**. El registro
público siempre asigna el rol `USER` (el cliente no puede elegir `ADMIN`).

## Pruebas

```powershell
# Backend: pruebas JUnit + Mockito (usan H2, no requieren MySQL)
cd backend
.\mvnw.cmd test

# Frontend: build de producción
cd frontend
npm run build

# Frontend: pruebas de navegador + capturas
npm run e2e
```

Resultados de la última verificación (03-dic-2026):

| Verificación | Resultado |
|---|---|
| Backend `.\mvnw.cmd test` | 10/10 pruebas |
| Frontend `npm run e2e` | 7/7 pruebas |
| Colección Postman | 20 peticiones · 36/36 aserciones · 0 fallos |
| Build de producción | 399,11 kB (98,52 kB transferidos) |

La colección Postman está en `docs/postman/ColdTrace-API.postman_collection.json`.
Se puede ejecutar con **Postman** (Collection Runner) o con **Postman CLI**:

```powershell
postman collection run docs/postman/ColdTrace-API.postman_collection.json `
  --env-var baseUrl=http://localhost:8080
```

## Despliegue

La guía completa está en [`docs/DEPLOY.md`](docs/DEPLOY.md). Resumen:

| Componente | Plataforma | URL |
|---|---|---|
| Backend | Render (Docker) | `https://coldtrace-api-k6sn.onrender.com` |
| Frontend | Vercel | `https://coldtrace-one.vercel.app` |
| Base de datos | Supabase (PostgreSQL) | — |

```powershell
# Verificar el despliegue en la nube (despierta Render y abre Vercel)
.\produccion.cmd
.\produccion.cmd -NoBrowser   # solo verificar
```

En Render el **Root Directory** es `backend`; en Vercel es `frontend` y el
**Output Directory** es `dist/frontend/browser`.

## Documentación

- [`docs/INFORME-AVANCE.md`](docs/INFORME-AVANCE.md) — cumplimiento de requerimientos.
- [`docs/INFORME-EXPOSICION.md`](docs/INFORME-EXPOSICION.md) — guion de exposición.
- [`docs/reporte/Informe-Tecnico-ColdTrace.pdf`](docs/reporte/Informe-Tecnico-ColdTrace.pdf) — informe técnico final.
- [`docs/reporte/informe.html`](docs/reporte/informe.html) — fuente del informe.
- [`docs/evidencias/README.md`](docs/evidencias/README.md) — capturas y cómo reproducirlas.
- [`frontend/README.md`](frontend/README.md) — arquitectura del frontend, SASS y formularios.

## Informe técnico en PDF

El informe (portada, objetivos, diagrama de clases, capturas, evidencias Postman,
flujo JWT, lecciones aprendidas y problemas resueltos) se regenera desde el HTML:

```powershell
cd frontend
npm run pdf
```

Genera `Informe-Tecnico-ColdTrace.pdf` en el escritorio y una copia en
`docs/reporte/`.
