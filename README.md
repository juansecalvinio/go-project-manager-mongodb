# MongoDB Migrations

Proyecto para gestionar migraciones de la base de datos MongoDB usando migrate-mongo.

## Setup Local

1. Instalar dependencias:
```bash
npm install
```

2. Copiar `.env.example` a `.env` y configurar:
```bash
cp .env.example .env
# Editar .env con tus credenciales
```

3. Ver estado de migraciones:
```bash
npx migrate-mongo status
```

4. Ejecutar migraciones pendientes:
```bash
npx migrate-mongo up
```

5. Revertir última migración:
```bash
npx migrate-mongo down
```

## Crear nueva migración
```bash
npx migrate-mongo create nombre-descriptivo-de-la-migracion
```

Esto creará un archivo en `migrations/` que debes editar con tus cambios.

## Comandos útiles

- `npx migrate-mongo status` - Ver estado de migraciones
- `npx migrate-mongo up` - Ejecutar migraciones pendientes
- `npx migrate-mongo down` - Revertir última migración
- `npx migrate-mongo create <name>` - Crear nueva migración

## CI/CD

Las migraciones se ejecutan automáticamente en GitHub Actions cuando:
- Se hace push a `main`
- Se modifican archivos en `migrations/`
- Se ejecuta manualmente desde GitHub Actions

## Configuración de Secrets en GitHub

En GitHub → Settings → Secrets → Actions, agregar:
- `MONGO_URL`: URL completa de conexión a MongoDB Atlas
```

### 8. **Estructura final:**
```
mongodb-migrations/
├── .github/
│   └── workflows/
│       └── migrate.yml
├── migrations/
│   └── 20241209143000-create-example-collection.js
├── .gitignore
├── .env                        # No se commitea
├── .env.example
├── migrate-mongo-config.js
├── package.json
├── package-lock.json
└── README.md