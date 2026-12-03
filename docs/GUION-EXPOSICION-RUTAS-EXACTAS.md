# Guion de exposición — rutas exactas de archivos

**Raíz del proyecto en VS Code:** `integradorWeb/`
**Carpeta del proyecto:** `backend/`

> Todas las rutas de este documento son relativas a `integradorWeb/`, tal como se ven en el explorador de VS Code.
> Se distinguen tres tipos de ruta:
> - **Ruta en la app:** URL que debes abrir en el navegador durante la demo.
> - **Ruta exacta del archivo:** ubicación real del código o documento.
> - **Ruta de comando:** carpeta desde la que se ejecuta un comando.

---

## Árbol exacto del proyecto

```text
integradorWeb/
├── .postman/
├── postman/
└── backend/
    ├── frontend/
    │   ├── src/
    │   │   ├── app/
    │   │   │   ├── app.routes.ts
    │   │   │   ├── app.config.ts
    │   │   │   ├── app.html
    │   │   │   ├── app.ts
    │   │   │   ├── core/
    │   │   │   │   ├── guards/auth.guard.ts
    │   │   │   │   ├── interceptors/auth.interceptor.ts
    │   │   │   │   └── services/
    │   │   │   │       ├── auth.service.ts
    │   │   │   │       ├── coldtrace-api.service.ts
    │   │   │   │       ├── coldtrace-store.service.ts
    │   │   │   │       └── ui-state.service.ts
    │   │   │   ├── features/
    │   │   │   │   ├── auth/
    │   │   │   │   │   ├── auth.routes.ts
    │   │   │   │   │   └── login.component.ts
    │   │   │   │   ├── dashboard/
    │   │   │   │   │   ├── dashboard.routes.ts
    │   │   │   │   │   └── dashboard.component.ts
    │   │   │   │   ├── lots/
    │   │   │   │   │   ├── lots.routes.ts
    │   │   │   │   │   ├── lots.component.ts
    │   │   │   │   │   └── producto-detalle.component.ts
    │   │   │   │   ├── logistics/
    │   │   │   │   │   ├── logistics.routes.ts
    │   │   │   │   │   └── logistics.component.ts
    │   │   │   │   └── traceability/
    │   │   │   │       ├── traceability.routes.ts
    │   │   │   │       └── trace-report.component.ts
    │   │   │   └── shared/models/
    │   │   │       ├── auth.models.ts
    │   │   │       └── domain.models.ts
    │   │   └── styles/
    │   │       ├── _tokens.scss
    │   │       ├── _shell.scss
    │   │       ├── _components.scss
    │   │       └── _login.scss
    │   ├── e2e/
    │   │   ├── coldtrace.spec.ts
    │   │   └── capturas-informe.spec.ts
    │   ├── scripts/
    │   │   ├── generar-informe.mjs
    │   │   └── generar-guion-visual.mjs
    │   ├── playwright.config.ts
    │   └── package.json
    ├── src/
    │   ├── main/
    │   │   ├── java/com/example/WebIntegrado/
    │   │   │   ├── config/DatosIniciales.java
    │   │   │   ├── controller/
    │   │   │   │   ├── AuthController.java
    │   │   │   │   ├── ProductoController.java
    │   │   │   │   ├── LoteController.java
    │   │   │   │   └── OperacionController.java
    │   │   │   ├── exception/GlobalExceptionHandler.java
    │   │   │   ├── model/Producto.java
    │   │   │   ├── model/Lote.java
    │   │   │   ├── model/Operacion.java
    │   │   │   ├── security/JwtAuthFilter.java
    │   │   │   ├── security/JwtUtil.java
    │   │   │   ├── security/SecurityConfig.java
    │   │   │   ├── security/RestAuthenticationEntryPoint.java
    │   │   │   ├── security/RestAccessDeniedHandler.java
    │   │   │   └── service/
    │   │   │       ├── ProductoService.java
    │   │   │       └── OperacionService.java
    │   │   └── resources/
    │   │       ├── application.yaml
    │   │       ├── application-mysql.yaml
    │   │       └── application-h2.yaml
    │   └── test/java/com/example/WebIntegrado/
    │       ├── WebIntegradoApplicationTests.java
    │       ├── controller/ProductoControllerTest.java
    │       ├── controller/SecurityIntegrationTest.java
    │       └── service/
    │           ├── ProductoServiceTest.java
    │           └── OperacionServiceTest.java
    ├── docs/
    │   ├── evidencias/
    │   ├── reporte/
    │   │   ├── informe.html
    │   │   ├── Informe-Tecnico-ColdTrace.pdf
    │   │   └── Guion-Exposicion-ColdTrace.pdf
    │   ├── INFORME-AVANCE.md
    │   └── INFORME-EXPOSICION.md
    ├── docker-compose.yml
    ├── mvnw
    ├── mvnw.cmd
    ├── package.json
    ├── pom.xml
    └── README.md
```

