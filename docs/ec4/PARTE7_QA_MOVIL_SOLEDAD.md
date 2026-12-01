# PETPASS LA PAZ
## EC4 — Parte 7: Informe de QA y regresión móvil

**Responsable:** Soledad Vásquez  
**Materia:** Taller de Proyectos Interactivos — IMU-324  
**Fecha:** 1 de diciembre de 2026  
**Repositorio:** `heycamQC/petpass-movil`  
**Rama:** `test/ec4-p7-mobile-regression`  
**Commit base:** `cab4418`  
**Entorno inicial:** Android con Expo Go  
**API:** `https://petpass-la-paz-api.onrender.com`  
**Web:** `https://petpass-la-paz-web.onrender.com`  
**APK definitivo:** PENDIENTE DE VALIDACIÓN

---

## 1. Objetivo

Ejecutar pruebas de regresión sobre PetPass Móvil para verificar la navegación, la integración con los servicios públicos de Render, el carnet digital, la lectura de códigos QR, los permisos nativos, el GPS, la cámara, la galería y las principales funciones de la aplicación.

Identificar errores reproducibles antes de la compilación Android definitiva, aplicar únicamente correcciones necesarias y preparar evidencia verificable para el equipo.

## 2. Alcance

La revisión preliminar se realiza en Expo Go, utilizando el código integrado de EC4 Partes 5 y 6.

No comprende cambios en el backend, las bases de datos, la configuración EAS ni el sistema de autenticación.

La validación del APK independiente será una segunda ronda, después de que Heidy entregue la compilación definitiva.

## 3. Entorno y comprobaciones iniciales

- Rama creada desde `origin/main`, commit `cab4418`.
- API pública comprobada mediante GET `/api/health`, con resultado `status: ok`.
- GET `/api/mascotas` respondió correctamente.
- `.env.local` configurado con las URL públicas de API y web.
- `.env.local` excluido del control de versiones.
- Dependencias instaladas mediante `npm ci`.
- `npx expo install --check`: dependencias actualizadas.
- `npx expo-doctor@latest`: 20 de 20 comprobaciones correctas.
- Pruebas funcionales realizadas en Expo Go.

### Observación del entorno

Durante la preparación se observó inicialmente un error de Expo Go: `Failed to download remote update`.

La conexión local del teléfono a Metro no funcionaba mediante la IP utilizada en ese momento. Posteriormente fue posible ejecutar las pruebas funcionales en Expo Go.

Este incidente se considera del entorno de desarrollo y no constituye, por sí mismo, evidencia de un defecto de la aplicación o del APK.

