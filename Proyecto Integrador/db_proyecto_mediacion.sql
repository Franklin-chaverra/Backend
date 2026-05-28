-- Script para crear la base de datos y tablas para el Proyecto Integrador
-- Compatible con MySQL (XAMPP)

CREATE DATABASE IF NOT EXISTS proyecto_mediacion;
USE proyecto_mediacion;

-- Tabla de perfiles
CREATE TABLE perfiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

-- Tabla de usuarios
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    perfil_id INT,
    FOREIGN KEY (perfil_id) REFERENCES perfiles(id)
);

-- Tabla de tipos de conflicto
CREATE TABLE tipos_conflicto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

-- Tabla de estados de conflicto
CREATE TABLE estados_conflicto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

-- Tabla de mediaciones
CREATE TABLE mediaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    tipo_conflicto_id INT,
    estado_conflicto_id INT,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (tipo_conflicto_id) REFERENCES tipos_conflicto(id),
    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)
);

-- Datos de ejemplo para perfiles
INSERT INTO perfiles (nombre) VALUES ('Administrador'), ('Mediador'), ('Usuario');

-- Datos de ejemplo para tipos de conflicto
INSERT INTO tipos_conflicto (nombre) VALUES ('Familiar'), ('Vecinal'), ('Escolar'), ('Laboral');

-- Datos de ejemplo para estados de conflicto
INSERT INTO estados_conflicto (nombre) VALUES ('Pendiente'), ('En Proceso'), ('Resuelto'), ('Cancelado');

-- Tabla de participantes de mediación
CREATE TABLE participantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL, -- Ejemplo: 'Demandante', 'Demandado', 'Testigo'
    email VARCHAR(100),
    telefono VARCHAR(20),
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
);

-- Tabla de sesiones de mediación
CREATE TABLE sesiones_mediacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    fecha DATETIME NOT NULL,
    descripcion TEXT,
    resultado VARCHAR(100),
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
);

-- Tabla de documentos adjuntos
CREATE TABLE documentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    url VARCHAR(255) NOT NULL,
    fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
);

-- Tabla de historial de estados de mediación
CREATE TABLE historial_estados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    estado_conflicto_id INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    observaciones TEXT,
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id),
    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)
);

-- Tabla de notificaciones
CREATE TABLE notificaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT FALSE,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
