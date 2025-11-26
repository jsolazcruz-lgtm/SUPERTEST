const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const db = new sqlite3.Database('./database.db');

// Login de usuario
app.post('/api/login', (req, res) => {
  const { username, email } = req.body;
  
  db.get('SELECT * FROM usuarios WHERE username = ? AND email = ?', [username, email], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    if (row) {
      res.json({ user: row });
    } else {
      db.run('INSERT INTO usuarios (username, email) VALUES (?, ?)', [username, email], function(err) {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({ user: { id: this.lastID, username, email } });
      });
    }
  });
});

// Obtener temas disponibles
app.get('/api/temas', (req, res) => {
  db.all('SELECT DISTINCT tema FROM preguntas', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows.map(r => r.tema));
  });
});

// Obtener 25 preguntas siguientes para el usuario
app.get('/api/preguntas', (req, res) => {
  const tema = req.query.tema || 'Todos';
  const usuario_id = req.query.usuario_id;

  if (!usuario_id) {
    res.status(400).json({ error: 'Se requiere usuario_id' });
    return;
  }

  // Obtener progreso del usuario
  db.get(
    'SELECT preguntas_vistas, ultima_pregunta FROM progreso_usuario WHERE usuario_id = ? AND tema = ?',
    [usuario_id, tema],
    (err, progreso) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      let preguntasVistas = [];
      let ultimaPregunta = 0;

      if (progreso) {
        preguntasVistas = JSON.parse(progreso.preguntas_vistas);
        ultimaPregunta = progreso.ultima_pregunta;
      }

      // Obtener todas las preguntas del tema
      let query = 'SELECT * FROM preguntas';
      let params = [];

      if (tema !== 'Todos') {
        query += ' WHERE tema = ?';
        params.push(tema);
      }

      query += ' ORDER BY id';

      db.all(query, params, (err, todasPreguntas) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }

        // Si ya vio todas las preguntas, reiniciar
        if (preguntasVistas.length >= todasPreguntas.length) {
          preguntasVistas = [];
          ultimaPregunta = 0;
        }

        // Filtrar preguntas no vistas
        const preguntasNoVistas = todasPreguntas.filter(p => !preguntasVistas.includes(p.id));

        // Tomar las siguientes 25 preguntas
        const preguntasSeleccionadas = preguntasNoVistas.slice(0, 25);

        res.json({
          preguntas: preguntasSeleccionadas,
          progreso: {
            vistas: preguntasVistas.length,
            total: todasPreguntas.length,
            porcentaje: Math.round((preguntasVistas.length / todasPreguntas.length) * 100)
          }
        });
      });
    }
  );
});

// Obtener una pregunta específica
app.get('/api/preguntas/:id', (req, res) => {
  db.get('SELECT * FROM preguntas WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(row);
  });
});

// Agregar nueva pregunta
app.post('/api/preguntas', (req, res) => {
  const { pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, explicacion, tema } = req.body;
  
  db.run(
    `INSERT INTO preguntas (pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, explicacion, tema) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [pregunta, opcion_a, opcion_b, opcion_c, opcion_d, respuesta_correcta, explicacion, tema || 'General'],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, message: 'Pregunta agregada correctamente' });
    }
  );
});

// Guardar resultado del test y actualizar progreso
app.post('/api/resultados', (req, res) => {
  const { usuario_id, total_preguntas, aciertos, porcentaje, tema, preguntas_ids } = req.body;
  
  // Guardar resultado
  db.run(
    `INSERT INTO resultados (usuario_id, total_preguntas, aciertos, porcentaje, fecha, tema) 
     VALUES (?, ?, ?, ?, datetime('now'), ?)`,
    [usuario_id, total_preguntas, aciertos, porcentaje, tema],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      // Actualizar progreso del usuario
      db.get(
        'SELECT preguntas_vistas FROM progreso_usuario WHERE usuario_id = ? AND tema = ?',
        [usuario_id, tema],
        (err, progreso) => {
          let preguntasVistas = [];
          
          if (progreso) {
            preguntasVistas = JSON.parse(progreso.preguntas_vistas);
          }

          // Agregar las nuevas preguntas vistas
          preguntasVistas = [...new Set([...preguntasVistas, ...preguntas_ids])];

          // Insertar o actualizar progreso
          db.run(
            `INSERT OR REPLACE INTO progreso_usuario (usuario_id, tema, preguntas_vistas, ultima_pregunta)
             VALUES (?, ?, ?, ?)`,
            [usuario_id, tema, JSON.stringify(preguntasVistas), preguntasVistas.length],
            (err) => {
              if (err) {
                res.status(500).json({ error: err.message });
                return;
              }
              res.json({ id: this.lastID, message: 'Resultado guardado y progreso actualizado' });
            }
          );
        }
      );
    }
  );
});

// Obtener historial de resultados de un usuario
app.get('/api/resultados/:usuario_id', (req, res) => {
  db.all(
    'SELECT * FROM resultados WHERE usuario_id = ? ORDER BY fecha DESC',
    [req.params.usuario_id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// Obtener progreso de un usuario por tema
app.get('/api/progreso/:usuario_id/:tema', (req, res) => {
  db.get(
    'SELECT * FROM progreso_usuario WHERE usuario_id = ? AND tema = ?',
    [req.params.usuario_id, req.params.tema],
    (err, row) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(row || { preguntas_vistas: '[]', ultima_pregunta: 0 });
    }
  );
});

// Guardar progreso parcial (sin completar el test)
app.post('/api/progreso', (req, res) => {
  const { usuario_id, tema, pregunta_id } = req.body;

  db.get(
    'SELECT preguntas_vistas FROM progreso_usuario WHERE usuario_id = ? AND tema = ?',
    [usuario_id, tema],
    (err, progreso) => {
      let preguntasVistas = [];
      
      if (progreso) {
        preguntasVistas = JSON.parse(progreso.preguntas_vistas);
      }

      // Agregar la pregunta vista (sin duplicados)
      if (!preguntasVistas.includes(pregunta_id)) {
        preguntasVistas.push(pregunta_id);
      }

      // Insertar o actualizar progreso
      db.run(
        `INSERT OR REPLACE INTO progreso_usuario (usuario_id, tema, preguntas_vistas, ultima_pregunta)
         VALUES (?, ?, ?, ?)`,
        [usuario_id, tema, JSON.stringify(preguntasVistas), preguntasVistas.length],
        function(err) {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Progreso guardado', preguntas_vistas: preguntasVistas.length });
        }
      );
    }
  );
});

// Reiniciar progreso de un usuario en un tema
app.post('/api/progreso/reset', (req, res) => {
  const { usuario_id, tema } = req.body;

  db.run(
    'DELETE FROM progreso_usuario WHERE usuario_id = ? AND tema = ?',
    [usuario_id, tema],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Progreso reiniciado' });
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
