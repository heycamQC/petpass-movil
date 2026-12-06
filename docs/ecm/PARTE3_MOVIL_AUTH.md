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


---

## Complemento: ajustes de autenticación, UX y sincronización móvil

### 1. Información general

- Fecha: 06/12/2026.
- Responsable de las correcciones complementarias: Heidy.
- Implementación original de autenticación móvil: Daniel.
- Rama de trabajo: `feat/ecm-mobile-auth`.
- Commit base: `a5dc284`.
- Rama de integración prevista: `integration/ecm`.
- Entorno de pruebas: Expo Go, Android, API local y SQLite de pruebas.

### 2. Objetivo

Complementar la implementación original de autenticación móvil mediante mejoras de usabilidad, validación de formularios, organización visual, retroalimentación al usuario y sincronización de los datos personales.

Se conserva la arquitectura existente, la autenticación mediante token, el almacenamiento seguro de sesión y la integración con la API.

### 3. Mejoras implementadas

#### Inicio de sesión

- Incorporación de etiquetas claras en los campos.
- Control para mostrar y ocultar la contraseña.
- Validaciones visibles de correo y contraseña.
- Presentación de errores devueltos por la API.
- Mejora del desplazamiento del formulario al utilizar el teclado.
- Unificación de la altura de los campos.

#### Registro de tutor

- Selector de código telefónico internacional.
- Bolivia (+591) como selección predeterminada.
- Compatibilidad con otros códigos internacionales.
- Normalización del número telefónico.
- Prevención de prefijos telefónicos duplicados.
- Validación de correo, teléfono y contraseña.
- Controles independientes de visibilidad de contraseña.
- Mensajes de error comprensibles.

#### Mi Cuenta

- Organización de datos personales, privacidad y seguridad.
- Correo electrónico presentado como campo de solo lectura.
- Selector de zonas de residencia.
- Posibilidad de introducir una zona personalizada.
- Selector telefónico para el contacto principal.
- Selector telefónico para el contacto de emergencia.
- Contacto de emergencia opcional.
- Confirmación visible después de guardar los datos.
- Identificación de modificaciones sin guardar.
- Opción para descartar cambios y actualizar los datos.
- Conservación de las preferencias de privacidad.

#### Seguridad

- Controles de visibilidad en los campos de cambio de contraseña.
- Validaciones de longitud y coincidencia.
- Conservación del mecanismo existente de revocación de sesiones.
- Conservación del almacenamiento seguro de sesión.
- Mensaje explícito sobre la recuperación de contraseña no disponible.

#### Sincronización y conectividad

- Consulta del perfil actualizado al entrar a Mi Cuenta.
- Actualización manual mediante el botón correspondiente.
- Actualización del nombre mostrado en Home.
- Conservación de sesión ante errores temporales de conexión.
- Protección del borrador frente a actualizaciones del perfil.
- Recuperación de datos después de restablecer la conexión.

### 4. Archivos afectados

| Archivo | Tipo | Propósito |
|---|---|---|
| `.env.example` | Modificado | Documentación de variables de entorno |
| `src/auth/AuthProvider.js` | Modificado | Actualización y sincronización del perfil |
| `src/components/AuthFields.js` | Nuevo | Componentes reutilizables de autenticación |
| `src/utils/authForms.js` | Nuevo | Validaciones y normalización de formularios |
| `src/screens/LoginScreen.js` | Modificado | Inicio de sesión y comportamiento del teclado |
| `src/screens/RegisterTutorScreen.js` | Modificado | Registro y validaciones |
| `src/screens/AccountScreen.js` | Modificado | Perfil, privacidad y seguridad |
| `src/screens/ForgotPasswordScreen.js` | Modificado | Validación y mensajes informativos |

Resumen:

- 6 archivos existentes modificados.
- 2 archivos nuevos de código.
- 0 archivos eliminados.
- Sin cambios en las dependencias.
- Sin cambios en package.json ni package-lock.json.
- Sin cambios en app.json ni eas.json.

### 5. Observaciones detectadas y resueltas

