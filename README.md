# Stocker (SENA) – Web + Móvil (React) + Backend Java + Stand-alone (CLI)

Este proyecto está preparado para evidencias SENA:

- **GA7-220501096-AA5-EV01**: Servicio web (registro + login).
- **GA7-220501096-AA3-EV01**: Módulos **web**, **móvil** (React/PWA en navegador móvil) y **stand-alone** (CLI Java).
- **GA7-220501096-AA3-EV02**: Módulos codificados y **probados** (JUnit/MockMvc).

## Requisitos

- Docker + Docker Compose
- Java 17
- Maven
- Node 18+

## 1) Base de datos (PostgreSQL)

Desde la raíz:

```bash
docker compose up -d
```

## 2) Backend (Spring Boot)

```bash
cd backend-java
mvn spring-boot:run
```

API:
- `POST http://localhost:8080/api/auth/register`
- `POST http://localhost:8080/api/auth/login`
- `GET  http://localhost:8080/api/items` (requiere token)
- `GET  http://localhost:8080/api/warehouses` (requiere token)
- `GET  http://localhost:8080/api/stock` (requiere token)

Usuario admin inicial (seed):
- **admin@stocker.com / admin123**

### Pruebas (EV02)

```bash
cd backend-java
mvn test
```

## 3) Frontend (React + Vite)

```bash
cd stocker
npm install
npm run dev
```

Opcional: crea `.env` (o usa `.env.example`) para definir la URL del backend.

## 4) Stand-alone (CLI Java)

```bash
cd standalone-java
mvn -q exec:java -Dexec.args="login admin@stocker.com admin123"
```

Puedes cambiar la URL del backend con:

```bash
export STOCKER_API=http://localhost:8080
```

## Notas

- El frontend incluye CRUD funcional para **Referencias** y **Bodegas**, y registro de **Movimientos** en Inventario.
- La vista **Usuarios** está restringida a ADMIN por seguridad.
