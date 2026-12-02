# PETPASS LA PAZ
## EC4 — Parte 7: Informe final de QA y regresión móvil

**Responsable:** Soledad Vásquez  
**Materia:** Taller de Proyectos Interactivos — IMU-324  
**Fecha de inicio de QA:** 1 de diciembre de 2026  
**Fecha de consolidación final:** 2 de diciembre de 2026  
**Repositorio:** `heycamQC/petpass-movil`  
**Rama de entrega final:** `docs/ec4-p7-mobile-apk-validation`  
**Base inicial de pruebas:** `cab4418`  
**Base de documentación final:** `0443247`  
**API:** https://petpass-la-paz-api.onrender.com  
**Web:** https://petpass-la-paz-web.onrender.com  
**APK Android definitivo:** Validación ejecutada  
**Versión:** `1.0.0`

### Resumen general

Este informe documenta dos rondas independientes de control de calidad de PetPass Móvil:

- **Primera ronda — Expo Go:** 26 casos registrados, con 24 resultados PASA y 2 limitaciones funcionales documentadas.
- **Segunda ronda — APK Android definitiva:** 20 casos ejecutados y reportados como PASA por la responsable.

La segunda ronda se realizó sobre la APK corregida de Heidy, identificada por el Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

No se reportaron fallas bloqueantes nuevas durante las pruebas realizadas. Las limitaciones conocidas se mantienen identificadas y no se presentan como funcionalidades completamente implementadas.

---

## 1. Objetivo

Ejecutar y documentar pruebas de regresión sobre PetPass Móvil para verificar el funcionamiento de sus principales módulos y su integración con los servicios públicos de Render.

Los objetivos específicos son:

- Comprobar la navegación entre las pantallas de la aplicación.
- Verificar la consulta de mascotas y sus carnets digitales.
- Comprobar el acceso al historial médico de cada mascota.
- Validar la generación y lectura de códigos QR.
- Verificar la apertura de perfiles públicos en PetPass Web.
- Comprobar el rechazo de códigos QR ajenos al sistema.
- Validar mapa, marcadores y geolocalización.
- Verificar los permisos de ubicación concedidos y denegados.
- Comprobar la integración con Google Maps.
- Validar cámara, galería y vista previa de fotografías.
- Verificar el comportamiento ante interrupciones de internet.
- Comprobar la integración entre el APK Android y PetPass Web.
- Identificar y registrar las limitaciones funcionales existentes.

La finalidad es proporcionar evidencia de QA para el cierre de la Evaluación Continua 4, diferenciando claramente las pruebas realizadas en Expo Go de aquellas ejecutadas en la APK Android independiente.

## 2. Alcance

La Parte 7 comprende dos rondas de validación.

### 2.1. Primera ronda: regresión preliminar en Expo Go

Esta ronda se ejecutó utilizando el código integrado de las partes anteriores de EC4.

Incluyó pruebas de navegación, mascotas, historial médico, alertas, mapa, GPS, cámara, galería, QR y recuperación de conectividad.

Su objetivo fue identificar errores antes de disponer de la APK Android corregida.

### 2.2. Segunda ronda: validación de APK definitiva

Esta ronda se realizó mediante la aplicación Android instalada directamente en un teléfono físico.

La compilación validada corresponde a:

- **Build ID:** `4d17b998-27ee-4466-bf6c-feb1e1137ee4`
- **Versión:** `1.0.0`
- **Perfil EAS:** `preview`
- **Commit compilado:** `6f786de608e3f8b0782533f8ea76e003ef229f28`

Las verificaciones se realizaron sin depender de Expo Go ni del servidor Metro.

Para las pruebas de conectividad pública se utilizó internet mediante datos móviles.

### 2.3. Límites de la revisión

La presente entrega es documental y no comprende modificaciones al backend, la base de datos, el sistema de autenticación, las dependencias móviles o la configuración de Expo/EAS.

Tampoco constituye una auditoría completa de seguridad, autenticación, persistencia o funcionamiento en todos los modelos de Android.