| Código | Observación | Corrección | Estado |
|---|---|---|---|
| OBS-M01 | El perfil móvil requería Reload para reflejar cambios realizados desde la web | Actualización del perfil al entrar a Mi Cuenta y actualización manual | RESUELTA |
| OBS-M02 | La confirmación de guardado no era suficientemente visible | Mensaje de confirmación próximo al botón de guardado | RESUELTA |
| OBS-UX01 | Altura inconsistente del campo de contraseña | Altura uniforme y alineación de los controles | RESUELTA |
| OBS-UX02 | Desplazamiento incorrecto del Login al abrir el teclado | Ajuste del contenedor y del desplazamiento vertical | RESUELTA |

### 6. Resultados de las verificaciones manuales

| Bloque | Alcance | Verificaciones | Satisfactorias | Estado |
|---|---|---:|---:|---|
| UX-A | Login y validaciones | 9 | 9 | PASA |
| UX-B | Registro y selector de país | 13 | 13 | PASA |
| UX-C | Mi Cuenta y organización visual | 13 | 13 | PASA |
| UX-D | Zonas, teléfono y contacto de emergencia | 12 | 12 | PASA |
| UX-E | Guardado, confirmaciones y privacidad | 9 | 9 | PASA |
| UX-F | Sincronización Web hacia Móvil | 8 | 8 | PASA |
| UX-G | Cambio de contraseña y sesiones | 12 | 12 | PASA |
| UX-H | Regresión general y conexión | 15 | 15 | PASA |
| TOTAL | | 91 | 91 | PASA |

Las verificaciones corresponden a pruebas manuales reportadas por la responsable en Expo Go, utilizando el backend local.

Durante las pruebas del Login se detectaron dos observaciones visuales, se aplicaron las correcciones correspondientes y se confirmó posteriormente su funcionamiento satisfactorio.

Los resultados no representan 91 pruebas automatizadas independientes.

### 7. Validación técnica definitiva

Comandos ejecutados:

```sh
npx expo install --check
npx expo config --type public
npx expo export --platform android --output-dir dist
git diff --check
```

Resultados:

| Verificación | Resultado |
|---|---|
| Compatibilidad de dependencias | Dependencies are up to date |
| Configuración pública de Expo | Correcta en la validación inicial |
| SDK de Expo | 58.0.0 |
| SecureStore | Conservado |
| Paquete Android | com.petpasslapaz.movil |
| Exportación Android final | Exitosa |
| Módulos compilados | 1291 |
| Recursos incluidos | 30 |
| Tiempo de compilación final | 17523 ms |
| Tamaño del bundle Android | 3.1 MB |
| Directorio de exportación | dist |
| GET /api/auth/me sin token | HTTP 401 esperado |
| Git diff check | Sin errores de espacios reportados |

Las advertencias LF/CRLF corresponden a la conversión de finales de línea en Windows y no impidieron la compilación.

### 8. Control de versiones

Antes de aplicar las correcciones se generó un respaldo local:

`ECM_MOVIL_PRE_AUTH_UX.zip`

Estado de las ramas antes del commit complementario:

| Rama | Commit |
|---|---|
| main | 3160b39 |
| integration/ecm | 3160b39 |
| feat/ecm-mobile-auth | a5dc284 |

Las correcciones complementarias se realizan sobre la rama original de autenticación móvil, conservando los commits y la autoría de Daniel.

No se realizaron modificaciones directas en main.

### 9. Limitaciones y actividades pendientes

- La recuperación de contraseña mediante correo todavía no dispone de un proveedor de envío configurado.
- Mascotas, historial médico y alertas permanecen temporalmente restringidos hasta la implementación de los recursos asociados al tutor en la Parte 4.
- La sincronización Móvil hacia Web sin recargar la página requiere las correcciones correspondientes en el cliente web.
- La integración formal I-01 sigue pendiente.
- Las pruebas sobre la APK definitiva y los servicios publicados corresponden a la etapa final de ECM.
- No se generó una nueva APK mediante EAS en esta intervención.

### 10. Conclusión

Las correcciones complementarias mejoran la experiencia de usuario sin modificar las dependencias ni la arquitectura de autenticación.

Las 91 verificaciones manuales reportadas fueron satisfactorias después de resolver las observaciones detectadas.

La exportación Android definitiva finalizó correctamente.

El código queda preparado para su revisión e integración en `integration/ecm`, antes de continuar con la integración I-01.
