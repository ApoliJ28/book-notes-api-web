# 📚 Book Notes Manager

Una aplicación web minimalista para gestionar tu lista de lectura personal. Inspirada en el estilo de [Derek Sivers](https://sive.rs/book), este proyecto permite guardar libros, escribir reseñas, calificarlos y visualizarlos con sus portadas originales obtenidas automáticamente a través de la API de Open Library.

## 🚀 Características

* **Visualización de Portadas:** Integración con Open Library API para renderizar portadas basadas en el ISBN.
* **Gestión de Libros (CRUD):**
    * **Create:** Añadir libros con título, autor, ISBN, fecha, nota y reseña.
    * **Read:** Listado visual ordenado por fecha de creación.
    * **Update:** Editar reseñas o corregir datos de libros existentes.
    * **Delete:** Eliminar libros de la base de datos.
* **Persistencia:** Datos almacenados en base de datos relacional (PostgreSQL).

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, CSS3, EJS (Embedded JavaScript Templating).
* **Backend:** Node.js, Express.js.
* **Base de Datos:** PostgreSQL (`pg`).
* **Herramientas:** Axios (Peticiones HTTP), Body-Parser.

---

## ⚙️ Instalación y Configuración

Sigue estos pasos para levantar el proyecto en tu entorno local.

### 1. Clonar el repositorio
Descarga el código fuente en tu computadora.

### 2. Instalar dependencias
Abre la terminal en la carpeta raíz del proyecto y ejecuta:

```bash
npm install
```

### 3. Configuración de Base de Datos (PostgreSQL)

```
CREATE TABLE book_notes (
    id SERIAL PRIMARY KEY,
    isbn VARCHAR(30),
    title VARCHAR(200) NOT NULL,
    author VARCHAR(200),
    date_read DATE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 10),
    review TEXT,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
### 4. Ejecución del Servidor

```
node index.js
```
