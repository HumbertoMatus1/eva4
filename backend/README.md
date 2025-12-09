# 🎓 Gestor Académico Pro

**Aplicación Web Full Stack para la gestión y organización de actividades académicas.**

Este proyecto es una solución integral que permite a los estudiantes organizar sus asignaturas, programar tareas y evaluaciones, y llevar un seguimiento de su estado (pendiente o completado). Desarrollado utilizando una arquitectura moderna separada entre Backend (API RESTful) y Frontend (SPA).

---

## 🛠️ Tecnologías Utilizadas

### Backend (API & Lógica)
* **Lenguaje:** Python 3.x
* **Framework:** Django 5+
* **API Toolkit:** Django REST Framework (DRF)
* **Seguridad:** Simple JWT (JSON Web Tokens)
* **Documentación:** drf-spectacular (Swagger UI)
* **Base de Datos:** SQLite (Relacional)
* **Middleware:** Django CORS Headers

### Frontend (Interfaz de Usuario)
* **Framework:** React.js
* **Build Tool:** Vite
* **Cliente HTTP:** Axios
* **Estilos:** CSS3 Moderno (Glassmorphism / Dark Mode)

---

## ⚙️ Instrucciones de Instalación y Ejecución

Sigue estos pasos para desplegar el entorno de desarrollo localmente.

### 1. Configuración del Backend (Servidor)

1.  Abre una terminal y navega a la carpeta del backend:
    ```bash
    cd backend
    ```

2.  Crea y activa tu entorno virtual (si no lo tienes):
    * **Windows:**
        ```bash
        python -m venv venv
        .\venv\Scripts\Activate
        ```
    * **Mac/Linux:**
        ```bash
        python3 -m venv venv
        source venv/bin/activate
        ```

3.  Instala las dependencias necesarias:
    ```bash
    pip install django djangorestframework djangorestframework-simplejwt django-cors-headers drf-spectacular
    ```

4.  Aplica las migraciones a la base de datos:
    ```bash
    python manage.py migrate
    ```

5.  Crea un superusuario (Administrador) para acceder al sistema:
    ```bash
    python manage.py createsuperuser
    ```
    *(Sigue las instrucciones en pantalla para definir usuario y contraseña).*

6.  **Inicia el servidor:**
    ```bash
    python manage.py runserver
    ```
    *El backend estará corriendo en: `http://127.0.0.1:8000/`*

---

### 2. Configuración del Frontend (Cliente)

1.  Abre una **SEGUNDA terminal** (sin cerrar la del backend) y navega a la carpeta del frontend:
    ```bash
    cd frontend
    ```

2.  Instala las dependencias de Node.js:
    ```bash
    npm install
    ```

3.  **Inicia la aplicación web:**
    ```bash
    npx vite dev
    ```
    *El frontend estará disponible en: `http://localhost:5173/`*

---

## 🔗 Endpoints Implementados (API)

La API cuenta con documentación automática interactiva (Swagger).

* **Ver Documentación Completa:** [http://127.0.0.1:8000/api/docs/](http://127.0.0.1:8000/api/docs/)

### 🔐 Autenticación
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/token/` | Obtener par de tokens (Access + Refresh) enviando usuario y contraseña. |
| `POST` | `/api/token/refresh/` | Refrescar el token de acceso. |

### 📚 Asignaturas
*Rutas protegidas (Requiere Token)*
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/asignaturas/` | Listar todas las asignaturas del usuario. |
| `POST` | `/api/asignaturas/` | Crear una nueva asignatura. |
| `PUT` | `/api/asignaturas/{id}/` | Actualizar una asignatura existente. |
| `DELETE` | `/api/asignaturas/{id}/` | Eliminar una asignatura. |

### 📝 Tareas / Actividades
*Rutas protegidas (Requiere Token)*
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/tareas/` | Listar todas las tareas. |
| `POST` | `/api/tareas/` | Crear una nueva tarea. |
| `PUT` | `/api/tareas/{id}/` | Actualizar tarea (ej: marcar como completada). |
| `DELETE` | `/api/tareas/{id}/` | Eliminar una tarea. |

---

## 👤 Credenciales de Prueba

Para probar la aplicación inmediatamente, puedes utilizar las siguientes credenciales (si fueron creadas):

* **Usuario:** `admin`
* **Contraseña:** `1234`

---
