const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.db');

db.serialize(() => {
  // Crear tabla de usuarios
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Crear tabla de resultados
  db.run(`CREATE TABLE IF NOT EXISTS resultados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    total_preguntas INTEGER NOT NULL,
    aciertos INTEGER NOT NULL,
    porcentaje REAL NOT NULL,
    fecha DATETIME NOT NULL,
    tema TEXT NOT NULL,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
  )`);

  // Crear tabla de progreso de usuario
  db.run(`CREATE TABLE IF NOT EXISTS progreso_usuario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario_id INTEGER NOT NULL,
    tema TEXT NOT NULL,
    preguntas_vistas TEXT NOT NULL,
    ultima_pregunta INTEGER DEFAULT 0,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    UNIQUE(usuario_id, tema)
  )`);

  // Crear tabla de preguntas
  db.run(`CREATE TABLE IF NOT EXISTS preguntas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pregunta TEXT NOT NULL,
    opcion_a TEXT NOT NULL,
    opcion_b TEXT NOT NULL,
    opcion_c TEXT NOT NULL,
    opcion_d TEXT NOT NULL,
    respuesta_correcta TEXT NOT NULL,
    explicacion TEXT NOT NULL,
    tema TEXT NOT NULL DEFAULT 'General'
  )`);

  console.log('✅ Base de datos inicializada sin preguntas');
  console.log('📝 Usa import-preguntas-limpio.js para añadir preguntas desde ChatGPT');
});

db.close();
