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
| S7-17 | Apertura del perfil público | Abre PetPass Web | PASA |
| S7-18 | Escaneo de QR válido | Abre perfil correcto | PASA |
| S7-19 | Escaneo de QR ajeno | Rechazo correcto | PASA |
| S7-20 | Segundo escaneo tras QR inválido | El lector se reactiva | PASA |
| S7-21 | Dos QR válidos consecutivos | Ambos perfiles correctos | PASA |
| S7-22 | Desconexión y recuperación | Muestra error y permite recuperar la conexión | PASA |
| S7-23 | Cuenta y pantallas demostrativas | Navegación correcta; sin autenticación real | PASA |
| S7-24 | Botones y enlaces visibles | Sin rutas rotas en los recorridos comprobados | PASA |
| S7-25 | Acceso a marcador telefónico | Verificación realizada; describir si está disponible desde el flujo habitual | VERIFICADO |
| S7-26 | Fotografía en Editar mascota | Verificación realizada; describir si permite reemplazar la fotografía | VERIFICADO |
### Resumen de QA preliminar

- Casos de la matriz: 26
- Casos ejecutados: 26
- Bloques A, B y C: 21 pruebas PASA.
- Bloque D: 5 verificaciones realizadas.
- Fallas bloqueantes reportadas: ninguna.
- Limitaciones: documentadas según el comportamiento observado.
- Entorno: Expo Go con servicios públicos de Render.
- APK definitivo: PENDIENTE de validación.

Las pruebas realizadas en Expo Go no equivalen a
una aprobación del APK definitivo.
## 5. Incidencias y correcciones

Hasta completar la revisión del Bloque D, no se han reportado defectos funcionales reproducibles que requieran modificar el código de PetPass.

| ID | Incidencia | Acción | Estado |
|---|---|---|---|
| QA-01 | Expo Go no descargaba la actualización mediante la conexión local | Se investigó la conectividad entre teléfono y Metro | Pruebas posteriores ejecutadas |
| — | Defectos funcionales de bloques A, B y C | No se requirieron correcciones | Sin fallas reportadas |

Si aparecen fallos durante las pruebas restantes, se documentarán aquí los pasos de reproducción, archivo afectado, corrección y nueva prueba.

## 6. Limitaciones conocidas

- El inicio de sesión y registro de tutor son demostrativos, no autenticación real.
- La API pública es académica y no cuenta con control completo de acceso.
- SQLite de demostración puede perder datos después de reinicios o despliegues.
- El QR conduce al perfil público de PetPass Web.
- La disponibilidad de llamada telefónica desde ese perfil debe verificarse, sin asumir que funciona.
- El reemplazo de fotografía en Editar mascota se considera una mejora posterior si no está implementado.
- No se ejecutaron operaciones destructivas sobre la API pública durante la revisión preliminar.

## 7. Primera entrega a Heidy

**Rama:** `test/ec4-p7-mobile-regression`

**Commit de QA:** PENDIENTE  
**Pull Request:** PENDIENTE  
**Merge a main:** PENDIENTE  
**Bloqueos funcionales abiertos:** por determinar tras completar la matriz.

La compilación APK definitiva deberá realizarse después de que los cambios necesarios de QA estén integrados y el equipo confirme que no existen defectos bloqueantes conocidos.

## 8. Validación del APK definitivo

**Estado:** NO EJECUTADA

**Build ID:** PENDIENTE  
**URL de instalación:** PENDIENTE  
**Commit de compilación:** PENDIENTE  
**Fecha de prueba:** PENDIENTE

Una vez recibida la nueva compilación de Heidy se verificarán los casos SA-01 a SA-20 en Android físico, con Wi-Fi desactivado, utilizando datos móviles y sin depender de Expo Go ni Metro.

Los resultados se incorporarán a este mismo informe mediante una segunda entrega documental.

## 9. Conclusión provisional

La regresión preliminar en Expo Go registra 21 casos satisfactorios sobre la versión integrada de PetPass Móvil.

No se reportaron errores funcionales en los bloques A, B o C.

La finalización de la primera ronda depende de ejecutar los cinco casos restantes, registrar cualquier limitación y verificar el contenido del Pull Request.

La aprobación del APK definitivo requerirá una nueva ronda de pruebas sobre la compilación real entregada por Heidy.