-- Script único para crear la base de datos y poblarla con datos de ejemplo
DROP DATABASE IF EXISTS proyecto_mediacion;
CREATE DATABASE proyecto_mediacion;
USE proyecto_mediacion;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS perfiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    perfil_id INT,
    FOREIGN KEY (perfil_id) REFERENCES perfiles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS tipos_conflicto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS estados_conflicto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS mediaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    tipo_conflicto_id INT,
    estado_conflicto_id INT,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (tipo_conflicto_id) REFERENCES tipos_conflicto(id),
    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS participantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    telefono VARCHAR(20),
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS sesiones_mediacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    fecha DATETIME NOT NULL,
    descripcion TEXT,
    resultado VARCHAR(100),
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS documentos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    url VARCHAR(255) NOT NULL,
    fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS historial_estados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    mediacion_id INT NOT NULL,
    estado_conflicto_id INT NOT NULL,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    observaciones TEXT,
    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id),
    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS notificaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    mensaje TEXT NOT NULL,
    leida BOOLEAN DEFAULT FALSE,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Datos iniciales
INSERT INTO perfiles (id, nombre) VALUES
(1, 'Administrador'),
(2, 'Mediador'),
(3, 'Usuario');

INSERT INTO tipos_conflicto (id, nombre) VALUES
(1, 'Familiar'),
(2, 'Vecinal'),
(3, 'Escolar'),
(4, 'Laboral');

INSERT INTO estados_conflicto (id, nombre) VALUES
(1, 'Pendiente'),
(2, 'En Proceso'),
(3, 'Resuelto'),
(4, 'Cancelado');

INSERT INTO usuarios (id, nombre, email, password, perfil_id) VALUES
INSERT INTO mediaciones (usuario_id, tipo_conflicto_id, estado_conflicto_id, descripcion, fecha_creacion) VALUES
INSERT INTO participantes (mediacion_id, nombre, tipo, email, telefono) VALUES
INSERT INTO sesiones_mediacion (mediacion_id, fecha, descripcion, resultado) VALUES
INSERT INTO historial_estados (mediacion_id, estado_conflicto_id, fecha, observaciones) VALUES
INSERT INTO documentos (mediacion_id, nombre, url, fecha_subida) VALUES
INSERT INTO notificaciones (usuario_id, mensaje, leida, fecha) VALUES
SET FOREIGN_KEY_CHECKS = 1;
