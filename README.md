# examen_js_avanzado

## Requisitos

- Node.js 20.3.0 o superior.
- npm.

## Instalación y ejecución

```bash
npm install
npm run dev
```

## Páginas

- `/`: página de inicio.
- `/registro`: registro con validación de correo y contraseña de mínimo 8 caracteres.
- `/login`: inicio de sesión con máximo 3 intentos fallidos.
- `/dashboard`: panel interno protegido.
- `/productos`: catálogo con búsqueda por nombre y datos de DummyJSON.

## Organización

- `src/pages`: páginas y rutas.
- `src/layouts`: estructura HTML compartida.
- `src/components`: componentes reutilizables.
- `src/lib`: lógica de autenticación y acceso a la API.
- `src/styles`: estilos globales y responsivos.

## Consideraciones

La autenticación de este proyecto es únicamente demostrativa: las cuentas y la sesión se guardan en `localStorage`, y la contraseña queda almacenada en el navegador. No debe utilizarse en producción. Una aplicación real necesita backend, contraseñas con hash (por ejemplo Argon2id o bcrypt), sesiones seguras mediante cookies `HttpOnly`, y control de intentos en el servidor.

El límite de intentos se guarda en el navegador para esta demostración y se puede restablecer desde la pantalla de login. No constituye una protección de seguridad real.
