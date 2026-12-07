# ECM Parte 6 — Mejoras funcionales y nativas móvil

**Proyecto:** PetPass La Paz · IMU-324

**Responsable:** Heidy

**Fecha de corte:** 7 de diciembre de 2026

**Repositorio:** [petpass-movil](https://github.com/heycamQC/petpass-movil)

**Estado:** implementación terminada y publicada en PR #23; 80/80 comprobaciones complementarias y de regresión aprobadas. Actualización documental previa a revisión y merge; merge todavía no realizado.

## 1. Trazabilidad y entorno

| Elemento | Referencia |
|---|---|
| Rama de trabajo | `feat/ecm-mobile-enhancements` |
| Base móvil I-01 (HEAD antes del commit P6) | `1485cf061c8e18f65250b272483bbab011828147` |
| `origin/integration/ecm` al último fetch | `1485cf061c8e18f65250b272483bbab011828147` |
| `origin/main` móvil EC4 al último fetch | `3160b398caa653b5f5b70fb7cee89183bba5c3e3` |
| Web/API de referencia para pruebas P6 | `efd6c78bdf5a599ffcf084bffe3a5f0927fbe853` (cierre P5; backend P4 conservado según auditoría previa) |
| Node | v24.20.0 (preparación P6) |
| Expo | SDK 58; paquete expo 58.1.1 |
| Plataforma de prueba | Android, Expo Go; Chrome móvil para perfil público |
| API y web | Express/SQLite y Vite en red local, configuración mediante `.env.local` |
| Datos | Cuentas y alertas de prueba; base local compartida con web |
| Commit de implementación P6 | `e84f27ef938fdc4e0d6b45957a8b0ca078a36576` (7/12/2026, 06:05:44 -0400); push verificado |
| PR P6 | [#23](https://github.com/heycamQC/petpass-movil/pull/23); reportado creado; base prevista `integration/ecm`, compare `feat/ecm-mobile-enhancements`; confirmar en GitHub |
| Commit documental / merge | Pendientes en este corte; registrar SHA real posteriormente |

La API y web de referencia se registran según la auditoría previa y la guía V1.1; no se volvió a obtener su SHA durante el último control exclusivamente móvil. No se incluyen contraseñas, tokens, coordenadas reales ni datos personales. Las direcciones LAN son parámetros locales, no destinos de producción.

## 2. Alcance y decisiones

- Conservar la autenticación I-01, SecureStore, navegación y sistema visual propio del móvil. La paridad con web es funcional, no una copia de su interfaz.
- Consumir recursos autenticados de P4: mascotas e historial privados, alertas comunitarias con gestión exclusiva del autor y lugares públicos con distinción de coordenadas verificadas.
- Carnet con tutor real y QR basado en UUID público, no en el ID privado de SQLite. El escáner limita los enlaces al origen PetPass configurado y abre el perfil web en el navegador; la vista pública nativa sigue disponible dentro de la aplicación.
- Respetar el consentimiento de publicación del nombre/teléfono del tutor; no inferir datos privados ni enviar mensajes automáticamente. Contacto y ubicación reales en vez de simulaciones.
- Mejorar edición de fotografías, historial médico, gestión de alertas y mapa, sin rediseñar las pantallas originales.
- Ampliación acordada durante QA: pulido visual y exportación del carnet como PNG mediante captura de la tarjeta y menú nativo de compartir. La guía V1.1 inicialmente excluía exportación y dependencias nuevas; esta excepción queda registrada. No se implementó PDF móvil ni guardado automático en galería.

## 3. Implementación y archivos

Los paquetes de trabajo fueron `ECM_CODIGO_PARTE_6_HEIDY_MOVIL_MEJORAS_V1_1.zip` (15 archivos), `ECM_P6_PULIDO_UI_MOVIL.zip` (6 archivos, 3 ya incluidos) y `ECM_P6_EXPORTAR_CARNET_PNG.zip` (1 archivo ya incluido). Se añadieron dos dependencias y el plugin correspondiente. El último diff de código previo a este documento contiene 21 archivos modificados, 639 inserciones y 384 eliminaciones de líneas; no muestra archivos eliminados.

| Archivo | Responsabilidad |
|---|---|
| `src/components/AlertCard.js` | Integrar acciones compactas dentro de la tarjeta de alerta. |
| `src/components/AuthFields.js` | Restaurar estilo del candado en campos de autenticación. |
| `src/components/MedicalRecordCard.js` | Integrar eliminación como acción secundaria. |
| `src/components/PetSelector.js` | Fotografía circular completa y estado de selección. |
| `src/screens/AlertsScreen.js` | Comunidad/Mis alertas, autoría, edición, resolución, reactivación, eliminación y compartir; controles compactos. |
| `src/screens/DigitalCardScreen.js` | Tutor real, enlace público UUID, compartir enlace y exportar PNG sin controles de pantalla. |
| `src/screens/EditPetScreen.js` | Cambio y eliminación de foto, compresión existente, selección de cámara/galería simplificada. |
| `src/screens/HomeScreen.js` | Ajustes de presentación y retirada de texto temporal. |
| `src/screens/MapScreen.js` | Preservar mapa Leaflet y UX; GPS nativo y rutas según verificación de lugar. |
| `src/screens/MedicalHistoryScreen.js` | Eliminación, validaciones, filtros por color y próximo control. |
| `src/screens/PublicPetProfileScreen.js` | Mantener interfaz; contacto, ubicación y consentimiento reales. |
| `src/screens/QRScannerScreen.js` | Validar origen y UUID del enlace QR. |
| `src/utils/alertApi.js` | Tratamiento de respuesta DELETE 204. |
| `src/utils/medicalApi.js` | Tratamiento de respuesta DELETE 204. |
| `src/utils/nativeContact.js` | Normalización de teléfono y apertura de acciones de contacto/WhatsApp. |
| `src/utils/nativeMaps.js` | Apertura de Maps con coordenadas verificadas o búsqueda por texto. |
| `src/utils/publicProfileUrl.js` | Generación y validación de URL pública UUID. |
| `src/utils/qrContent.js` | Validación de contenido QR. |
| `app.json` | Incorporación de `expo-sharing` a plugins; resto del contenido funcional sin diferencias visibles. |
| `package.json` | `expo-sharing` ~58.0.24 y `react-native-view-shot` 6.1.1. |
| `package-lock.json` | Resolución de nuevas dependencias. |

`eas.json` no cambió. No se modificó backend, web ni sus despliegues desde esta rama. El documento de cierre se agregó como archivo número 22. El commit de implementación registró 22 archivos, 921 inserciones y 384 eliminaciones; el árbol local estaba limpio y el SHA remoto coincidió con HEAD después del push. Esta revisión posterior solo actualiza la documentación.

### 3.1 Contrato de autorización y privacidad

Las consultas privadas usan sesión Bearer. El backend decide permisos de propiedad; la interfaz interpreta `canEdit` para mostrar acciones. La comunidad permite lectura y compartir; modificar o eliminar una alerta ajena debe retornar 404. El perfil público usa `/api/publico/mascotas/:publicId` y la URL web `/mascotas/<UUID>/perfil-publico`, sin exigir una sesión al visitante. El contacto solo se habilita cuando existe teléfono público válido. Los datos privados impresos en el carnet no equivalen al perfil público: exportar PNG incluye una confirmación de privacidad y requiere decisión del usuario.

### 3.2 Exportación del carnet

La tarjeta se captura con `captureRef` de `react-native-view-shot` y se comparte con `Sharing.shareAsync`. La referencia de captura excluye los controles de navegación y acciones. Se controla la carga de la foto y pulsaciones repetidas. El archivo es un PNG temporal; el menú del sistema puede permitir guardarlo o compartirlo según las aplicaciones instaladas. No se promete guardado en galería ni éxito de envío. El QR y compartir enlace se mantienen.

## 4. Validación técnica

| Control | Evidencia / resultado |
|---|---|
| `npm ci` inicial | 570 paquetes instalados; 571 auditados; sin bloqueo de instalación. |
| `npx expo install --check` | `Dependencies are up to date`, antes y después de incorporar PNG. |
| `npm ls expo react-native-view-shot expo-sharing` | Expo 58.1.1, view-shot 6.1.1 y sharing 58.0.24. |
| `npx expo config --type public` inicial y V1.1 | SDK 58, owner, package Android, SecureStore, cámara, GPS y proyecto EAS conservados. |
| Configuración después de PNG | Diff `app.json` revisado y salida final de `npx expo config --type public` comprobada: plugin `expo-sharing` presente; SDK 58, owner, paquete Android, SecureStore, cámara, GPS y proyecto EAS conservados; ubicación en segundo plano desactivada. |
| `git diff --check` | Sin errores de espacios mostrados; advertencias LF/CRLF de Windows. |
| `git diff -- eas.json` | Vacío. |
| `git fetch origin --prune` / `rev-parse` | Base, integración y main coinciden con las referencias de la sección 1. |
| `npm audit` después de PNG | 3 moderadas, sin incremento respecto de base; no se aplicó downgrade forzado. |

### 4.1 Exportaciones Android (Metro)

| Etapa | Módulos | Assets | Bundle | Tiempo | Resultado |
|---|---:|---:|---:|---:|---|
| Base I-01 | 1291 | 30 | 3.1 MB | 14492 ms | PASA |
| V1.1 | 1291 | 30 | 3.1 MB | 10882 ms | PASA |
| Pulido UI | 1291 | 30 | 3.1 MB | 15309 ms | PASA |
| Exportación PNG integrada | 1298 | 30 | 3.1 MB | 11174 ms | PASA |

Último bundle: `index-383d12392bb30192d85f364ea9507578.hbc`, `Exported: dist`. El export de Metro no equivale a generar, instalar ni validar una APK. No agregar `dist` al repositorio.

## 5. Matriz original de aceptación (guía V1.1)

Se conservan los 26 identificadores y alcance de la guía. **PASA PARCIAL** significa que existe evidencia de un subconjunto; **NO PROBADO** significa que no hay evidencia individual suficiente en este corte, no que la función falle. El reporte general de conformidad funcional no sustituye los subcasos específicos. Los bloques prioritarios posteriores al PR se incorporan a continuación; conservar pendientes los subcasos que no se individualizaron y verificar los criterios P0 restantes si corresponde antes de aprobar el merge. No sumar esta tabla a las 80 comprobaciones acumuladas como si fueran pruebas independientes.

| ID | Acción original | Estado al corte | Evidencia / pendiente |
|---|---|---|---|
| M6-01 | Registro/login/me/logout, persistencia y cambio clave | PASA PARCIAL | Bloque A aprobado; registro/login, persistencia, cambio de contraseña (anterior rechazada) y logout sin datos previos aprobados en regresión final. Revocación de otras sesiones y comprobación HTTP /me no individualizadas. |
| M6-02 | Dos cuentas, Home/Mascotas y URL/ID ajeno | PASA | A ve sus mascotas, B no las ve; GET privado 200/404/401 según sesión. Escrituras ajenas rechazadas. |
| M6-03 | Crear/editar/borrar mascota; SQLite y consulta web | PASA | Alta y borrado móvil, edición web; datos compartidos verificados al actualizar. Sin inspección directa nueva del archivo SQLite. |
| M6-04 | Galería/cámara, permiso, cancelar, foto grande | PASA PARCIAL | UI de foto aprobada; faltan pruebas explícitas de permiso/cancelación/compresión. |
| M6-05 | Editar sin tocar foto, cambiar y quitar | PASA PARCIAL | Selector compacto aprobado; persistencia de los tres escenarios no individualizada. |
| M6-06 | Carnet tutor real y QR UUID, mismo enlace web | PASA | Mismo enlace público UUID web-móvil reportado; carnet y QR exportado aprobados. Identidad del tutor real según pruebas generales; no se aportó captura comparativa adicional. |
| M6-07 | Escanear QR web y móvil desde invitado | PASA | QR web y móvil abren el perfil público sin iniciar sesión; ambos orígenes aprobados individualmente. |
| M6-08 | QR antiguo/externo/inexistente | PASA PARCIAL | QR externo rechazado; subcaso agrupado de QR antiguo numérico o UUID inexistente aprobado sin distinguir ambos escenarios individualmente. |
| M6-09 | Vista pública nativa y navegador sin consentimientos | PASA PARCIAL | Desactivar consentimiento oculta nombre, teléfono y acciones según corresponda, aprobado; navegador observado. Vista nativa y revisión de todos los campos privados no individualizadas. |
| M6-10 | Autorizar contacto desde web y reabrir perfil | PASA | Activar consentimientos desde web y actualizar perfil público reportado satisfactorio. |
| M6-11 | Llamada/WhatsApp, ausencia de app o permiso | PASA PARCIAL | Marcador con número correcto y WhatsApp con mensaje preparado, sin envío, aprobados. Escenario de aplicación no instalada o permiso de contacto denegado no individualizado. |
| M6-12 | GPS concedido, Maps y WhatsApp | PASA PARCIAL | GPS del mapa nativo reportado y 6/6 en navegador con excepción temporal; falta desglose del flujo de perfil nativo y HTTPS definitivo. |
| M6-13 | GPS denegado, continuar llamada/chat | PASA | GPS denegado: mensaje comprensible y llamada/chat siguen disponibles, aprobado. |
| M6-14 | Compartir enlace del carnet, cancelar | PASA PARCIAL | Compartir enlace aprobado (PNG-08); cancelación de PNG aprobada, no se individualizó cancelación de enlace. |
| M6-15 | Historial POST/PUT, filtros, próxima fecha | PASA PARCIAL | Filtros y próximo control aprobados; alta de vacuna temporal comprobada por GET; edición propia y fecha inválida no individualizadas. |
| M6-16 | Eliminar historial y recargar web | PASA PARCIAL | Acción integrada aprobada; DELETE de registro propio retorna 204; falta evidencia específica de recarga del historial en web. |
| M6-17 | Alertas tipos/zona y Mis alertas | PASA PARCIAL | Filtro de autoría aprobado con A/B; tipos y zonas completos no individualizados. |
| M6-18 | A edita/resuelve/reactiva/elimina; B no puede | PASA PARCIAL | 9/9 UI y 7/7 HTTP, incluidas edición/eliminación ajena 404 y eliminación propia 204; reactivación por autor no individualizada. |
| M6-19 | Dos pérdidas activas; resolver una y borrar otra | PASA | Dos alertas de pérdida: resolver una mantiene perdido; resolver o eliminar restante devuelve estado normal, aprobado en prueba agrupada. |
| M6-20 | Mapa, GPS nativo y ruta verificada/no verificada | PASA PARCIAL | GPS nativo confirmado; rutas de ambos tipos sin evidencia individual. |
| M6-21 | API caída/recuperación, 401 y 204 | PASA PARCIAL | DELETE 204 de alerta, mascota e historial y GET privado sin sesión 401 comprobados; caída/recuperación de API aún sin prueba individual. |
| M6-22 | Doble pulsación y cancelación de modal | PASA PARCIAL | Cancelación PNG aprobada; doble pulsación y demás modales no individualizados. |
| M6-23 | Candado correo, prefijo, ojo, zonas y teclado | PASA PARCIAL | Bloque A reportado satisfactorio; prefijo/ojo/zonas/teclado sin desglose específico. |
| M6-24 | Expo install check/config/export Android | PASA | Instalación, export y config pública final aprobados; EAS sin cambios. |
| M6-25 | Móvil crea, web edita, móvil refetch | PASA (actualización manual) | Alta móvil, edición web, actualización móvil sin reiniciar app y borrado móvil reflejado al recargar web. No es tiempo real. |
| M6-26 | Compartir texto de alerta pública | PASA | Compartir alerta abre menú nativo y no realiza envío automático; aprobado. |

## 6. Pruebas adicionales aprobadas

Resultados manuales reportados por la responsable en dispositivo físico y resultados HTTP observados en terminal compartida. Total **80/80** en trece grupos (64 anteriores + 16 posteriores al PR), sin fallas reportadas en sus pruebas finales; no implica 26/26 de la matriz original. La restricción inicial de GPS HTTP quedó diagnosticada por una prueba controlada.

### 6.1 Pulido UI/UX

| ID | Comprobación | Resultado |
|---|---|---|
| UI-01 | Fotografías circulares del selector | PASA |
| UI-02 | Botones compactos de fotografía | PASA |
| UI-03 | Colores diferenciados del historial | PASA |
| UI-04 | Tarjeta de próximo control | PASA |
| UI-05 | Eliminar registro integrado | PASA |
| UI-06 | Acciones compactas de alertas | PASA |
| UI-07 | Selector Comunidad / Mis alertas | PASA |

### 6.2 Propiedad de alertas — dos cuentas

| ID | Comprobación | Resultado |
|---|---|---|
| AUT-01 | A puede editar y resolver su alerta | PASA |
| AUT-02 | B visualiza alerta de A | PASA |
| AUT-03 | B no dispone de Editar en alerta de A | PASA |
| AUT-04 | B no dispone de Eliminar en alerta de A | PASA |
| AUT-05 | B no puede resolver/reactivar alerta de A | PASA |
| AUT-06 | Mis alertas de B excluye alertas de A | PASA |
| AUT-07 | B crea su propia alerta | PASA |
| AUT-08 | B gestiona solo su alerta | PASA |
| AUT-09 | A no puede editar alerta de B | PASA |

### 6.3 Seguridad HTTP — evidencia de terminal

| ID | Comprobación | Resultado |
|---|---|---|
| HTTP-01 | Autenticación de dos cuentas distintas | PASA |
| HTTP-02 | POST /api/alertas por A: alerta temporal ID 8 | PASA |
| HTTP-03 | GET como A: canEdit True | PASA |
| HTTP-04 | GET como B: canEdit False | PASA |
| HTTP-05 | PUT de B: HTTP 404 | PASA |
| HTTP-06 | DELETE de B: HTTP 404 | PASA |
| HTTP-07 | DELETE de A tras comprobar identidad de alerta: HTTP 204; limpieza | PASA |

### 6.4 Exportación PNG

| ID | Comprobación | Resultado |
|---|---|---|
| PNG-01 | Exportar carnet con foto | PASA |
| PNG-02 | Exportar carnet sin foto | PASA |
| PNG-03 | Conservar colores, tipografía y diseño | PASA |
| PNG-04 | PNG real sin botones/navegación | PASA |
| PNG-05 | QR de imagen exportada escaneable | PASA |
| PNG-06 | Menú nativo de compartir imagen | PASA |
| PNG-07 | Cancelar sin falso éxito | PASA |
| PNG-08 | Compartir enlace público | PASA |
| PNG-09 | Conservar escáner QR y acceso al perfil | PASA |

### 6.5 GPS del perfil público — Chrome local con excepción temporal

| ID | Comprobación | Resultado |
|---|---|---|
| GPS-01 | Chrome solicita permiso | PASA |
| GPS-02 | Obtiene coordenadas | PASA |
| GPS-03 | Abre WhatsApp con mensaje preparado | PASA |
| GPS-04 | Contiene enlace Maps válido | PASA |
| GPS-05 | Enlace muestra ubicación correcta | PASA |
| GPS-06 | No envía mensaje automáticamente | PASA |

### 6.6 Regresión web-móvil — dos cuentas

| ID | Comprobación | Resultado |
|---|---|---|
| REG-01 | Home y Mis Mascotas de A muestran solo sus mascotas | PASA |
| REG-02 | B no visualiza mascotas privadas de A | PASA |
| REG-03 | Alta de mascota temporal en móvil | PASA |
| REG-04 | Mascota disponible en web con la misma cuenta | PASA |
| REG-05 | Edición del nombre desde web | PASA |
| REG-06 | Cambio reflejado en móvil sin reiniciar app, con actualización manual | PASA |
| REG-07 | Borrado desde móvil reflejado al recargar web | PASA |

La responsable informó que los cambios cruzados requieren actualizar la lista móvil o recargar la web. Se verifica consistencia al reconsultar la API, no sincronización instantánea.

### 6.7 Aislamiento de listados — evidencia HTTP

| ID | Comprobación | Resultado |
|---|---|---|
| LIST-01 | GET /api/mascotas con A devuelve seis mascotas propias | PASA |
| LIST-02 | GET /api/mascotas con B devuelve lista sin mascotas de A (B no tenía mascotas) | PASA |

### 6.8 Lectura privada — evidencia HTTP

Se usó la mascota de demostración ID 1 exclusivamente para consultas, sin modificarla.

| ID | Comprobación | Resultado |
|---|---|---|
| READ-01 | GET /api/mascotas/1 con A | 200 — PASA |
| READ-02 | GET /api/mascotas/1 con B | 404 — PASA |
| READ-03 | GET /api/mascotas/1/historial con A | 200 — PASA |
| READ-04 | GET /api/mascotas/1/historial con B | 404 — PASA |
| READ-05 | GET /api/mascotas/1 sin sesión | 401 — PASA |
| READ-06 | GET /api/mascotas/1/historial sin sesión | 401 — PASA |

### 6.9 Escrituras ajenas — evidencia HTTP

Se crearon desde Expo Go una mascota temporal de A (ID 8, QA SEGURIDAD MASCOTA) y una vacuna temporal (ID 14, QA SEGURIDAD VACUNA). Antes de las escrituras se verificaron nombres, IDs y asociación. Los IDs son locales a la base de pruebas, no referencias de producción.

| ID | Operación con token de B | Resultado |
|---|---|---|
| WRITE-01 | PUT /api/mascotas/8 | 404 — PASA |
| WRITE-02 | POST /api/mascotas/8/historial | 404 — PASA |
| WRITE-03 | PUT /api/historial/14 | 404 — PASA |
| WRITE-04 | DELETE /api/historial/14 | 404 — PASA |
| WRITE-05 | DELETE /api/mascotas/8 | 404 — PASA |

### 6.10 Integridad posterior — evidencia HTTP

| ID | Comprobación | Resultado |
|---|---|---|
| INT-01 | GET de mascota temporal con A conserva ID 8 y nombre original | PASA |
| INT-02 | GET historial con A conserva único registro ID 14, tipo, título, fechas, lugar y descripción originales | PASA |

No se realizó una comparación byte a byte de todos los campos de mascota; se comprobó el nombre y existencia, además de la integridad del registro médico mostrado.

### 6.11 Limpieza controlada — evidencia HTTP

| ID | Comprobación | Resultado |
|---|---|---|
| CLEAN-01 | DELETE /api/historial/14 con A, previa verificación de identidad | 204 — PASA |
| CLEAN-02 | DELETE /api/mascotas/8 con A | 204 — PASA |
| CLEAN-03 | GET /api/mascotas/8 con A después del borrado | 404 — PASA |
| CLEAN-04 | Listado de A conserva las seis mascotas originales, IDs 1–6 | PASA |

La alerta temporal de seguridad fue eliminada previamente (HTTP-07). No se afirma haber eliminado todas las alertas manuales de las cuentas A/B. El primer intento de localizar la mascota temporal ocurrió antes de crearla y no produjo un ID; se repitió después del alta y no se registró como fallo funcional.

### 6.12 QR, privacidad y contacto — revisión prioritaria PR #23

Resultados manuales reportados por la responsable: 8/8, sin observaciones.

| ID | Comprobación | Resultado |
|---|---|---|
| M6-06 | Mismo enlace público UUID en carnet web y móvil | PASA |
| M6-07a | QR web abre perfil público sin sesión | PASA |
| M6-07b | QR móvil abre perfil público sin sesión | PASA |
| M6-09 | Consentimientos desactivados: datos y acciones ocultos según corresponda | PASA |
| M6-10 | Consentimientos reactivados desde web: perfil refleja cambios al actualizar | PASA |
| M6-11a | Llamada abre marcador con número correcto | PASA |
| M6-11b | WhatsApp abre chat con mensaje preparado sin enviarlo | PASA |
| M6-13 | GPS denegado: mensaje comprensible y contacto sigue disponible | PASA |

### 6.13 Regresión final — revisión PR #23

Resultados manuales reportados por la responsable: 8/8, sin observaciones.

| ID | Comprobación | Resultado |
|---|---|---|
| M6-01a | Registrar nuevo tutor e iniciar sesión | PASA |
| M6-01b | Cerrar y abrir aplicación conservando sesión | PASA |
| M6-01c | Cambiar contraseña; la anterior deja de funcionar | PASA |
| M6-01d | Logout sin conservar información privada del tutor anterior | PASA |
| M6-08a | QR externo o ajeno a PetPass rechazado | PASA |
| M6-08b | QR antiguo numérico o UUID inexistente no permite acceso privado (subcaso agrupado) | PASA |
| M6-19 | Dos alertas de pérdida: resolver una mantiene perdido; resolver/eliminar restante devuelve estado normal | PASA |
| M6-26 | Compartir alerta abre menú nativo sin envío automático | PASA |

No se registran como comprobados escenarios adicionales que no fueron desglosados en estos reportes. Las credenciales de prueba pueden haber cambiado durante la regresión; no se incluyen en el repositorio.

## 7. Incidencias, limitaciones y seguimiento

- GPS: el mapa nativo funciona; el perfil web en HTTP LAN inicialmente no obtuvo ubicación. La prueba de Chrome tratando exclusivamente el origen local como seguro permitió completar 6/6 controles. Esto respalda el diagnóstico de restricción de contexto seguro. Restablecer el flag a Default y quitar el origen si aún no se hizo. No usar la excepción en producción. Repetir en HTTPS real en Parte 7, con permisos normales y sin enviar mensajes a terceros.
- Auditoría npm: advisories GHSA-g3hv-75wg-m249 y GHSA-c859-jr93-m5j4 en `minimatch`, cadena transitiva `@expo/fingerprint` / `expo`. Npm propone `npm audit fix --force` con Expo 52.0.49, cambio incompatible. Se conserva SDK 58; riesgo registrado y pendiente de actualización compatible. No se afirma ausencia de vulnerabilidades.
- Exportación PNG temporal: no guardado automático ni PDF móvil. Compartir enlace permanece disponible. PDF desde la web.
- Sincronización cruzada: actualización manual en móvil y recarga web; sin WebSockets ni garantía de actualización en tiempo real.
- APK final y dominios HTTPS: pendientes de Parte 7. No se ha sustituido EC4 ni generado APK nueva desde esta parte.
- QA: los dos bloques prioritarios adicionales están aprobados según reporte manual. La matriz conserva subcasos parciales; revisar especialmente vista pública nativa sin consentimiento, variantes individuales de QR inválido, manejo de contacto sin app y revocación de otras sesiones si forman parte del criterio P0 de integración. Registrar P1 no individualizados. I-02 comprueba ambas plataformas contra la misma API y BD, aislamiento entre tutores, sincronización y regresión. No marcar casos como PASA sin evidencia.

## 8. Entrega y control de versiones

1. El commit de implementación `e84f27e` fue creado y publicado sin force. La rama remota coincidía con el SHA local; main EC4 e integration/ecm I-01 permanecían en las referencias de la sección 1 al último control.
2. PR #23 reportado creado. Confirmar en GitHub base `integration/ecm`, compare `feat/ecm-mobile-enhancements`, ausencia de conflictos y revisión por Soledad o Daniel según guía V1.1.
3. Incorporar esta revisión exclusivamente en `docs/ecm/PARTE6_MOVIL_ENHANCEMENTS.md`, verificar `git diff --cached --check`, crear commit documental y subir a la misma rama. No incluir secretos, bases de datos ni dist.
4. Revisar los criterios P0 y resolver cualquier evidencia indispensable aún pendiente antes de aprobar el merge. Si falla un P0, detener el merge. Con revisión favorable, usar Create a merge commit; no eliminar la rama. Los P1 no individualizados quedan registrados para seguimiento.
5. Después del merge, actualizar integración con `git pull --ff-only`, comprobar SHA y árbol limpio y conservar main EC4. Registrar SHA real del merge en I-02 o actualización documental posterior. No publicar a main antes de I-02 y Parte 7.

**Cierre al corte:** implementación y push terminados, PR #23 creado, 80/80 comprobaciones acumuladas aprobadas (manuales y HTTP, con posibles solapamientos con la matriz original). Actualización documental y revisión del PR pendientes de incorporación; merge aún no efectuado. La APK oficial, publicación y validación HTTPS quedan para Parte 7.
