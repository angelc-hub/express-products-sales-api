# Products & Sales CRUD Backend

API RESTful construida con **Node.js**, **Express** y **SQLite** que proporciona autenticación de usuarios, gestión de inventario de productos y registro de ventas.

## Características

- 🔐 **Autenticación JWT**: Registro y login seguro con contraseñas encriptadas con `bcryptjs` y tokens JWT.
- 📦 **Gestión de Productos**: Operaciones CRUD completas para productos (SKU, nombre, descripción, precio, stock).
- 💰 **Gestión de Ventas**: Registro y control de ventas asociadas a productos y usuarios autenticados.
- 📚 **Documentación Interactiva (Swagger)**: Documentación de la API disponible mediante Swagger UI.
- 🗄️ **Base de Datos SQLite**: Almacenamiento local ligero con inicialización automática de tablas y claves foráneas habilitadas.

---

## Estructura del Proyecto

```text
src/
├── config/         # Configuración de base de datos (SQLite) y Swagger
├── controllers/    # Controladores de lógica de negocio (Auth, Product, Sale)
├── errors/         # Clases de error personalizadas (AppError)
├── middlewares/    # Middlewares de autenticación (JWT) y manejo de errores
├── routes/         # Definición de rutas Express (auth, products, sales)
├── services/       # Capa de servicios y consultas a la base de datos
├── app.js          # Configuración de la aplicación Express y middlewares globales
└── server.js       # Punto de entrada para iniciar el servidor
```

---

## Requisitos Previos

- **Node.js** (versión 18 o superior recomendada para soporte nativo de `--watch`).
- **npm** (incluido con Node.js).

---

## Instalación y Configuración

1. **Clonar o descargar el repositorio**.
2. **Instalar dependencias**:
   ```bash
   npm install
   ```
3. **Configurar las variables de entorno**:
   Copia el archivo `.env.example` como `.env` en la raíz del proyecto y ajusta los valores si es necesario:
   ```bash
   cp .env.example .env
   ```
   Variables configuradas por defecto:
   ```env
   PORT=3000
   DB_NAME=database.sqlite
   JWT_SECRET=super_secret_jwt_key_12345
   JWT_EXPIRES_IN=24h
   ```

---

## Ejecución

- **Modo Producción**:
  ```bash
  npm start
  ```
- **Modo Desarrollo (con auto-recarga `--watch`)**:
  ```bash
  npm run dev
  ```

El servidor se iniciará en `http://localhost:3000`.

---

## Documentación de la API

Una vez que el servidor esté en ejecución, puedes acceder a la documentación interactiva de Swagger UI en:

👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

---

## Endpoints Principales

### Autenticación (`/api/auth`)
- `POST /api/auth/register` - Registrar un nuevo usuario.
- `POST /api/auth/login` - Iniciar sesión y obtener token JWT.

### Productos (`/api/products`)
- `GET /api/products` - Listar todos los productos.
- `GET /api/products/:id` - Obtener un producto por ID.
- `POST /api/products` - Crear un producto *(Requiere autenticación)*.
- `PUT /api/products/:id` - Actualizar un producto *(Requiere autenticación)*.
- `DELETE /api/products/:id` - Eliminar un producto *(Requiere autenticación)*.

### Ventas (`/api/sales`)
- `GET /api/sales` - Listar todas las ventas *(Requiere autenticación)*.
- `POST /api/sales` - Registrar una nueva venta *(Requiere autenticación)*.
