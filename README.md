# SuperTest - App de Preguntas Interactiva

Aplicación web interactiva para crear y responder tests de preguntas múltiples con base de datos SQLite.

## 🚀 Instalación

1. Instalar dependencias:
```
npm install
```

2. Inicializar la base de datos con preguntas de ejemplo:
```
npm run init-db
```

3. Iniciar el servidor:
```
npm start
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## ✨ Características

- ✅ Preguntas de opción múltiple (A, B, C, D)
- ✅ Explicaciones detalladas después de cada respuesta
- ✅ Sistema de puntuación en tiempo real
- ✅ Interfaz interactiva y moderna
- ✅ Agregar nuevas preguntas desde la interfaz
- ✅ Base de datos SQLite persistente
- ✅ Preguntas aleatorias en cada test

## 📁 Estructura

- `server.js` - Servidor Express con API REST
- `init-db.js` - Script para inicializar la base de datos
- `public/index.html` - Interfaz de usuario
- `public/style.css` - Estilos
- `public/app.js` - Lógica del frontend
- `database.db` - Base de datos SQLite (se crea automáticamente)

## 🎯 Uso

1. Responde las preguntas seleccionando una opción
2. Lee la explicación después de cada respuesta
3. Ve tu puntuación final al terminar
4. Agrega nuevas preguntas con el botón "➕ Agregar Pregunta"