## 3. Entorno y comprobaciones iniciales

### 3.1. Preparación de la primera ronda

La primera ronda se preparó sobre la rama `test/ec4-p7-mobile-regression`, creada desde `origin/main`, con el commit inicial `cab4418`.

Se realizaron las siguientes comprobaciones:

- La API pública respondió correctamente a `GET /api/health`, con resultado `status: ok`.
- La consulta `GET /api/mascotas` devolvió información de mascotas.
- El archivo `.env.local` contenía las URL públicas de API y Web.
- El archivo `.env.local` permaneció excluido del control de versiones.
- Se instalaron las dependencias mediante `npm ci`.
- `npx expo install --check` confirmó las dependencias actualizadas.
- `npx expo-doctor@latest` finalizó con 20 de 20 comprobaciones correctas.
- Se ejecutaron las pruebas funcionales desde Expo Go.

### 3.2. Incidente inicial del entorno

Durante la preparación se observó inicialmente el error de Expo Go:

`Failed to download remote update`

La comunicación local del teléfono con Metro no funcionaba mediante la dirección IP utilizada en ese momento.

Posteriormente fue posible ejecutar las pruebas en Expo Go.

Este incidente se documenta como un problema observado en el entorno de desarrollo y no como evidencia de un defecto funcional del APK definitivo.

### 3.3. Preparación de la segunda ronda

Para la validación definitiva se utilizó una APK Android independiente, preparada por Heidy mediante EAS Build.

**Datos de referencia:**

| Parámetro | Valor |
|---|---|
| Aplicación | PetPass La Paz |
| Plataforma | Android |
| Paquete | `com.petpasslapaz.movil` |
| Versión | `1.0.0` |
| Perfil EAS | `preview` |
| Build ID | `4d17b998-27ee-4466-bf6c-feb1e1137ee4` |
| Commit compilado | `6f786de608e3f8b0782533f8ea76e003ef229f28` |
| API pública | `https://petpass-la-paz-api.onrender.com` |
| Web pública | `https://petpass-la-paz-web.onrender.com` |

El dispositivo utilizado fue un teléfono Android físico.

Las pruebas se realizaron con la aplicación instalada, sin Expo Go ni Metro, utilizando datos móviles para acceder a los servicios públicos.

El modelo del dispositivo y la versión específica de Android no fueron consignados en el registro recibido.

## 4. Matriz de regresión preliminar

**Entorno:** Expo Go.

**Objetivo:** Verificar el funcionamiento móvil antes de la compilación Android definitiva.

| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| S7-01 | Onboarding, login demostrativo e Inicio | Navegación correcta entre las pantallas iniciales. | PASA |
| S7-02 | Inicio a Mis mascotas | Carga correcta de la lista remota de mascotas. | PASA |
| S7-03 | Selección de mascota y carnet | Datos correspondientes a la mascota seleccionada. | PASA |
| S7-04 | Retorno del carnet a Mascotas | Conserva la selección y permite regresar correctamente. | PASA |
| S7-05 | Barra inferior | Navegación correcta entre las rutas principales. | PASA |
| S7-06 | Menú lateral | Navegación correcta mediante las opciones disponibles. | PASA |
| S7-07 | Carnet a Historial | Historial correspondiente a la mascota seleccionada. | PASA |
| S7-08 | Retorno desde Historial | Navegación correcta a las pantallas anteriores. | PASA |
| S7-09 | Alertas y filtros | Visualización y filtros funcionales. | PASA |
| S7-10 | Mapa y lugares | Se muestran correctamente los lugares disponibles. | PASA |
| S7-11 | GPS con permiso concedido | Comportamiento correcto con autorización de ubicación. | PASA |
| S7-12 | GPS con permiso denegado | Manejo correcto del rechazo del permiso. | PASA |
| S7-13 | Apertura de Google Maps | Apertura correcta del servicio externo. | PASA |
| S7-14 | Galería y vista previa | Selección y vista previa funcionales, sin guardar registros. | PASA |
| S7-15 | Cámara y vista previa | Captura y vista previa funcionales, sin guardar registros. | PASA |
| S7-16 | Generación del QR | Generación correcta del código QR del carnet. | PASA |
| S7-17 | Apertura del perfil público | Desde el carnet digital se seleccionó la opción de perfil público. Se abrió PetPass Web mediante el dominio `https://petpass-la-paz-web.onrender.com`, mostrando el perfil correspondiente a la mascota seleccionada. | PASA |
| S7-18 | Escaneo de QR válido | Se escaneó un QR generado por el carnet de una mascota registrada. El lector reconoció el código y abrió el perfil público web correspondiente. | PASA |
| S7-19 | Escaneo de QR ajeno | Se escaneó un QR que no pertenecía a PetPass. La aplicación rechazó el contenido sin abrir una página externa ajena al sistema. | PASA |
| S7-20 | Segundo escaneo después de QR inválido | Después del rechazo se utilizó la opción «Escanear otro QR». El lector volvió a activarse y reconoció un código válido de PetPass. | PASA |
| S7-21 | Dos QR válidos consecutivos | Se escanearon dos QR correspondientes a mascotas diferentes. Ambos abrieron los perfiles públicos correctos, sin confundir sus identificadores. | PASA |
| S7-22 | Desconexión y recuperación de internet | Se interrumpió temporalmente la conexión durante una consulta a la API. Se reportó un error recuperable y carga correcta después de restablecer internet y reintentar. | PASA |
| S7-23 | Cuenta y pantallas demostrativas | Navegación correcta, sin atribuir autenticación real. | PASA |
| S7-24 | Botones y enlaces visibles | No se reportaron rutas rotas en los recorridos comprobados. | PASA |
| S7-25 | Acceso a marcador telefónico | La revisión de código confirmó que `nativeContact.js` implementa `openPhoneDialer()` y que la pantalla nativa puede invocarlo. Sin embargo, el QR habitual abre PetPass Web y no se comprobó que dicho recorrido abra el marcador telefónico real. | LIMITACIÓN DOCUMENTADA (CÓDIGO) |
| S7-26 | Fotografía en Editar mascota | La revisión de `EditPetScreen.js` mostró que se conserva la foto existente y que no hay controles para reemplazarla o eliminarla desde edición. Esto es diferente de seleccionar una fotografía durante el registro. | LIMITACIÓN DOCUMENTADA (CÓDIGO) |

### 4.1. Resumen de QA preliminar

- Casos registrados: **26**.
- Casos declarados PASA: **24**.
- Limitaciones documentadas: **2**.
- Casos declarados FALLA: **0**.
- Bloques A, B y C: **21 casos PASA**.
- Bloque D: **3 casos PASA y 2 limitaciones documentadas**.
- Entorno: **Expo Go**, utilizando servicios públicos de Render.

Al finalizar esta primera ronda, la validación del APK independiente todavía no había sido ejecutada.

Posteriormente se realizó una segunda ronda de pruebas sobre la APK Android definitiva, documentada en la sección 8.

Las limitaciones S7-25 y S7-26 no se contabilizan como funcionalidades aprobadas.

## 5. Incidencias y correcciones

Durante la regresión preliminar no se registraron fallas bloqueantes en los casos declarados PASA.

Se identificaron dos limitaciones funcionales conocidas:

- El acceso a una llamada telefónica real desde el recorrido público QR/Web.
- La ausencia de una opción para reemplazar la fotografía desde Editar mascota.

Estas limitaciones se documentaron sin modificar el código móvil.

### 5.1. Registro de incidencias

