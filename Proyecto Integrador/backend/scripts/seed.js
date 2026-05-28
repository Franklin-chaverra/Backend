const pool = require('../config/db');
const bcrypt = require('bcryptjs');

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function lorem(words = 10) {
  const txt =
    'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua';
  return txt.split(' ').slice(0, words).join(' ');
}

async function seed() {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Ensure base lookup data
    const [pCount] = await conn.query('SELECT COUNT(*) as cnt FROM perfiles');
    if (pCount[0].cnt === 0) {
      await conn.query("INSERT INTO perfiles (nombre) VALUES ('Admin'),('Mediador'),('Usuario')");
    }

    const [tCount] = await conn.query('SELECT COUNT(*) as cnt FROM tipos_conflicto');
    if (tCount[0].cnt === 0) {
      await conn.query("INSERT INTO tipos_conflicto (nombre) VALUES ('Civil'),('Laboral'),('Familiar'),('Comercial')");
    }

    const [eCount] = await conn.query('SELECT COUNT(*) as cnt FROM estados_conflicto');
    if (eCount[0].cnt === 0) {
      await conn.query("INSERT INTO estados_conflicto (nombre) VALUES ('Abierto'),('En Proceso'),('Cerrado'),('Archivado')");
    }

    // Users: ensure at least 100 users total
    const [uCount] = await conn.query('SELECT COUNT(*) as cnt FROM usuarios');
    const desiredUsers = 100;

    // hash a default password once
    const hashed = await bcrypt.hash('password123', 10);

    const [perfiles] = await conn.query('SELECT id, nombre FROM perfiles');
    const perfilMap = {};
    perfiles.forEach((p) => (perfilMap[p.nombre] = p.id));

    // Always fix passwords for existing demo/users, then optionally create missing users.
    await conn.query(
      'UPDATE usuarios SET password = ? WHERE email LIKE ? OR email = ? OR email = ?',
      [hashed, 'user%@example.com', 'usuario1@concilia.com', 'user1@concilia.com']
    );

    // Users: ensure at least 100 users total (use INSERT IGNORE to avoid duplicate email failures)
    if (uCount[0].cnt < desiredUsers) {
      const toCreate = desiredUsers - uCount[0].cnt;
      const userRows = [];

      for (let i = 0; i < toCreate; i++) {
        const idx = uCount[0].cnt + i + 1;
        const nombre = `User${idx}`;
        const email = `user${idx}@example.com`;
        const perfil =
          idx % 10 === 0
            ? perfilMap['Admin']
            : idx % 5 === 0
              ? perfilMap['Mediador']
              : perfilMap['Usuario'];
        userRows.push([nombre, email, hashed, perfil]);
      }

      await conn.query(
        'INSERT IGNORE INTO usuarios (nombre, email, password, perfil_id) VALUES ?',
        [userRows]
      );
    }

    // Also ensure demo admin user exists with the expected email.
    // If it doesn't exist, create it.
    const [demoCount] = await conn.query('SELECT COUNT(*) as cnt FROM usuarios WHERE email = ?', [
      'usuario1@concilia.com',
    ]);
    if (demoCount[0].cnt === 0) {
      const perfilId = perfilMap['Admin'] || 1;
      await conn.query(
        'INSERT INTO usuarios (nombre, email, password, perfil_id) VALUES (?,?,?,?)',
        ['Admin', 'usuario1@concilia.com', hashed, perfilId]
      );
    } else {
      await conn.query(
        'UPDATE usuarios SET password = ?, perfil_id = ? WHERE email = ?',
        [hashed, perfilMap['Admin'] || 1, 'usuario1@concilia.com']
      );
    }

    // Refresh users list
    const [users] = await conn.query('SELECT id FROM usuarios');
    const userIds = users.map((u) => u.id);

    // Conflictos: create ~100 if not exist
    const [confCount] = await conn.query('SELECT COUNT(*) as cnt FROM conflictos');
    if (confCount[0].cnt < 100) {
      const toCreate = 100 - confCount[0].cnt;
      const [tipos] = await conn.query('SELECT id FROM tipos_conflicto');
      const tipoIds = tipos.map((t) => t.id);
      const [estados] = await conn.query('SELECT id FROM estados_conflicto');
      const estadoIds = estados.map((e) => e.id);

      const conflictRows = [];
      for (let i = 0; i < toCreate; i++) {
        const u1 = randomChoice(userIds);
        let u2 = randomChoice(userIds);
        while (u2 === u1) u2 = randomChoice(userIds);
        const tipo = randomChoice(tipoIds);
        const estado = randomChoice(estadoIds);
        const asunto = `Reclamo ${i + 1}`;
        const descripcion = lorem(20);
        const monto = (Math.random() * 5000).toFixed(2);
        conflictRows.push([u1, u2, tipo, estado, asunto, descripcion, monto]);
      }

      await conn.query(
        'INSERT INTO conflictos (usuarioDemandanteId, usuarioDemandadoId, tipoConflictoId, estadoConflictoId, asunto, descripcion, montoReclamado) VALUES ?',
        [conflictRows]
      );
    }

    // Mediaciones: create one per conflicto if missing
    const [allConf] = await conn.query('SELECT id FROM conflictos');
    const conflictoIds = allConf.map((c) => c.id);
    const [mediCount] = await conn.query('SELECT COUNT(*) as cnt FROM mediaciones');
    if (mediCount[0].cnt < conflictoIds.length) {
      const [estados] = await conn.query('SELECT id FROM estados_conflicto');
      const estadoIds = estados.map((e) => e.id);

      const mediRows = [];
      for (let i = 0; i < conflictoIds.length; i++) {
        const conflictoId = conflictoIds[i];
        const mediador = randomChoice(userIds);
        const estado = randomChoice(estadoIds);
        const fechaM = randomDate(new Date(2023, 0, 1), new Date())
          .toISOString()
          .slice(0, 19)
          .replace('T', ' ');
        const lugar = randomChoice(['Sala A', 'Sala B', 'Sala Virtual', 'Centro Mediación']);
        const obs = lorem(12);
        mediRows.push([conflictoId, mediador, estado, fechaM, lugar, obs]);
      }

      await conn.query(
        'INSERT INTO mediaciones (conflictoId, mediadorId, estadoConflictoId, fechaMediacion, lugar, observaciones) VALUES ?',
        [mediRows]
      );
    }

    // Publicaciones: create ~200
    const [pubCount] = await conn.query('SELECT COUNT(*) as cnt FROM publicaciones');
    if (pubCount[0].cnt < 200) {
      const toCreate = 200 - pubCount[0].cnt;
      const pubRows = [];
      for (let i = 0; i < toCreate; i++) {
        const userId = randomChoice(userIds);
        const contenido = lorem(30);
        pubRows.push([userId, contenido, null]);
      }
      await conn.query('INSERT INTO publicaciones (usuarioId, contenido, imagen) VALUES ?', [pubRows]);
    }

    // Notificaciones: create ~300
    const [notCount] = await conn.query('SELECT COUNT(*) as cnt FROM notificaciones');
    if (notCount[0].cnt < 300) {
      const toCreate = 300 - notCount[0].cnt;
      const notRows = [];
      for (let i = 0; i < toCreate; i++) {
        const userId = randomChoice(userIds);
        const mensaje = `Notificación ${i + 1}: ${lorem(6)}`;
        const leida = Math.random() > 0.7 ? 1 : 0;
        notRows.push([userId, mensaje, leida]);
      }
      await conn.query('INSERT INTO notificaciones (usuario_id, mensaje, leida) VALUES ?', [notRows]);
    }

    // Participantes: for each mediacion create 2-4 participantes
    const [mediaciones] = await conn.query('SELECT id FROM mediaciones');
    const mediIds = mediaciones.map((m) => m.id);
    const [partCount] = await conn.query('SELECT COUNT(*) as cnt FROM participantes');
    if (partCount[0].cnt < mediIds.length * 2) {
      const partRows = [];
      for (const mid of mediIds) {
        const num = randomInt(2, 4);
        for (let j = 0; j < num; j++) {
          const nombre = `Parte ${mid}-${j + 1}`;
          const tipo = randomChoice(['Demandante', 'Demandado', 'Testigo']);
          const email = `parte${mid}_${j + 1}@example.com`;
          const telefono = `+54${randomInt(100000000, 999999999)}`;
          partRows.push([mid, nombre, tipo, email, telefono]);
        }
      }
      await conn.query('INSERT INTO participantes (mediacion_id, nombre, tipo, email, telefono) VALUES ?', [partRows]);
    }

    // Sesiones mediacion: 1-3 por mediacion
    const [sessCount] = await conn.query('SELECT COUNT(*) as cnt FROM sesiones_mediacion');
    if (sessCount[0].cnt < mediIds.length) {
      const sessRows = [];
      for (const mid of mediIds) {
        const num = randomInt(1, 3);
        for (let k = 0; k < num; k++) {
          const fecha = randomDate(new Date(2023, 0, 1), new Date())
            .toISOString()
            .slice(0, 19)
            .replace('T', ' ');
          const descripcion = lorem(15);
          const resultado = randomChoice(['Acuerdo parcial', 'Sin acuerdo', 'Acuerdo total']);
          sessRows.push([mid, fecha, descripcion, resultado]);
        }
      }
      await conn.query('INSERT INTO sesiones_mediacion (mediacion_id, fecha, descripcion, resultado) VALUES ?', [sessRows]);
    }

    // Documentos: 0-2 por mediacion
    const [docCount] = await conn.query('SELECT COUNT(*) as cnt FROM documentos');
    if (docCount[0].cnt < mediIds.length) {
      const docRows = [];
      for (const mid of mediIds) {
        const num = randomInt(0, 2);
        for (let d = 0; d < num; d++) {
          const nombre = `doc_${mid}_${d + 1}.pdf`;
          const url = `https://example.com/docs/${nombre}`;
          docRows.push([mid, nombre, url]);
        }
      }
      if (docRows.length) await conn.query('INSERT INTO documentos (mediacion_id, nombre, url) VALUES ?', [docRows]);
    }

    // Historial estados: 0-3 por mediacion
    const [histCount] = await conn.query('SELECT COUNT(*) as cnt FROM historial_estados');
    if (histCount[0].cnt < mediIds.length) {
      const histRows = [];
      const [estados] = await conn.query('SELECT id FROM estados_conflicto');
      const estadoIds = estados.map((e) => e.id);
      for (const mid of mediIds) {
        const num = randomInt(0, 3);
        for (let h = 0; h < num; h++) {
          const estado = randomChoice(estadoIds);
          const fecha = randomDate(new Date(2023, 0, 1), new Date())
            .toISOString()
            .slice(0, 19)
            .replace('T', ' ');
          const obs = lorem(10);
          histRows.push([mid, estado, fecha, obs]);
        }
      }
      if (histRows.length) {
        await conn.query(
          'INSERT INTO historial_estados (mediacion_id, estado_conflicto_id, fecha, observaciones) VALUES ?',
          [histRows]
        );
      }
    }

    await conn.commit();
    console.log('Seed masivo completado.');
  } catch (err) {
    await conn.rollback();
    console.error('Error en seed:', err);
    process.exit(1);
  } finally {
    conn.release();
    process.exit(0);
  }
}

seed();

