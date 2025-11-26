const API_URL = 'http://localhost:3000/api';

let preguntas = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let currentUser = null;

// Verificar si hay usuario logueado
window.addEventListener('DOMContentLoaded', () => {
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    window.location.href = 'login.html';
    return;
  }
  currentUser = JSON.parse(userStr);
  
  // Mostrar info del usuario
  const header = document.querySelector('header');
  const userInfo = document.createElement('div');
  userInfo.className = 'user-info';
  userInfo.innerHTML = `
    <span class="user-name">👤 ${currentUser.username}</span>
    <button class="logout-btn" onclick="logout()">Cerrar Sesión</button>
  `;
  header.insertBefore(userInfo, header.firstChild);
});

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// Elementos del DOM
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const explanationDiv = document.getElementById('explanation');
const nextBtn = document.getElementById('next-btn');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const quizContainer = document.getElementById('quiz-container');
const resultsDiv = document.getElementById('results');
const restartBtn = document.getElementById('restart-btn');


// Cargar temas disponibles
async function loadTemas() {
  try {
    const response = await fetch(`${API_URL}/temas`);
    const temas = await response.json();
    const temaSelect = document.getElementById('tema-select');
    
    temas.forEach(tema => {
      const option = document.createElement('option');
      option.value = tema;
      option.textContent = tema;
      temaSelect.appendChild(option);
    });
  } catch (error) {
    console.error('Error al cargar temas:', error);
  }
}

// Variable global para guardar el progreso total
let progresoGlobal = null;

// Actualizar indicador de progreso visual
function updateProgressDisplay() {
  if (!progresoGlobal) return;
  
  const progresoInfo = document.querySelector('.progreso-info');
  if (progresoInfo) {
    progresoInfo.innerHTML = `
      📊 Progreso Global: ${progresoGlobal.vistas} de ${progresoGlobal.total} preguntas vistas (${progresoGlobal.porcentaje}%)
    `;
  }
}

// Actualizar indicador de progreso visual
function updateProgressDisplay() {
  if (!progresoGlobal) return;
  
  const progresoInfo = document.querySelector('.progreso-info');
  if (progresoInfo) {
    progresoInfo.innerHTML = `
      📊 Progreso Global: ${progresoGlobal.vistas} de ${progresoGlobal.total} preguntas vistas (${progresoGlobal.porcentaje}%)
    `;
  }
}