| ID | Situación | Tratamiento | Estado |
|---|---|---|---|
| QA-01 | Expo Go presentó inicialmente `Failed to download remote update`. | Se revisó la comunicación con Metro. Posteriormente fue posible realizar las pruebas en Expo Go. | Incidente de entorno observado |
| LIM-01 | Llamada telefónica real desde el perfil público web. | Se documentó la diferencia entre la utilidad de llamada nativa y el recorrido QR/Web. | Limitación documentada |
| LIM-02 | Reemplazo de fotografía en Editar mascota. | Se documentó la ausencia de esta función durante la edición. | Mejora futura |

### 5.2. Correcciones realizadas en esta entrega

La Parte 7 incluyó correcciones y aclaraciones documentales para:

- Precisar los resultados de la matriz preliminar.
- Corregir el conteo de pruebas.
- Documentar el comportamiento de los códigos QR.
- Diferenciar las llamadas nativas del botón web simulado.
- Registrar la limitación de fotografías en edición.
- Actualizar los datos de commits y Pull Requests.
- Añadir los resultados de la APK Android definitiva.

No se aplicaron modificaciones al código funcional, las dependencias ni la configuración Expo/EAS como parte del informe de Soledad.

## 6. Limitaciones conocidas

### 6.1. Autenticación demostrativa

El inicio de sesión, la recuperación de contraseña y el registro de tutor son flujos demostrativos.

No representan un sistema completo de autenticación real contra el backend.

### 6.2. API pública académica

La API pública de PetPass se utiliza como parte de un proyecto académico.

No se declara un sistema completo de autorización, seguridad ni control de propiedad de los registros.

### 6.3. Persistencia de SQLite

La base de datos SQLite utilizada en la demostración puede perder cambios después de reinicios o despliegues del servicio que restauren la base.

No se garantiza persistencia permanente en el entorno académico publicado.

### 6.4. Llamadas telefónicas

El QR habitual abre el perfil público de PetPass Web.

La utilidad móvil `openPhoneDialer()` existe dentro de `src/utils/nativeContact.js` y puede ser utilizada desde la pantalla nativa `PublicPetProfileScreen.js`.

Sin embargo, el botón de llamada del perfil web público está documentado como una interfaz simulada.

No se ha acreditado que el flujo habitual QR/Web abra el marcador Android o realice una llamada telefónica real.

### 6.5. Fotografía en edición

`EditPetScreen.js` conserva la fotografía existente, pero no permite reemplazarla ni eliminarla desde la pantalla de edición en la versión evaluada.

La selección de fotografía mediante cámara o galería sí está disponible durante el registro de una mascota.

Ambas funcionalidades deben distinguirse.

### 6.6. Operaciones sobre la API compartida

Durante la regresión preliminar no se ejecutaron operaciones destructivas ni escrituras no autorizadas sobre la API pública compartida.

La comprobación posterior de integración APK → Web se registró separadamente durante la segunda ronda definitiva.

### 6.7. Funcionamiento sin conexión

PetPass utiliza una API remota alojada en Render.

Cuando el teléfono no tiene conexión a internet, no puede obtener información actualizada del servicio remoto.

La aplicación presenta un comportamiento de error recuperable, pero no se declara una implementación completa de sincronización offline.

## 7. Primera entrega a Heidy

### 7.1. Informe preliminar

**Rama:** `test/ec4-p7-mobile-regression`

**Commit original:** `e24e51f`