## 4. Matriz de regresión preliminar

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| S7-01 | Onboarding, login demostrativo e Inicio | Navegación correcta | PASA |
| S7-02 | Inicio a Mis mascotas | Carga la lista remota | PASA |
| S7-03 | Selección de mascota y carnet | Datos correctos | PASA |
| S7-04 | Retorno del carnet a Mascotas | Conserva la selección | PASA |
| S7-05 | Barra inferior | Rutas correctas | PASA |
| S7-06 | Menú lateral | Navegación correcta | PASA |
| S7-07 | Carnet a Historial | Historial de mascota correcta | PASA |
| S7-08 | Retorno desde Historial | Navegación correcta | PASA |
| S7-09 | Alertas y filtros | Funcionan correctamente | PASA |
| S7-10 | Mapa y lugares | Se muestran correctamente | PASA |
| S7-11 | GPS con permiso concedido | Funciona correctamente | PASA |
| S7-12 | GPS con permiso denegado | Manejo correcto | PASA |
| S7-13 | Apertura de Google Maps | Funciona correctamente | PASA |
| S7-14 | Galería y vista previa | Funciona sin guardar registros | PASA |
| S7-15 | Cámara y vista previa | Funciona sin guardar registros | PASA |
| S7-16 | Generación del QR | QR correcto | PASA |
| S7-17 | Apertura del perfil público | Desde el carnet digital se seleccionó la opción para visualizar el perfil público. Se abrió PetPass Web en el navegador, utilizando el dominio https://petpass-la-paz-web.onrender.com y mostrando el perfil correspondiente a la mascota seleccionada. | PASA |
| S7-18 | Escaneo de QR válido | Se escaneó un código QR generado por el carnet digital de una mascota registrada en PetPass. El lector reconoció el código y abrió en el navegador el perfil público web de la mascota correspondiente. | PASA |
| S7-19 | Escaneo de QR ajeno | Se escaneó un código QR que no pertenecía a PetPass. La aplicación rechazó el contenido y no abrió ninguna página web externa ajena al sistema. | PASA |
| S7-20 | Segundo escaneo después de QR inválido | Después de rechazar un código QR ajeno, se utilizó la opción "Escanear otro QR". El lector volvió a activarse y reconoció correctamente un nuevo código QR válido de PetPass. | PASA |
| S7-21 | Dos QR válidos consecutivos | Se escanearon consecutivamente dos códigos QR correspondientes a mascotas diferentes. En ambos casos se abrió el perfil público web de la mascota correcta, conservando la correspondencia entre cada código y su identificador. | PASA |
| S7-22 | Desconexión y recuperación de internet | Durante una consulta a la API se interrumpió temporalmente la conexión a internet. La aplicación presentó un estado de error recuperable y, después de restablecer la conexión y reintentar, volvió a cargar la información correctamente. | PASA |
| S7-23 | Cuenta y pantallas demostrativas | Navegación correcta; sin autenticación real | PASA |
| S7-24 | Botones y enlaces visibles | Sin rutas rotas en los recorridos comprobados | PASA |
| S7-25 | Acceso a marcador telefónico | La revisión de código confirma que `nativeContact.js` implementa `openPhoneDialer()` y que la pantalla nativa puede invocarlo. Sin embargo, el QR habitual abre PetPass Web y no se ha comprobado que ese recorrido abra el marcador telefónico real. | LIMITACIÓN DOCUMENTADA (CÓDIGO) |
| S7-26 | Fotografía en Editar mascota | La revisión de `EditPetScreen.js` muestra que se conserva la foto existente. No hay controles para reemplazarla o eliminarla desde edición; esas opciones no deben confundirse con la selección de fotos durante el registro. | LIMITACIÓN DOCUMENTADA (CÓDIGO) |
### Resumen de QA preliminar

- Casos registrados en la matriz: **26**.
- Casos declarados como **PASA**: **24** (S7-01 a S7-24).
- Casos con limitaciones documentadas: **2** (S7-25 y S7-26).
- Casos declarados como **FALLA**: **0**.
- Bloques A, B y C: **21 casos PASA**.
- Bloque D: **3 casos PASA y 2 limitaciones documentadas**.
- Entorno de la primera ronda: **Expo Go**, conectado a los servicios públicos de Render.
- APK definitivo: **VALIDACIÓN NO EJECUTADA**.

Los resultados corresponden a la regresión preliminar
registrada en Expo Go. No representan una aprobación
del APK definitivo de Android.

Las limitaciones de S7-25 y S7-26 no se contabilizan
como funcionalidades aprobadas.
## 5. Incidencias y correcciones

Durante la regresión preliminar no se reportaron
fallas bloqueantes en los casos declarados PASA.

Se identificaron dos limitaciones funcionales conocidas:
el acceso a una llamada telefónica real desde el flujo
público QR/web (S7-25) y la ausencia de reemplazo
de fotografía desde Editar mascota (S7-26).

Estas limitaciones se documentaron sin realizar
modificaciones de código móvil durante esta entrega.

| ID | Situación | Tratamiento | Estado |
|---|---|---|---|
| QA-01 | Expo Go presentó inicialmente `Failed to download remote update` | Se investigó la comunicación con Metro y posteriormente se pudieron ejecutar pruebas en Expo Go | Incidente de entorno observado |
| LIM-01 | Llamada real desde el perfil público web | Se documentó la diferencia entre la utilidad nativa y el flujo QR/web | Limitación documentada |
| LIM-02 | Reemplazo de fotografía en Editar mascota | Se documentó la ausencia de esta función en edición | Mejora futura |

No se aplicaron correcciones funcionales al código
de PetPass durante esta ronda documental.

- El flujo habitual del QR abre el perfil público
  de PetPass Web, no la pantalla nativa antigua.

- El botón web de llamada presenta una interfaz
  simulada. No se ha comprobado que abra el
  marcador telefónico real desde el flujo público.