// Cargar preguntas por tema
async function loadQuestions(tema = 'Todos') {
  try {
    const url = `${API_URL}/preguntas?tema=${tema}&usuario_id=${currentUser.id}`;
    const response = await fetch(url);
    const data = await response.json();
    
    preguntas = data.preguntas;
    progresoGlobal = data.progreso;
    
    if (preguntas.length === 0) {
      questionText.textContent = '🎉 ¡Has completado todas las preguntas de este tema! El progreso se reiniciará.';
      
      // Reiniciar progreso
      await fetch(`${API_URL}/progreso/reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          usuario_id: currentUser.id,
          tema: tema
        })
      });
      
      setTimeout(() => loadQuestions(tema), 3000);
      return;
    }
    
    // Mostrar progreso inicial
    if (data.progreso) {
      const progresoInfo = document.createElement('div');
      progresoInfo.className = 'progreso-info';
      progresoInfo.innerHTML = `
        📊 Progreso Global: ${data.progreso.vistas} de ${data.progreso.total} preguntas vistas (${data.progreso.porcentaje}%)
      `;
      const header = document.querySelector('header');
      const oldProgreso = document.querySelector('.progreso-info');
      if (oldProgreso) oldProgreso.remove();
      header.appendChild(progresoInfo);
    }
    
    totalQuestionsSpan.textContent = preguntas.length;
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    document.getElementById('question-card').classList.remove('hidden');
    document.getElementById('results').classList.add('hidden');
    showQuestion();
  } catch (error) {
    questionText.textContent = 'Error al cargar las preguntas. Asegúrate de que el servidor esté corriendo.';
    console.error('Error:', error);
  }
}

// Mostrar pregunta actual
function showQuestion() {
  if (currentQuestionIndex >= preguntas.length) {
    showResults();
    return;
  }

  answered = false;
  const pregunta = preguntas[currentQuestionIndex];
  
  questionText.textContent = pregunta.pregunta;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  
  optionsContainer.innerHTML = '';
  explanationDiv.classList.add('hidden');
  nextBtn.classList.add('hidden');

  const opciones = [
    { letra: 'A', texto: pregunta.opcion_a },
    { letra: 'B', texto: pregunta.opcion_b },
    { letra: 'C', texto: pregunta.opcion_c },
    { letra: 'D', texto: pregunta.opcion_d }
  ];

  opciones.forEach(opcion => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option';
    optionDiv.textContent = `${opcion.letra}. ${opcion.texto}`;
    optionDiv.dataset.option = opcion.letra;
    optionDiv.addEventListener('click', () => selectOption(opcion.letra, pregunta.respuesta_correcta, pregunta.explicacion));
    optionsContainer.appendChild(optionDiv);
  });
}

// Guardar progreso parcial
async function savePartialProgress() {
  const tema = document.getElementById('tema-select').value;
  const preguntaActual = preguntas[currentQuestionIndex];
  
  try {
    const response = await fetch(`${API_URL}/progreso`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        usuario_id: currentUser.id,
        tema: tema,
        pregunta_id: preguntaActual.id
      })
    });
    
    const data = await response.json();
    console.log('Respuesta del servidor:', data);
    
    // Incrementar el contador de preguntas vistas
    if (progresoGlobal) {
      if (data.preguntas_vistas) {
        progresoGlobal.vistas = data.preguntas_vistas;
      } else {
        progresoGlobal.vistas++;
      }
      progresoGlobal.porcentaje = Math.round((progresoGlobal.vistas / progresoGlobal.total) * 100);
      console.log('Progreso actualizado:', progresoGlobal);
    }
    
    // Actualizar progreso visual
    updateProgressDisplay();
    
    return data;
  } catch (error) {
    console.error('Error al guardar progreso:', error);
  }
}

// Seleccionar opción
async function selectOption(selected, correct, explicacion) {
  if (answered) return;
  
  answered = true;
  const options = document.querySelectorAll('.option');
  
  options.forEach(option => {
    option.classList.add('disabled');
    const letra = option.dataset.option;
    
    if (letra === correct) {
      option.classList.add('correct');
    }
    
    if (letra === selected && selected !== correct) {
      option.classList.add('incorrect');
    }
  });

  if (selected === correct) {
    score++;
    scoreSpan.textContent = score;
  }

  // Guardar progreso después de cada pregunta
  await savePartialProgress();

  // Mostrar explicación
  explanationDiv.innerHTML = `
    <h3>📚 Explicación:</h3>
    <p>${explicacion}</p>
  `;
  explanationDiv.classList.remove('hidden');
  nextBtn.classList.remove('hidden');
}

// Siguiente pregunta
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  showQuestion();
});

// Mostrar resultados
async function showResults() {
  document.getElementById('question-card').classList.add('hidden');
  resultsDiv.classList.remove('hidden');
  
  const finalScore = document.getElementById('final-score');
  const finalTotal = document.getElementById('final-total');
  const percentage = document.getElementById('percentage');
  
  finalScore.textContent = score;
  finalTotal.textContent = preguntas.length;
  const percent = Math.round((score / preguntas.length) * 100);
  percentage.textContent = percent;

  // Obtener IDs de las preguntas vistas
  const preguntasIds = preguntas.map(p => p.id);
  const tema = document.getElementById('tema-select').value;

  // Guardar resultado y progreso en la base de datos
  try {
    await fetch(`${API_URL}/resultados`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        usuario_id: currentUser.id,
        total_preguntas: preguntas.length,
        aciertos: score,
        porcentaje: percent,
        tema: tema,
        preguntas_ids: preguntasIds
      })
    });
  } catch (error) {
    console.error('Error al guardar resultado:', error);
  }
}

// Reiniciar test
restartBtn.addEventListener('click', () => {
  const tema = document.getElementById('tema-select').value;
  loadQuestions(tema);
});

// Iniciar test con tema seleccionado
document.getElementById('start-test-btn').addEventListener('click', () => {
  const tema = document.getElementById('tema-select').value;
  loadQuestions(tema);
});

// Iniciar la aplicación
loadTemas();
