# STOCKER – Sistema de Control de Inventario

## Descripción

Proyecto académico desarrollado para el SENA en el marco de la Guía de Aprendizaje 7 (GA7).  
El sistema permite la gestión de inventario mediante una API REST con autenticación JWT, conexión a PostgreSQL y una implementación manual de JDBC como evidencia técnica.

---

## Tecnologías Utilizadas

- Java 17+
- Spring Boot 3
- Spring Security
- JWT
- PostgreSQL 16
- Flyway (migraciones)
- JDBC (implementación manual)
- React (Frontend)

---

## Estructura del Proyecto

```
Stocker/
│
├── backend-java/        API REST (Spring Boot)
├── stocker/             Frontend React
├── standalone-java/     Cliente Java por consola
└── docker-compose.yml   Configuración opcional
```

---

## Requisitos

- Java 17 o superior
- PostgreSQL 16.x
- Git
- Node.js (para ejecutar el frontend)

---

## Configuración de Base de Datos

Crear el usuario:

```sql
CREATE ROLE stocker LOGIN PASSWORD 'stocker';
```

Crear la base de datos:

```sql
CREATE DATABASE stocker OWNER stocker;
```

---

## Ejecución del Backend (sin instalar Maven)

El proyecto incluye Maven Wrapper.

Ubicarse en la carpeta:

```
backend-java
```

En Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

En Linux o Mac:

```bash
./mvnw spring-boot:run
```

Si la configuración es correcta, se mostrará en consola:

```
Started StockerApplication
Tomcat started on port 8080
```

---

## Migraciones con Flyway

Al iniciar el backend se ejecuta automáticamente el script:

```
V1__init.sql
```

Se crean las siguientes tablas:

- users
- items
- warehouses
- stock
- movements

---

## Autenticación

### Registro

POST  
http://localhost:8080/api/auth/register

### Login

POST  
http://localhost:8080/api/auth/login

---

## Implementación JDBC (Requisito GA7-AA2)

Se implementó conexión manual a base de datos utilizando:

- java.sql.Connection  
- java.sql.PreparedStatement  
- java.sql.ResultSet  

Ubicación del código:

```
backend-java/src/main/java/com/stocker/jdbc/
```

---

## Endpoints JDBC

### Listar productos (JDBC)

GET  
http://localhost:8080/api/jdbc/items

Respuesta ejemplo:

```json
[]
```

---

### Crear producto (JDBC)

POST  
http://localhost:8080/api/jdbc/items

Body de ejemplo:

```json
{
  "barcode": "123456",
  "name": "Producto JDBC",
  "presentation": "Caja",
  "category": "Prueba",
  "ivaPercent": 19,
  "minStock": 5,
  "unitsPerPack": 1,
  "active": true,
  "imageUrl": null
}
```

---

## Ejecución del Frontend

Ubicarse en:

```
stocker
```

Instalar dependencias:

```bash
npm install
```

Ejecutar:

```bash
npm run dev
```

---

## Evidencias Cumplidas (GA7)

- Conexión a base de datos PostgreSQL
- Implementación de servicios web REST
- Autenticación con JWT
- Uso de Spring Boot como framework
- Migraciones con Flyway
- Implementación manual de JDBC
- CRUD de inventario
- Control de roles

---

## Estado del Proyecto

Backend funcional  
Conexión a PostgreSQL verificada  
Migraciones ejecutadas correctamente  
JDBC operativo  
Proyecto listo para sustentación académica
