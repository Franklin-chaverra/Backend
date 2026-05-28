require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Routes (mount points)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/perfiles', require('./routes/perfiles'));
app.use('/api/conflictos', require('./routes/conflictos'));
app.use('/api/mediaciones', require('./routes/mediaciones'));
app.use('/api/notificaciones', require('./routes/notificaciones'));
app.use('/api/publicaciones', require('./routes/publicaciones'));
app.use('/api/tipos_conflicto', require('./routes/tipos_conflicto'));
app.use('/api/estados_conflicto', require('./routes/estados_conflicto'));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// Serve React build if available (so http://localhost:3000/ works)
const path = require('path');
const fs = require('fs');
const clientBuildPath = path.join(__dirname, '..', 'dist');
const clientIndexPath = path.join(clientBuildPath, 'index.html');

if (fs.existsSync(clientIndexPath)) {
  app.use(express.static(clientBuildPath));

  app.get('*', (req, res) => {
    res.sendFile(clientIndexPath);
  });
}

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  if (fs.existsSync(clientIndexPath)) {
    console.log(`Serving frontend from ${clientBuildPath}`);
  }
});