**Pull Request:** [PR #15](https://github.com/heycamQC/petpass-movil/pull/15)

**Estado:** MERGED.

**Commit de integración en main:** `a22340a`

El PR #15 incorporó el informe preliminar de QA móvil a la rama principal.

### 7.2. Aclaraciones documentales

**Rama:** `docs/ec4-p7-soledad-qa-aclaraciones`

**Commit:** `daf61ec`

**Pull Request:** [PR #16](https://github.com/heycamQC/petpass-movil/pull/16)

**Estado:** MERGED.

**Commit de integración en main:** `9c40fce`

Esta entrega corrigió el conteo de pruebas y documentó las limitaciones conocidas.

### 7.3. Preparación de la validación definitiva

Después de las aclaraciones se integraron los cambios de Heidy:

- PR #17: branding Android y respaldo de API pública.
- PR #18: corrección del ícono adaptable.
- PR #19: documentación de la APK Android definitiva.

**Main utilizado como base de la rama final:** `0443247`.

**Rama de QA definitiva:** `docs/ec4-p7-mobile-apk-validation`.

**Archivo de trabajo:** `docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md`.

La segunda ronda se ejecutó sobre la compilación corregida y sus resultados se documentan a continuación.

## 8. Validación del APK definitivo

**Responsable:** Soledad Vásquez.

**Estado de la ronda:** EJECUTADA.

**Resultados reportados:** 20 casos PASA de 20.

**Build ID EAS:** `4d17b998-27ee-4466-bf6c-feb1e1137ee4`

**Enlace de compilación:** https://expo.dev/accounts/heycam/projects/petpass-movil/builds/4d17b998-27ee-4466-bf6c-feb1e1137ee4

**Enlace de APK:** https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk

**Commit del código compilado:** `6f786de608e3f8b0782533f8ea76e003ef229f28`

**Aplicación:** PetPass La Paz.

**Versión:** `1.0.0`.

**Paquete Android:** `com.petpasslapaz.movil`.

**Perfil EAS:** `preview`.

**API:** https://petpass-la-paz-api.onrender.com

**Web:** https://petpass-la-paz-web.onrender.com

**Entorno de prueba:** teléfono Android físico con APK instalada desde el launcher, sin depender de Expo Go ni Metro.

**Conectividad:** Wi-Fi desactivado y datos móviles activos durante las consultas en línea. Para SA-17 se retiró temporalmente la conectividad.

**Fecha de consolidación documental:** 02/12/2026.

**Fecha y hora exactas de cada prueba:** No consignadas individualmente.

**Modelo y versión de Android:** No consignados.

### 8.1. Matriz final SA-01 a SA-20

Los estados fueron comunicados por la responsable durante las pruebas manuales realizadas sobre la APK definitiva.

La evidencia registrada consiste en los resultados manuales reportados. No se inventan capturas, identificadores de mascotas, teléfonos ni registros de ejecución.

| ID | Caso y resultado esperado | Resultado observado reportado | Estado | Evidencia |
|---|---|---|---|---|
| SA-01 | Instalar y abrir sin Expo Go ni Metro. | Instalación y apertura correctas desde la aplicación Android. | PASA | Registro manual |
| SA-02 | Consultar Inicio y mascotas mediante datos móviles. | Carga satisfactoria de información desde la API pública. | PASA | Registro manual |
| SA-03 | Seleccionar dos mascotas diferentes y comprobar sus carnets. | Selección y visualización correcta de ambas mascotas. | PASA | Registro manual |
| SA-04 | Recorrer barra inferior, menú lateral y opciones de retorno. | Navegación y retornos correctos. | PASA | Registro manual |
| SA-05 | Abrir carnet e historial médico de la mascota seleccionada. | Carnet e historial correspondientes a la mascota correcta. | PASA | Registro manual |
| SA-06 | Generar QR desde el carnet digital. | Generación correcta del QR asociado a la mascota. | PASA | Registro manual |
| SA-07 | Escanear QR válido y abrir el perfil público correspondiente. | Apertura correcta del perfil web de la mascota. | PASA | Registro manual |
| SA-08 | Escanear QR ajeno y rechazar contenido externo. | Rechazo correcto del código QR ajeno. | PASA | Registro manual |
| SA-09 | Reintentar el escaneo después de un QR inválido. | Nueva lectura válida después del rechazo. | PASA | Registro manual |
| SA-10 | Escanear dos QR válidos consecutivos. | Apertura correcta de los perfiles de mascotas diferentes. | PASA | Registro manual |
| SA-11 | Visualizar mapa y marcadores de lugares. | Carga correcta del mapa y sus marcadores. | PASA | Registro manual |
| SA-12 | Solicitar GPS con permiso concedido. | Comportamiento correcto de ubicación con permiso autorizado. | PASA | Registro manual |
| SA-13 | Solicitar GPS con permiso denegado. | Manejo correcto del rechazo sin bloqueo de la aplicación. | PASA | Registro manual |
| SA-14 | Abrir un destino seleccionado en Google Maps. | Apertura correcta del servicio externo de mapas. | PASA | Registro manual |
| SA-15 | Seleccionar fotografía desde galería y comprobar vista previa. | Selección y vista previa correctas. | PASA | Registro manual |
| SA-16 | Capturar fotografía mediante cámara y comprobar vista previa. | Funcionamiento correcto de cámara y vista previa. | PASA | Registro manual |
| SA-17 | Desconectar internet, restaurarlo y reintentar una consulta. | Error recuperable sin conexión y carga posterior al restablecerla. | PASA | Registro manual |
| SA-18 | Navegar por cuenta, login, registro tutor y recuperación demostrativos. | Funcionamiento correcto de las pantallas a nivel de interfaz. | PASA | Registro manual |
| SA-19 | Revisar el control de contacto o llamada del perfil público. | Se reportó PASA en la revisión del control. No se confirmó apertura del marcador Android ni una llamada real desde PetPass Web. | PASA (revisión; no acredita llamada real) | Registro manual, sin detalle de llamada real |
| SA-20 | Registrar una mascota ficticia desde APK y comprobarla en PetPass Web. | La integración APK → Web fue reportada satisfactoria. No se registró nombre, ID ni captura en el informe. | PASA | Confirmación manual |

### 8.2. Resumen de resultados

| Bloque | Casos | Reportados PASA |
|---|---|---|
| Bloque 1 — Instalación, navegación y mascotas | SA-01 a SA-05 | 5 |
| Bloque 2 — Carnet y códigos QR | SA-06 a SA-10 | 5 |
| Bloque 3 — Mapa, GPS, cámara y galería | SA-11 a SA-16 | 6 |
| Bloque 4 — Conectividad, cuenta e integración | SA-17 a SA-20 | 4 |
| **Total** | **20 casos** | **20** |

**Resultados generales:**

- Casos reportados PASA: **20/20**.
- Fallas nuevas reportadas: **0**.
- Casos sin ejecutar reportados: **0**.
- Entorno de validación: **APK Android independiente**.
- Build ID validado: `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

Los resultados corresponden a las comprobaciones manuales comunicadas por la responsable.

No equivalen a una auditoría completa de seguridad, rendimiento o compatibilidad con todos los dispositivos Android.

### 8.3. Aclaración de SA-19

SA-19 se reportó como PASA respecto a la revisión del control de contacto del perfil público.

Esto no demuestra que PetPass Web realice llamadas telefónicas.

La utilidad nativa para abrir el marcador está presente en el código móvil, pero el recorrido habitual del QR abre el perfil público web.

La llamada real desde ese recorrido permanece como una limitación documentada.

No se afirma que se haya realizado una llamada telefónica ni abierto el marcador Android.

### 8.4. Aclaración de SA-20

SA-20 corresponde a la integración entre la APK Android y PetPass Web mediante la API pública de Render.

Se reportó que el registro de una mascota ficticia realizado desde la aplicación móvil pudo comprobarse en la versión web.

No se adjuntaron identificadores de mascota, capturas ni registros técnicos adicionales en la información recibida.

Estos datos no se inventan ni se incluyen como si hubieran sido aportados.

La prueba debe mantenerse diferenciada de las verificaciones realizadas por Heidy sobre versiones anteriores de la APK.

### 8.5. Evidencias y restricciones

Las evidencias registradas para esta segunda ronda son reportes manuales de los resultados de las pruebas.

No se adjuntaron nuevas capturas de pantalla, archivos de logs ni información personal de mascotas o tutores reales.

Durante las pruebas se verificaron funciones que pueden utilizar recursos personales del dispositivo, como la ubicación, cámara y galería. No se incorporaron al informe coordenadas exactas ni fotografías privadas.

Si el equipo necesita capturas adicionales para la evaluación, estas deberán obtenerse de manera real y revisarse antes de incluirlas en GitHub.

### 8.6. Entrega a Heidy y Daniel

**Heidy — responsable de compilación Android**

Se comunica el resultado de la regresión manual correspondiente al Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

El informe no introduce cambios al código móvil, a las dependencias, al branding ni a EAS.

La compilación, publicación del enlace recomendado y gestión del tag móvil `v1.0.0` corresponden a Heidy.

**Daniel — responsable de pruebas públicas Web/API**

Se comunica el resultado reportado de integración APK → Web para mantener coherente la documentación de pruebas públicas del repositorio Web/API.

También se aclara que SA-19 no demuestra el funcionamiento de una llamada telefónica real desde el perfil público web.

Los resultados de este informe pueden utilizarse como referencia para el cierre conjunto de EC4.

## 9. Conclusión final y cierre de QA

La Parte 7 de PetPass Móvil comprendió dos rondas diferenciadas de control de calidad.

La primera se desarrolló en Expo Go y registró **26 casos de regresión**, con **24 resultados PASA y 2 limitaciones funcionales documentadas**.

La segunda se ejecutó sobre la APK Android definitiva preparada por Heidy, correspondiente al Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`, compilada a partir del commit `6f786de608e3f8b0782533f8ea76e003ef229f28`.

En esta segunda ronda se comunicaron **20 resultados PASA de 20 casos** y no se reportaron nuevas incidencias bloqueantes.

Las pruebas abarcaron instalación independiente, navegación, consulta de mascotas, carnets digitales, historial médico, códigos QR, apertura de perfiles públicos, mapa, GPS, permisos de ubicación, Google Maps, cámara, galería, recuperación de conexión y comprobación de integración APK → Web.

Se mantienen documentadas las siguientes limitaciones:

- La llamada telefónica real desde el perfil público web no quedó acreditada.
- La edición de mascotas no permite reemplazar ni eliminar la fotografía existente.
- Los flujos de autenticación continúan siendo demostrativos.
- La API y la persistencia SQLite corresponden a un entorno académico.

Los resultados presentados corresponden a pruebas manuales reportadas por la responsable. No se inventaron capturas, registros de ejecución, identificadores de mascotas ni datos personales.

### 9.1. Estado de las entregas

**Primera entrega — QA preliminar:** Integrada mediante PR #15.

**Segunda entrega — Aclaraciones documentales:** Integrada mediante PR #16.

**Tercera entrega — Validación del APK definitivo:**

- Rama: `docs/ec4-p7-mobile-apk-validation`.
- Archivo: `docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md`.
- Alcance: documentación de las pruebas finales.
- Pull Request: [PR #20 — Validación final del APK](https://github.com/heycamQC/petpass-movil/pull/20).
- Estado del Pull Request: **MERGED — integrado en `main`**.
- Archivos funcionales modificados: ninguno como parte de esta entrega documental.
- Resultado: 20 casos ejecutados sobre el APK definitivo, con 20 resultados PASA reportados.
- Build ID validado: `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

### 9.2. Resultado final

De acuerdo con las verificaciones manuales reportadas, la APK corregida de PetPass La Paz presentó un funcionamiento satisfactorio en los recorridos evaluados.

La validación se realizó utilizando el APK Android independiente y los servicios públicos de Render, sin depender del entorno local de desarrollo.

La documentación distingue los resultados confirmados manualmente de las limitaciones conocidas y conserva la trazabilidad entre la compilación, el commit utilizado y las pruebas ejecutadas.

El cierre documental individual de Soledad se completó mediante el PR #20, integrado en la rama `main` del repositorio móvil. Este informe conserva las evidencias de ambas rondas de QA, identifica el Build ID definitivo y documenta las limitaciones funcionales conocidas.

La presente actualización de cierre únicamente actualiza la trazabilidad documental; no modifica los resultados originales de las pruebas ni el código de la aplicación.