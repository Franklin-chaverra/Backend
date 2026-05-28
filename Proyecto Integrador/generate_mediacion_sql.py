from pathlib import Path

path = Path(r'c:\Users\usuario\Desktop\Evaluacion jessy jossy\Repo-FrontNJ\Proyecto Integrador\db_proyecto_mediacion_data.sql')
lines = []
lines.append('-- Script único para crear la base de datos y poblarla con datos de ejemplo')
lines.append('DROP DATABASE IF EXISTS proyecto_mediacion;')
lines.append('CREATE DATABASE proyecto_mediacion;')
lines.append('USE proyecto_mediacion;')
lines.append('SET FOREIGN_KEY_CHECKS = 0;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS perfiles (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    nombre VARCHAR(50) NOT NULL')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS usuarios (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    nombre VARCHAR(100) NOT NULL,')
lines.append('    email VARCHAR(100) NOT NULL UNIQUE,')
lines.append('    password VARCHAR(255) NOT NULL,')
lines.append('    perfil_id INT,')
lines.append('    FOREIGN KEY (perfil_id) REFERENCES perfiles(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS tipos_conflicto (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    nombre VARCHAR(100) NOT NULL')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS estados_conflicto (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    nombre VARCHAR(50) NOT NULL')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS mediaciones (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    usuario_id INT,')
lines.append('    tipo_conflicto_id INT,')
lines.append('    estado_conflicto_id INT,')
lines.append('    descripcion TEXT,')
lines.append('    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,')
lines.append('    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),')
lines.append('    FOREIGN KEY (tipo_conflicto_id) REFERENCES tipos_conflicto(id),')
lines.append('    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS participantes (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    mediacion_id INT NOT NULL,')
lines.append('    nombre VARCHAR(100) NOT NULL,')
lines.append('    tipo VARCHAR(50) NOT NULL,')
lines.append('    email VARCHAR(100),')
lines.append('    telefono VARCHAR(20),')
lines.append('    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS sesiones_mediacion (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    mediacion_id INT NOT NULL,')
lines.append('    fecha DATETIME NOT NULL,')
lines.append('    descripcion TEXT,')
lines.append('    resultado VARCHAR(100),')
lines.append('    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS documentos (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    mediacion_id INT NOT NULL,')
lines.append('    nombre VARCHAR(255) NOT NULL,')
lines.append('    url VARCHAR(255) NOT NULL,')
lines.append('    fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,')
lines.append('    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS historial_estados (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    mediacion_id INT NOT NULL,')
lines.append('    estado_conflicto_id INT NOT NULL,')
lines.append('    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,')
lines.append('    observaciones TEXT,')
lines.append('    FOREIGN KEY (mediacion_id) REFERENCES mediaciones(id),')
lines.append('    FOREIGN KEY (estado_conflicto_id) REFERENCES estados_conflicto(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('CREATE TABLE IF NOT EXISTS notificaciones (')
lines.append('    id INT AUTO_INCREMENT PRIMARY KEY,')
lines.append('    usuario_id INT NOT NULL,')
lines.append('    mensaje TEXT NOT NULL,')
lines.append('    leida BOOLEAN DEFAULT FALSE,')
lines.append('    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,')
lines.append('    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)')
lines.append(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;')
lines.append('')
lines.append('-- Datos iniciales')
lines.append('INSERT INTO perfiles (id, nombre) VALUES')
lines.append("(1, 'Administrador'),")
lines.append("(2, 'Mediador'),")
lines.append("(3, 'Usuario');")
lines.append('')
lines.append('INSERT INTO tipos_conflicto (id, nombre) VALUES')
lines.append("(1, 'Familiar'),")
lines.append("(2, 'Vecinal'),")
lines.append("(3, 'Escolar'),")
lines.append("(4, 'Laboral');")
lines.append('')
lines.append('INSERT INTO estados_conflicto (id, nombre) VALUES')
lines.append("(1, 'Pendiente'),")
lines.append("(2, 'En Proceso'),")
lines.append("(3, 'Resuelto'),")
lines.append("(4, 'Cancelado');")
lines.append('')
first_names = ['Ana', 'Luis', 'María', 'Carlos', 'Lucía', 'Pedro', 'Sofía', 'Javier', 'Elena', 'Miguel', 'Valeria', 'Diego', 'Paula', 'Andrés', 'Natalia', 'David', 'Camila', 'Santiago', 'Martina', 'Emilio', 'Renata', 'Tomás', 'Isabella', 'Mateo', 'Gabriela', 'Samuel', 'Victoria', 'Daniela', 'Sebastián', 'Mariana', 'Juan', 'Alicia', 'Pablo', 'Andrea', 'Felipe', 'Lorena', 'Hugo', 'Carmen', 'Ricardo', 'Patricia', 'Francisco', 'Silvia', 'Oscar', 'Teresa', 'Raúl', 'Claudia', 'Manuel', 'Julia', 'Álvaro', 'Marta']
last_names = ['Torres', 'Pérez', 'Gómez', 'Ruiz', 'Fernández', 'Sánchez', 'Ramírez', 'López', 'Díaz', 'Castro', 'Romero', 'Vargas', 'Herrera', 'Molina', 'Jiménez', 'Navarro', 'Ortega', 'Ramos', 'Silva', 'Reyes', 'Peña', 'Soto', 'Ríos', 'Aguirre', 'Paredes', 'Salazar', 'Méndez', 'Cordero', 'Cruz', 'Bravo', 'Fuentes', 'Rojas', 'Carrillo', 'Medina', 'Ponce', 'Solís', 'Lara', 'Mora', 'Duarte', 'Rivas', 'Guzmán', 'Benítez', 'Vela', 'Godoy', 'Tapia', 'Castaño', 'Zamora', 'Maldonado', 'Vega']
profiles = [1, 2, 3]
lines.append('INSERT INTO usuarios (id, nombre, email, password, perfil_id) VALUES')
for i in range(1, 101):
    name = f"{first_names[(i - 1) % len(first_names)]} {last_names[(i - 1) % len(last_names)]}"
    email = f"usuario{i}@concilia.com"
    perfil_id = profiles[(i - 1) % len(profiles)]
    comma = ',' if i < 100 else ';'
    lines.append(f"({i}, '{name}', '{email}', 'pass123', {perfil_id}){comma}")
lines.append('')
descriptions = ['Conflicto familiar por herencia', 'Disputa vecinal por ruido', 'Problema escolar entre estudiantes', 'Conflicto laboral por despido', 'Conflicto familiar por custodia', 'Disputa vecinal por estacionamiento', 'Problema escolar con profesores', 'Conflicto laboral por salario', 'Conflicto familiar por vivienda', 'Disputa vecinal por basura']
lines.append('INSERT INTO mediaciones (usuario_id, tipo_conflicto_id, estado_conflicto_id, descripcion, fecha_creacion) VALUES')
for i in range(1, 101):
    user_id = i
    tipo = ((i - 1) % 4) + 1
    estado = ((i + 1) % 4) + 1
    desc = descriptions[(i - 1) % len(descriptions)]
    fecha = f"2026-05-{(i - 1) % 30 + 1:02d} {(9 + (i - 1) % 10):02d}:00:00"
    comma = ',' if i < 100 else ';'
    lines.append(f"({user_id}, {tipo}, {estado}, '{desc}', '{fecha}'){comma}")
lines.append('')
participant_types = ['Demandante', 'Demandado', 'Testigo']
lines.append('INSERT INTO participantes (mediacion_id, nombre, tipo, email, telefono) VALUES')
for i in range(1, 101):
    mediacion_id = i
    tipo = participant_types[(i - 1) % len(participant_types)]
    name = f"Participante {i}"
    email = f"participante{i}@concilia.com"
    phone = f"3000000{i:03d}"
    comma = ',' if i < 100 else ';'
    lines.append(f"({mediacion_id}, '{name}', '{tipo}', '{email}', '{phone}'){comma}")
lines.append('')
results = ['Pendiente', 'En proceso', 'Resuelto']
lines.append('INSERT INTO sesiones_mediacion (mediacion_id, fecha, descripcion, resultado) VALUES')
for i in range(1, 101):
    mediacion_id = i
    fecha = f"2026-06-{(i - 1) % 30 + 1:02d} {(8 + (i - 1) % 10):02d}:00:00"
    desc = f"Sesión de mediación {i}"
    resultado = results[(i - 1) % len(results)]
    comma = ',' if i < 100 else ';'
    lines.append(f"({mediacion_id}, '{fecha}', '{desc}', '{resultado}'){comma}")
lines.append('')
lines.append('INSERT INTO historial_estados (mediacion_id, estado_conflicto_id, fecha, observaciones) VALUES')
for i in range(1, 101):
    mediacion_id = i
    estado = ((i - 1) % 4) + 1
    fecha = f"2026-06-{(i - 1) % 30 + 1:02d} {(10 + (i - 1) % 10):02d}:00:00"
    obs = f"Cambio de estado {i}"
    comma = ',' if i < 100 else ';'
    lines.append(f"({mediacion_id}, {estado}, '{fecha}', '{obs}'){comma}")
lines.append('')
lines.append('INSERT INTO documentos (mediacion_id, nombre, url, fecha_subida) VALUES')
for i in range(1, 101):
    mediacion_id = i
    nombre = f"Documento_{i}.pdf"
    url = f"https://ejemplo.com/docs/documento{i}.pdf"
    fecha = f"2026-06-{(i - 1) % 30 + 1:02d} {(11 + (i - 1) % 10):02d}:00:00"
    comma = ',' if i < 100 else ';'
    lines.append(f"({mediacion_id}, '{nombre}', '{url}', '{fecha}'){comma}")
lines.append('')
lines.append('INSERT INTO notificaciones (usuario_id, mensaje, leida, fecha) VALUES')
for i in range(1, 101):
    usuario_id = i
    mensaje = f"Notificación {i} para usuario {i}"
    leida = 1 if i % 3 == 0 else 0
    fecha = f"2026-06-{(i - 1) % 30 + 1:02d} {(12 + (i - 1) % 10):02d}:00:00"
    comma = ',' if i < 100 else ';'
    lines.append(f"({usuario_id}, '{mensaje}', {leida}, '{fecha}'){comma}")
lines.append('')
lines.append('SET FOREIGN_KEY_CHECKS = 1;')
p.write_text('\n'.join(lines) + '\n', encoding='utf-8')
