document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const errorMsg = document.getElementById('error-msg');

  const showError = (message) => {
    if (errorMsg) {
      errorMsg.textContent = message;
      errorMsg.style.display = 'block';
    }
  };

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      try {
        const data = await fetchAPI('/users/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });

        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = 'index.html';
      } catch (error) {
        showError(error.message);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      if (password !== confirmPassword) {
        return showError('Passwords do not match');
      }

      try {
        const data = await fetchAPI('/users/register', {
          method: 'POST',
          body: JSON.stringify({ name, email, password }),
        });

        localStorage.setItem('token', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data));
        window.location.href = 'index.html';
      } catch (error) {
        showError(error.message);
      }
    });
  }
});
