const USERS_KEY = 'demo_app_users';
const SESSION_KEY = 'demo_app_session';
const ATTEMPTS_KEY = 'demo_app_login_attempts';
const MAX_ATTEMPTS = 3;

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function registerUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!isValidEmail(normalizedEmail)) {
    return { ok: false, message: 'Ingresa un correo válido.' };
  }

  if (password.length < 8) {
    return { ok: false, message: 'La contraseña debe tener al menos 8 caracteres.' };
  }

  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

  if (users.some((user) => user.email === normalizedEmail)) {
    return { ok: false, message: 'Este correo ya está registrado.' };
  }

  users.push({ email: normalizedEmail, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { ok: true, message: 'Registro completado. Ya puedes iniciar sesión.' };
}

export function loginUser({ email, password }) {
  const attempts = Number(localStorage.getItem(ATTEMPTS_KEY) || 0);

  if (attempts >= MAX_ATTEMPTS) {
    return {
      ok: false,
      locked: true,
      message: 'Has alcanzado el máximo de 3 intentos. Restablece los datos de demostración para volver a intentar.'
    };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find((item) => item.email === normalizedEmail && item.password === password);

  if (!user) {
    const nextAttempts = attempts + 1;
    localStorage.setItem(ATTEMPTS_KEY, String(nextAttempts));
    const remaining = MAX_ATTEMPTS - nextAttempts;

    return {
      ok: false,
      locked: nextAttempts >= MAX_ATTEMPTS,
      message: nextAttempts >= MAX_ATTEMPTS
        ? 'Has alcanzado el máximo de 3 intentos. Restablece los datos de demostración para volver a intentar.'
        : `Correo o contraseña incorrectos. Intentos restantes: ${remaining}.`
    };
  }

  localStorage.removeItem(ATTEMPTS_KEY);
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email }));
  return { ok: true };
}

export function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function resetDemoAttempts() {
  localStorage.removeItem(ATTEMPTS_KEY);
}