---

## 1. Interfaz Angular (1,5 min)

**Ruta en la app donde debes estar:** `/dashboard`

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| Panel principal | `frontend/src/app/features/dashboard/dashboard.component.ts` |
| Lista y formulario de productos/lotes | `frontend/src/app/features/lots/lots.component.ts` |
| Detalle del producto `/productos/:id` | `frontend/src/app/features/lots/producto-detalle.component.ts` |
| Logística | `frontend/src/app/features/logistics/logistics.component.ts` |
| Trazabilidad | `frontend/src/app/features/traceability/trace-report.component.ts` |
| Composición de rutas | `frontend/src/app/app.routes.ts` |
| Rutas de autenticación | `frontend/src/app/features/auth/auth.routes.ts` |
| Rutas del panel | `frontend/src/app/features/dashboard/dashboard.routes.ts` |
| Rutas de lotes y detalle | `frontend/src/app/features/lots/lots.routes.ts` |
| Rutas de logística | `frontend/src/app/features/logistics/logistics.routes.ts` |
| Rutas de trazabilidad | `frontend/src/app/features/traceability/traceability.routes.ts` |
| Guardas `authGuard` y `roleGuard` | `frontend/src/app/core/guards/auth.guard.ts` |
| Menú lateral y navegación | `frontend/src/app/app.html` |
| Tokens, mixins y breakpoint | `frontend/src/styles/_tokens.scss` |
| Sidebar, topbar y layout responsivo | `frontend/src/styles/_shell.scss` |
| Componentes visuales y responsivo | `frontend/src/styles/_components.scss` |
| Estilos del login | `frontend/src/styles/_login.scss` |
| Entrada de estilos SASS | `frontend/src/styles.scss` |
| Estado compartido con signals | `frontend/src/app/core/services/coldtrace-store.service.ts` |

**Rutas de la demo:** `/dashboard` → `/lotes` → `/logistica` → `/trazabilidad` → `/productos/1`

**Ruta para responder la pregunta:** `/productos/1`

---

## 2. Formularios (2 min)

**Ruta en la app donde debes estar:** `/lotes`

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| Formulario de producto, lote y temperatura | `frontend/src/app/features/lots/lots.component.ts` |
| Edición de lote con el mismo formulario | `frontend/src/app/features/lots/lots.component.ts` |
| Método `PUT` de lote | `frontend/src/app/core/services/coldtrace-api.service.ts` |
| Formulario de login | `frontend/src/app/features/auth/login.component.ts` |
| Formularios de despacho y recepción | `frontend/src/app/features/logistics/logistics.component.ts` |
| Validación del rango térmico | `frontend/src/app/features/lots/lots.component.ts` |
| Validación de servidor | `backend/src/main/java/com/example/WebIntegrado/service/ProductoService.java` |
| Validaciones del modelo `Producto` | `backend/src/main/java/com/example/WebIntegrado/model/Producto.java` |
| Respuesta 400 de validación | `backend/src/main/java/com/example/WebIntegrado/exception/GlobalExceptionHandler.java` |
| Respuesta 400 de rango inválido | `backend/src/main/java/com/example/WebIntegrado/exception/IllegalArgumentExceptionHandler.java` |
| Prueba del rechazo del rango | `backend/src/test/java/com/example/WebIntegrado/service/ProductoServiceTest.java` |

**Ruta de la demo:** `/lotes` (formulario “Registrar producto”)

**Ruta para responder:** `/lotes`

---

## 3. Consumo de servicios REST (2 min)

