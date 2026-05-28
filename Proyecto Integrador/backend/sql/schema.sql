-- Schema para proyecto_mediacion
DROP DATABASE IF EXISTS proyecto_mediacion;
CREATE DATABASE proyecto_mediacion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE proyecto_mediacion;

CREATE TABLE perfiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(200) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  perfil_id INT,
  fechaAlta DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (perfil_id) REFERENCES perfiles(id)
);

CREATE TABLE tipos_conflicto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL
);

CREATE TABLE estados_conflicto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE conflictos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuarioDemandanteId INT,
  usuarioDemandadoId INT,
  tipoConflictoId INT,
  estadoConflictoId INT,
  asunto VARCHAR(255),
  descripcion TEXT,
  montoReclamado DECIMAL(12,2),
  fechaAlta DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mediaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  conflictoId INT,
  mediadorId INT,
  estadoConflictoId INT,
  fechaMediacion DATETIME,
  lugar VARCHAR(255),
  observaciones TEXT,
  fechaRegistro DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE publicaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuarioId INT,
  contenido TEXT,
  imagen VARCHAR(255),
  fechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notificaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  mensaje TEXT,
  leida TINYINT(1) DEFAULT 0,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE participantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mediacion_id INT,
  nombre VARCHAR(200),
  tipo VARCHAR(100),
  email VARCHAR(150),
  telefono VARCHAR(40)
);

CREATE TABLE sesiones_mediacion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mediacion_id INT,
  fecha DATETIME,
  hora TIME,
  duracion_min INT,
  estado VARCHAR(100),
  descripcion TEXT,
  resultado VARCHAR(200)
);

CREATE TABLE documentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mediacion_id INT,
  nombre VARCHAR(255),
  url VARCHAR(255),
  ruta VARCHAR(255),
  fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE historial_estados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mediacion_id INT,
  conflicto_id INT,
  estado_conflicto_id INT,
  estado_id INT,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  observaciones TEXT,
  comentario TEXT
);

-- Índices y relaciones adicionales pueden añadirse según necesidad
