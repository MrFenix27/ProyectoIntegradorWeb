# Colección Postman — ColdTrace API

Colección de evidencias de la API REST. Se ejecuta contra el backend local
(`http://localhost:8080`) con el perfil H2, que carga los datos iniciales.

## Contenido

| Carpeta | Qué valida |
|---|---|
| `01 - Autenticacion` | Login ADMIN/GUEST y registro público con rol forzado a USER |
| `02 - Seguridad por rol` | 401 sin token y 403 para GUEST en escritura |
| `03 - Productos (CRUD)` | Listar, consultar, crear, editar y eliminar productos |
| `04 - Lotes y temperaturas` | CRUD de lotes y lecturas térmicas (incluye PUT/DELETE) |
| `05 - Operaciones` | Despacho, recepción y eliminación de operaciones |

## Ejecución

```powershell
# Backend local con H2 (otra terminal)
cd backend
.\mvnw.cmd spring-boot:run -Dspring-boot.run.profiles=h2

# Desde la raíz del repositorio
postman collection run docs/postman/ColdTrace-API.postman_collection.json `
  --env-var baseUrl=http://localhost:8080
```

También se puede importar el archivo en Postman Desktop y usar **Collection Runner**
con la variable de entorno `baseUrl`.

## Resultado esperado

- **20 peticiones**
- **36 aserciones**
- **0 fallos**
- Códigos esperados: `200`, `201`, `204`, `400`, `401` y `403` según el caso.

La salida verbose real de la última ejecución se guarda localmente en
`runs/postman-verbose.txt` (no se versiona porque contiene JWT de desarrollo).
Las capturas usadas por el informe se generan con
`node scripts/generar-evidencia-postman.mjs` desde `frontend/` y se guardan en
`docs/evidencias/postman-*.png`.

> Las credenciales y los JWT de la colección son de desarrollo/local. No se usan
> secretos de producción.