- La utilidad nativa `openPhoneDialer()` existe
  en el código móvil, pero eso no demuestra
  el funcionamiento de una llamada desde la web.

- `EditPetScreen.js` mantiene la fotografía
  existente y no ofrece controles para reemplazarla
  o quitarla desde la edición. El registro de
  mascotas sí permite seleccionar fotografías.


## 6. Limitaciones conocidas

- El inicio de sesión, la recuperación de contraseña y el registro de tutor son flujos demostrativos. No representan un sistema real de autenticación.

- La API pública es académica y no cuenta con un control completo de acceso y propiedad de registros.

- La base de datos SQLite de demostración puede perder cambios después de reinicios o nuevos despliegues.

- El flujo habitual del código QR abre el perfil público de PetPass Web, no la pantalla nativa antigua.

- La revisión del código muestra que el botón web de llamada presenta una interfaz simulada. No se ha comprobado la apertura del marcador telefónico real desde el recorrido habitual QR/Web.

- La utilidad nativa `openPhoneDialer()` existe en `src/utils/nativeContact.js` y puede ser utilizada desde `PublicPetProfileScreen.js`. Esto no demuestra que una llamada real funcione desde el perfil público web.

- `EditPetScreen.js` conserva la fotografía existente, pero no ofrece controles para reemplazarla o eliminarla desde la pantalla de edición.

- El registro de mascotas sí permite seleccionar fotografías mediante galería o cámara. Esta funcionalidad es diferente del reemplazo posterior de una fotografía.

- Durante la regresión preliminar no se ejecutaron operaciones destructivas ni escrituras no autorizadas sobre la API pública compartida.

- Las pruebas realizadas en Expo Go no equivalen a la validación del APK Android definitivo.


## 7. Primera entrega a Heidy

**Rama original:** `test/ec4-p7-mobile-regression`

**Commit original:** `e24e51f`

**Primer Pull Request:** [PR #15](https://github.com/heycamQC/petpass-movil/pull/15)

**Estado del primer Pull Request:** MERGED.

**Commit de integración en main:** `a22340a`

**Verificación:** El historial de Git confirma que el PR #15 incorporó el informe preliminar `docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md` a la rama principal.

### Aclaraciones documentales posteriores

**Rama de aclaraciones:** `docs/ec4-p7-soledad-qa-aclaraciones`

**Pull Request de aclaraciones:** PENDIENTE DE CREACIÓN.

**Objetivo:** Corregir el conteo de pruebas, precisar los resultados observados y documentar las limitaciones funcionales S7-25 y S7-26.

**Bloqueos nuevos reportados:** Ninguno en los casos declarados PASA.

**Limitaciones conocidas:** Acceso a llamada telefónica real desde el perfil web público y reemplazo de fotografía durante la edición de mascotas.

Esta corrección documental no modifica la implementación móvil, las dependencias, los recursos de marca ni la configuración de Expo/EAS.

## 8. Validación del APK definitivo

**Estado:** NO EJECUTADA

**Build ID:** PENDIENTE (nuevo APK de Heidy)
**URL de instalación:** PENDIENTE
**Commit de compilación:** PENDIENTE
**Fecha de prueba:** PENDIENTE

## 9. Conclusión provisional

Se documentaron 26 casos de regresión preliminar en Expo Go.
La matriz declara 24 casos PASA y dos verificaciones adicionales(S7-25 y S7-26), cuyos resultados se describen como limitacionesfuncionales de la versión actual, no como nuevas funciones aprobadas.

No se reportaron fallas bloqueantes en los casos declarados PASA.Durante esta entrega no se modificaron archivos de código funcional,configuración Expo/EAS ni dependencias.

El flujo QR habitual abre PetPass Web; la llamada real desde eseperfil público no está implementada de manera verificable.
La pantalla Editar mascota no permite reemplazar o eliminar la fotografía existente.

La primera entrega del informe QA fue integrada a main mediante el PR #15, con commit de integración a22340a. Las aclaraciones documentales posteriores se preparan en la rama docs/ec4-p7-soledad-qa-aclaraciones y se entregarán mediante un Pull Request independiente.

La validación del APK Android definitivo continúa NO EJECUTADA:se realizará en una segunda ronda, con el APK nuevo instalado,Wi-Fi apagado, datos móviles y registro de Build ID y evidencias.