**Ruta en la app donde debes estar:** `/lotes`

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| Servicio con GET, POST, PUT y DELETE | `frontend/src/app/core/services/coldtrace-api.service.ts` |
| Interceptor que agrega el `Bearer` | `frontend/src/app/core/interceptors/auth.interceptor.ts` |
| Registro del interceptor | `frontend/src/app/app.config.ts` |
| Proxy `/api` al backend | `frontend/proxy.conf.json` |
| CRUD de producto en la interfaz | `frontend/src/app/features/lots/lots.component.ts` |
| Despacho y recepción en la interfaz | `frontend/src/app/features/logistics/logistics.component.ts` |
| Manejo del 409 en el frontend | `frontend/src/app/features/lots/lots.component.ts` |
| Manejo del 409 en el backend | `backend/src/main/java/com/example/WebIntegrado/exception/GlobalExceptionHandler.java` |
| Endpoints de productos | `backend/src/main/java/com/example/WebIntegrado/controller/ProductoController.java` |
| Endpoints de operaciones | `backend/src/main/java/com/example/WebIntegrado/controller/OperacionController.java` |
| Lectura del token en el backend | `backend/src/main/java/com/example/WebIntegrado/security/JwtAuthFilter.java` |

**Rutas de la demo:** `/lotes` (POST, PUT y DELETE de producto) · `/logistica` (si muestras el POST de despacho)

**Ruta para responder:** `/lotes` (con sesión ADMIN)

**Pestaña del navegador:** `DevTools → Network → Fetch/XHR`

---

## 4. Autenticación y autorización (2 min)

**Ruta en la app donde debes estar:** `/login`

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| Formulario de login | `frontend/src/app/features/auth/login.component.ts` |
| Guardado del token y del rol | `frontend/src/app/core/services/auth.service.ts` |
| Redirección según el rol | `frontend/src/app/core/services/auth.service.ts` |
| Interceptor del token | `frontend/src/app/core/interceptors/auth.interceptor.ts` |
| Cierre de sesión automático ante 401 | `frontend/src/app/core/interceptors/error.interceptor.ts` |
| Guardas de sesión y rol | `frontend/src/app/core/guards/auth.guard.ts` |
| Menú y usuario/rol visibles | `frontend/src/app/app.html` |
| Endpoint de login y registro | `backend/src/main/java/com/example/WebIntegrado/controller/AuthController.java` |
| Generación y validación del JWT | `backend/src/main/java/com/example/WebIntegrado/security/JwtUtil.java` |
| Filtro JWT por request | `backend/src/main/java/com/example/WebIntegrado/security/JwtAuthFilter.java` |
| Matriz de permisos por rol | `backend/src/main/java/com/example/WebIntegrado/security/SecurityConfig.java` |
| Respuesta 401 para token ausente/inválido | `backend/src/main/java/com/example/WebIntegrado/security/RestAuthenticationEntryPoint.java` |
| Respuesta 403 para rol insuficiente | `backend/src/main/java/com/example/WebIntegrado/security/RestAccessDeniedHandler.java` |
| Carga del usuario desde la base | `backend/src/main/java/com/example/WebIntegrado/security/CustomUserDetailsService.java` |
| Error 401 de credenciales | `backend/src/main/java/com/example/WebIntegrado/exception/GlobalExceptionHandler.java` |
| Usuarios de prueba | `backend/src/main/java/com/example/WebIntegrado/config/DatosIniciales.java` |

**Rutas de la demo:** `/login` → `/dashboard` (admin) → `/login` → `/lotes` (guest) · credenciales malas: `/login`

**Ruta para responder:** `/login` o `/lotes`

---

## 5. Integración técnica (1 min)

**Ruta en la app donde debes estar:** `/logistica`

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| MySQL y phpMyAdmin en Docker | `backend/docker-compose.yml` |
| Perfil MySQL por defecto | `backend/src/main/resources/application.yaml` |
| Conexión a MySQL | `backend/src/main/resources/application-mysql.yaml` |
| Alternativa H2 | `backend/src/main/resources/application-h2.yaml` |
| Proxy del frontend al backend | `frontend/proxy.conf.json` |
| Store que carga y comparte datos | `frontend/src/app/core/services/coldtrace-store.service.ts` |
| Tarjetas KPI y tablas del panel | `frontend/src/app/features/dashboard/dashboard.component.ts` |
| Tablas de productos y lotes | `frontend/src/app/features/lots/lots.component.ts` |
| Despacho y recepción | `frontend/src/app/features/logistics/logistics.component.ts` |
| Telemetría simulada | `frontend/src/app/features/traceability/trace-report.component.ts` |
| Endpoints de operaciones | `backend/src/main/java/com/example/WebIntegrado/controller/OperacionController.java` |
| Regla de negocio despacho → recepción | `backend/src/main/java/com/example/WebIntegrado/service/OperacionService.java` |
| Datos iniciales de la demo | `backend/src/main/java/com/example/WebIntegrado/config/DatosIniciales.java` |

