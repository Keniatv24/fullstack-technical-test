# Fullstack Technical Test

Aplicación fullstack para la gestión de productos con autenticación, construida con una arquitectura moderna basada en NestJS (backend) y React + Vite (frontend).

Este proyecto implementa un flujo completo de autenticación, CRUD de productos, paginación y manejo de estado, con enfoque en buenas prácticas y experiencia de usuario.

---

## Tecnologías utilizadas

### Backend
- NestJS
- MongoDB + Mongoose
- JWT Authentication
- REST API

### Frontend
- React + Vite
- TypeScript
- Zustand (state management)
- Axios (HTTP client)
- Tailwind CSS

---

## Funcionalidades principales

- Autenticación de usuarios (login con JWT)
- Persistencia de sesión mediante localStorage
- Protección de rutas
- CRUD completo de productos:
  - Crear
  - Listar
  - Editar
  - Eliminar
- Paginación de productos (6 por página)
- Manejo de estados:
  - Loading
  - Errores
- Validación de formularios
- Feedback visual para acciones del usuario

---

## Estructura del proyecto

\`\`\`
fullstack-technical-test/
│
├── backend/        # API REST (NestJS)
│   ├── src/
│   │   ├── auth/
│   │   ├── products/
│   │   └── ...
│
├── frontend/       # Aplicación React
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── products/
│   │   ├── store/
│   │   ├── services/
│   │   └── ...
│
└── README.md
\`\`\`

---

## Instalación y ejecución

### 1. Clonar el repositorio

\`\`\`bash
git clone <URL_DEL_REPOSITORIO>
cd fullstack-technical-test
\`\`\`

---

## Backend

### Configuración

\`\`\`bash
cd backend
npm install
\`\`\`

Crear archivo \`.env\`:

\`\`\`env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/products-db
JWT_SECRET=secretKey
\`\`\`

### Ejecutar servidor

\`\`\`bash
npm run start:dev
\`\`\`

El backend correrá en:

\`\`\`
http://localhost:3000
\`\`\`

---

## Frontend

### Configuración

\`\`\`bash
cd frontend
npm install
\`\`\`

### Ejecutar aplicación

\`\`\`bash
npm run dev
\`\`\`

El frontend correrá en:

\`\`\`
http://localhost:5173
\`\`\`

---

## API Endpoints principales

### Auth

\`\`\`
POST /auth/login
GET /auth/me
\`\`\`

### Products

\`\`\`
GET    /products?page=1&limit=6
POST   /products
PATCH  /products/:id
DELETE /products/:id
\`\`\`

---

## Manejo de estado

Se utilizó Zustand para manejar el estado global:

- Autenticación (\`auth.store.ts\`)
- Productos (\`products.store.ts\`)

Esto permite:
- Centralizar lógica de negocio
- Reducir prop drilling
- Mantener código más limpio y escalable

---

## Decisiones técnicas

- Se implementó paginación desde backend para optimizar rendimiento.
- Se estandarizó la respuesta de la API para facilitar el consumo desde frontend.
- Se utilizó JWT para autenticación stateless.
- Zustand fue elegido por su simplicidad y bajo boilerplate frente a Redux.
- Tailwind CSS permite desarrollo rápido y consistente de UI.

---

## Posibles mejoras

- Implementación de roles y permisos
- Subida de imágenes para productos
- Filtros y búsqueda avanzada
- Notificaciones tipo toast
- Tests automatizados (unit e integration)
- Dockerización del proyecto

---

## Autor

Kenia Margarita Toscano Vazquez  
Ingeniería de Sistemas  
Universidad EAFIT
