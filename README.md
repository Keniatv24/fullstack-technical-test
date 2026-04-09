# Fullstack Technical Test

Aplicación fullstack para la gestión de productos con autenticación, construida con una arquitectura moderna basada en NestJS (backend) y React + Vite (frontend).

Este proyecto implementa un flujo completo de autenticación, CRUD de productos, paginación y manejo de estado, siguiendo buenas prácticas de desarrollo y separación de responsabilidades.

---

## Autora

Kenia Margarita Toscano Vazquez  
Ingeniería de Sistemas – Universidad EAFIT

---
### ANTES DE EMPEZAR
el usuario y la contraseña para ingresar en el login es: 
- Usuario: kenia@test.com
- Contraseña: 12345678


## Problema y enfoque

El objetivo es construir una aplicación que permita gestionar productos de forma eficiente, segura y escalable.

Se diseñó una solución basada en:

- API REST desacoplada
- Autenticación stateless con JWT
- Manejo centralizado de estado en frontend
- Paginación desde backend para eficiencia

---

## Tecnologías

| Capa | Tecnología |
|-----|-----------|
| Backend | NestJS |
| Base de datos | MongoDB + Mongoose |
| Autenticación | JWT |
| Frontend | React + Vite |
| Lenguaje | TypeScript |
| Estado | Zustand |
| Estilos | Tailwind CSS |
| HTTP | Axios |

---

## Funcionalidades principales

- Autenticación de usuarios (login)
- Persistencia de sesión con localStorage
- Protección de rutas
- CRUD completo de productos
- Paginación (6 productos por página)
- Manejo de errores y estados de carga
- Validación de formularios
- UI tipo dashboard

---

## Arquitectura (visión rápida)

El sistema sigue una arquitectura cliente-servidor:

- El backend expone una API REST
- El frontend consume la API mediante Axios
- El estado global se maneja con Zustand
- La autenticación se basa en tokens JWT

---

## Instalación

### 1. Clonar repositorio

```bash
git clone https://github.com/Keniatv24/fullstack-technical-test
cd fullstack-technical-test
```


## Backend
#### 2. Instalar dependencias

```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

Crear archivo .env:

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/products-db
JWT_SECRET=secretKey
```

### 4. Ejecutar backend

```bash
npm run start:dev
```

Disponible en:

```bash
http://localhost:3000
```

### Frontend
## 5. Instalar dependencias
```bash
cd frontend
npm install
```

### 6. Ejecutar frontend
```bash
npm run dev
```

Disponible en:

```bash
http://localhost:5173
```

### Endpoints principales
Auth
```bash
POST /auth/login
GET  /auth/me
```

Products
```bash
GET    /products?page=1&limit=6
POST   /products
PATCH  /products/:id
DELETE /products/:id
```

## Estructura del proyecto

<pre>
fullstack-technical-test/
│
├── backend/                         # API NestJS
│   ├── src/
│   │   ├── auth/                   # autenticación
│   │   ├── products/               # módulo de productos
│   │   │   ├── dto/               # validación de datos
│   │   │   ├── schemas/           # esquema Mongo
│   │   │   ├── products.controller.ts
│   │   │   ├── products.service.ts
│   │   │   └── products.module.ts
│   │   └── main.ts
│
├── frontend/                        # React App
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── products/
│   │   │       ├── pages/
│   │   │       └── components/
│   │   ├── store/                  # Zustand (estado global)
│   │   ├── services/               # consumo API
│   │   ├── lib/                    # configuración axios
│   │   └── main.tsx
│
└── README.md
</pre>
### Manejo de estado

Se utilizó Zustand para:

- Autenticación (auth.store.ts)
- Productos (products.store.ts)

Permite:

- Centralizar la lógica
- Reducir complejidad
- Mejor escalabilidad
- Decisiones técnicas
- La paginación se implementa en backend para mejorar rendimiento
- Se estandarizó la respuesta de la API para facilitar el consumo
- JWT permite autenticación sin estado en servidor
- Zustand reduce boilerplate frente a Redux
- Tailwind permite desarrollo rápido y consistente

### Flujo de usuario
1. El usuario inicia sesión
2. Se guarda el token en localStorage
3. Se accede al dashboard
4. Se listan productos paginados
5. El usuario puede:
- Crear producto
- Editar producto
- Eliminar producto
- El estado se actualiza automáticamente

### Posibles mejoras
- Sistema de roles (admin/user)
- Subida de imágenes
- Filtros y búsqueda avanzada
- Notificaciones tipo toast
- Tests automatizados
- Dockerización

## Autor

Kenia Margarita Toscano Vazquez  
Ingeniería de Sistemas  
Universidad EAFIT
