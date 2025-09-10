# 📌 CRUD de Registro de Usuarios

Este proyecto es una aplicación web desarrollada con **PHP, MySQL y WAMP** que permite realizar operaciones CRUD (**Crear, Leer, Actualizar y Eliminar**) sobre registros de usuarios.

---

## 📖 Descripción
El sistema de **Registro de Usuarios** permite:
- Crear nuevos usuarios con datos básicos.
- Consultar la lista de usuarios registrados.
- Editar información de los usuarios.
- Eliminar registros de usuarios.

Está pensado como base para proyectos académicos o como punto de partida para sistemas más grandes.

---

## ⚙️ Tecnologías utilizadas
- **Frontend:** HTML5, CSS3, JavaScript  
- **Backend:** PHP 7+  
- **Base de datos:** MySQL  
- **Servidor local:** WAMP (Windows Apache MySQL PHP)

---

## 📂 Estructura del proyecto
```
crud-usuarios/
│── db/                  # Conexión a la base de datos
│    └── conexion.php
│── views/               # Vistas (formularios y tablas)
│    ├── index.php
│    ├── crear.php
│    ├── editar.php
│    └── eliminar.php
│── assets/              # Estilos y scripts
│    ├── css/
│    └── js/
│── README.md            # Documentación
```

---

## 🛠 Instalación y configuración
1. Clonar o copiar este proyecto dentro de la carpeta `www` de WAMP:  
   ```
   C:\wamp64\www\crud-usuarios
   ```
2. Crear la base de datos en MySQL:  
   ```sql
   CREATE DATABASE crud_usuarios;
   ```
3. Importar el archivo `crud_usuarios.sql` en tu gestor de base de datos (phpMyAdmin o MySQL Workbench).
4. Configurar la conexión en `db/conexion.php` con tus credenciales:
   ```php
   $host = "localhost";
   $user = "root";
   $password = "";
   $database = "crud_usuarios";
   ```

---

## 🚀 Uso
- Inicia el servidor WAMP.
- Accede desde el navegador a:
  ```
  http://localhost/crud-usuarios
  ```
- Desde la interfaz podrás:
  - Crear usuarios.
  - Listar todos los registros.
  - Editar información.
  - Eliminar usuarios.

---

## 📷 Capturas de pantalla
*(Aquí puedes agregar imágenes del sistema funcionando, por ejemplo usando la carpeta `/assets/img`)*

---

## 👤 Autor
- Carlos Bolívar  