**Rutas de la demo:** `/logistica` (despacho y recepción) → `/trazabilidad` (telemetría)

**Ruta para la aclaración:** `/trazabilidad`

---

## 6. Pruebas y documentación (1 min)

**Ruta en la app donde debes estar:** fuera de la app; abre el informe y la terminal.

| Qué parte del guion | Ruta exacta del archivo |
|---|---|
| 6 pruebas funcionales de Playwright | `frontend/e2e/coldtrace.spec.ts` |
| 1 prueba de capturas | `frontend/e2e/capturas-informe.spec.ts` |
| Configuración de Playwright | `frontend/playwright.config.ts` |
| Script `npm run e2e` | `frontend/package.json` |
| Pruebas de producto (incluye 409 con lotes) | `backend/src/test/java/com/example/WebIntegrado/service/ProductoServiceTest.java` |
| Pruebas de operación | `backend/src/test/java/com/example/WebIntegrado/service/OperacionServiceTest.java` |
| Prueba del controlador de productos | `backend/src/test/java/com/example/WebIntegrado/controller/ProductoControllerTest.java` |
| Pruebas de seguridad y roles (401/403/409) | `backend/src/test/java/com/example/WebIntegrado/controller/SecurityIntegrationTest.java` |
| Prueba de contexto | `backend/src/test/java/com/example/WebIntegrado/WebIntegradoApplicationTests.java` |
| Informe técnico en PDF | `docs/reporte/Informe-Tecnico-ColdTrace.pdf` |
| Informe técnico en HTML | `docs/reporte/informe.html` |
| Informe de avance | `docs/INFORME-AVANCE.md` |
| Capturas | `docs/evidencias/` |
| Repositorio en GitHub | `README.md` |

**Rutas de la demo:**

- Informe: `docs/reporte/Informe-Tecnico-ColdTrace.pdf`
- Capturas: `docs/evidencias/`
- Terminal para Playwright: `frontend` → `npm run e2e`

> **Ojo:** el `package.json` de la raíz `package.json` solo tiene `start`, `build` y `frontend`.
> El script `e2e` está en `frontend/package.json`.

---

## Cierre (1 min)

**Ruta en la app donde debes estar:** `/dashboard` → `/lotes`

| Problema de integración | Ruta exacta del archivo |
|---|---|
| Interfaz mostraba 0 aunque la API respondía: cambio a signals | `frontend/src/app/core/services/coldtrace-store.service.ts` |
| Configuración zoneless de Angular | `frontend/src/app/app.config.ts` |
| Guest recibía 403: reglas de seguridad | `backend/src/main/java/com/example/WebIntegrado/security/SecurityConfig.java` |
| Permisos por endpoint | `backend/src/main/java/com/example/WebIntegrado/controller/ProductoController.java` |
| Reintento sin fin: lógica de reintento | `frontend/src/app/core/services/coldtrace-store.service.ts` |

**Rutas de la demo:**

- Problema 1: `/dashboard` → `/lotes`
- Problema 2: `/login` → `/lotes` como guest, con la pestaña **Network** abierta

---

## Resumen rápido de URLs de la app

| URL | Archivo exacto |
|---|---|
| `/login` | `frontend/src/app/features/auth/login.component.ts` |
| `/dashboard` | `frontend/src/app/features/dashboard/dashboard.component.ts` |
| `/lotes` | `frontend/src/app/features/lots/lots.component.ts` |
| `/productos/:id` | `frontend/src/app/features/lots/producto-detalle.component.ts` |
| `/logistica` | `frontend/src/app/features/logistics/logistics.component.ts` |
| `/trazabilidad` | `frontend/src/app/features/traceability/trace-report.component.ts` |
