const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (password !== 'ARRANCASOQUES') {
    errorMessage.textContent = '❌ Contraseña incorrecta';
    errorMessage.classList.remove('hidden');
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = 'index.html';
    } else {
      errorMessage.textContent = '❌ Error al iniciar sesión';
      errorMessage.classList.remove('hidden');
    }
  } catch (error) {
    errorMessage.textContent = '❌ Error de conexión';
    errorMessage.classList.remove('hidden');
  }
});
