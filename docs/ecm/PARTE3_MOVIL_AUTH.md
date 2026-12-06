# ECM — Parte 3 — Daniel

- **Rama:** `feat/ecm-mobile-auth`
- **SHA base (integration/ecm móvil):** `3160b39`
- **Fecha y entorno:** 2026-12-06 · Windows 11 · Node.js · Expo SDK ~58.1.0 · React Native 0.88.1 · Expo Go Android (red Wi-Fi local)
- **SHA API probado:** `335f8e8`
- **Archivos creados/modificados:** `src/utils/apiClient.js`, `src/auth/AuthContext.js`, `src/auth/AuthProvider.js`, `App.js`, `src/navigation/AppNavigator.js`, `src/hooks/useApi.js`, `src/utils/petApi.js`, `src/utils/medicalApi.js`, `src/utils/alertApi.js`, `src/screens/LoginScreen.js`, `src/screens/RegisterTutorScreen.js`, `src/screens/ForgotPasswordScreen.js`, `src/screens/AccountScreen.js`, `src/screens/HomeScreen.js`, `src/components/PetPassSideMenu.js`, `src/config.js`, `app.json`, `package.json`, `package-lock.json`

## Verificación técnica
- `npx expo install --check`: `Dependencies are up to date`
- `npx expo export --platform android --output-dir dist`: `Android Bundled 13605ms index.js (1289 modules)` · `Exported: dist` sin errores

## Matriz de pruebas funcionales (M-01 a M-15)
| ID | Acción | Esperado | Obtenido | Estado | Evidencia |
|---|---|---|---|---|---|
| M-01 | Abrir app sin sesión | Onboarding/Login; sin rutas privadas | Muestra Onboarding/Login y bloquea rutas privadas | PASS | Expo Go Android |
| M-02 | Registrar cuenta ficticia A (`@example.test`) | `201`; entra a Home con nombre real | Registro `201`, redirección automática a Home con nombre del tutor | PASS | Expo Go + API local |
| M-03 | Correo duplicado / claves distintas | `409` o error de validación sin éxito falso | Bloquea envío y muestra mensaje de error claro | PASS | Validación UI + API |
| M-04 | Login con contraseña incorrecta | `401` visible, permanece en Login | Muestra mensaje de error y permanece en Login | PASS | Expo Go + API local |
| M-05 | Cerrar app por completo y volver a abrir | `SecureStore` + `GET /api/auth/me` restauran sesión | Restaura token y entra directo a Home | PASS | Reinicio Expo Go |
| M-06 | Editar perfil en Mi Cuenta | `PUT /api/auth/me` `200` y datos reflejados | Guarda nombre, teléfono, zona y consentimientos correctamente | PASS | Expo Go + API local |
| M-07 | Cerrar sesión e ingresar con otra cuenta | Cuentas aisladas sin reutilizar datos | Carga datos exclusivos de la sesión activa | PASS | Expo Go + API local |
| M-08 | Detener API, abrir app y reconectar API | Pantalla offline con reintento; conserva token válido | Muestra aviso de conexión y recupera sesión al reintentar | PASS | Prueba red local |
| M-09 | Cambio de contraseña en Mi Cuenta | `204` revoca sesiones y vuelve a Login; clave nueva funciona | Revoca sesión, invalida clave anterior y permite entrar con nueva | PASS | Expo Go + API local |
| M-10 | Menú lateral → Cerrar sesión | `POST /api/auth/logout` `204`; vuelve a invitado | Cierra sesión, borra token y bloquea regreso a Home | PASS | Expo Go + API local |
| M-11 | Cambiar contraseña desde Web en misma API y reabrir móvil | `401`; limpia token y pasa a invitado | Pendiente de prueba conjunta I-01 con frontend Web | PENDIENTE | Coordinado para I-01 |
| M-12 | Recuperación de contraseña | Aviso claro sin simular envío de correo | Muestra aviso informativo de correo no habilitado | PASS | Pantalla Recuperar |
| M-13 | Home, recursos legacy y Mapa | Nombre real; `503` intencional en recursos; lugares activos | Muestra nombre en Home, manejo de `503` y mapa operativo | PASS | Expo Go + API local |
| M-14 | Doble pulsación en login/registro/guardar | Evita solicitudes duplicadas | Bloqueo mediante `useRef` y estado `busy` activo | PASS | Prueba UI |
| M-15 | Escáner QR de invitado | Navegación pública accesible | Abre escáner sin requerir sesión iniciada | PASS | Pantalla Login |

## Limitaciones y bloqueos
- **Limitaciones:** Endpoints legacy (`/api/mascotas`, `/api/historial`, `/api/alertas`) devuelven `503` de forma intencional hasta que Parte 4 habilite la propiedad por usuario; envío de correo para recuperación de contraseña no habilitado en este bloque.
- **Bloqueos encontrados y solución:** Ninguno. Se configuró `EXPO_PUBLIC_API_URL` apuntando a la IPv4 local en `.env.local` (ignorado por Git) y se integró `expo-secure-store`.
