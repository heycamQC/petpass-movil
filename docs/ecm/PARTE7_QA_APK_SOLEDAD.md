# PETPASS ECM — Parte 7

# QA de APK Android — Soledad Vásquez

## 1. Información general

| Campo | Valor |
|---|---|
| Proyecto | PetPass La Paz |
| Asignatura | IMU-324 |
| Entrega | ECM |
| Responsable | Soledad Vásquez |
| Ejecución complementaria | Soledad Viscarra |
| Fecha | 09/12/2026 |
| Versión | 1.1.0 |
| versionCode | 2 |
| Entorno | Producción HTTPS |

## 2. Objetivo

Validar la APK Android instalada en dos
dispositivos físicos utilizando la API pública
de producción.

Comprobar la independencia respecto de Expo Go,
Metro y servidores locales.

Documentar los resultados, características de
los dispositivos, evidencias y limitaciones
del QA final.

La matriz oficial se mantiene en PRUEBAS.md
del repositorio Web/API.

## 3. Referencia del artefacto

| Campo | Valor |
|---|---|
| Proyecto Expo | @heycam/petpass-movil |
| Versión | 1.1.0 |
| versionCode | 2 |
| Expo SDK | 58 |
| Perfil | preview |
| Distribución | internal |
| Package | com.petpasslapaz.movil |
| Estado EAS reportado | finished |
| Build ID | ed2aa827-a97f-4f01-9c6f-5616110582e4 |
| Fingerprint | d738e4ba52a0572045191ebc4b90f256d675fb5b |

Commit compilado:

20004e97b88f79c64c0d009b62a16882d5e6b28c.

- [APK oficial](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- [EAS Build](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4).

Se conserva el mismo artefacto compilado.

Los cambios posteriores de documentación no
requieren una nueva APK.

## 4. Dispositivos utilizados

| Dato | Dispositivo A | Dispositivo B |
|---|---|---|
| Ejecutor | Soledad Vásquez | Soledad Viscarra |
| Marca y modelo | Samsung Galaxy A56 5G | HONOR BRP-NX3 |
| Código de modelo | SM-A566E/DS | BRP-NX3 |
| Sistema operativo | Android 16 | Android 16 |
| Interfaz | One UI 8.5 | MagicOS 10.0 |
| Parche de seguridad | 05/09/2026 | 01/11/2026 |
| Fecha QA | 09/12/2026 | 09/12/2026 |
| Hora QA | No registrada | No registrada |
| Red | Wi-Fi y datos móviles | Wi-Fi |
| Instalación | Nueva | Nueva |
| APK evaluada | 1.1.0 | 1.1.0 |
| versionCode según EAS | 2 | 2 |
| Evidencia | Capturas de información del sistema | Capturas de información del sistema |
| Resultado reportado | PASA | PASA |

La validación se realizó mediante dos
instalaciones nuevas de la APK oficial.

El dispositivo A fue evaluado mediante Wi-Fi
y datos móviles.

El dispositivo B fue evaluado mediante Wi-Fi.

Se cumple según reporte el requisito de
conectividad mediante datos móviles en al
menos uno de los dos dispositivos.

Los modelos y versiones de Android fueron
identificados mediante capturas del sistema.

No se incluyen IMEI, números de serie ni otros
identificadores únicos de los dispositivos.

## 5. Metodología

La validación inicial se realizó en el
Samsung Galaxy A56 5G.

Se ejecutaron pruebas de instalación, inicio
de sesión, gestión de mascotas, fotografías,
carnet digital, historial médico, alertas,
mapa, QR y conectividad.

La cuenta Demo se utilizó para comprobar
el acceso inicial al sistema.

Las operaciones de escritura se realizaron
sobre recursos autorizados de prueba.

Posteriormente se efectuó una validación
complementaria en el HONOR BRP-NX3.

Se reportó la creación de una cuenta, registro
de mascota, reporte de pérdida, acceso mediante
QR, historial médico y acciones de contacto.

El flujo de contacto se comprobó sin necesidad
de realizar comunicaciones reales a terceros.

También se validaron mapa, GPS, persistencia
de sesión, cierre de sesión y sincronización
entre la web y el segundo Android.

Los resultados anteriores corresponden al
reporte funcional de la ejecución.

Las pruebas de Expo Go se conservan como
antecedentes y no sustituyen el QA de APK.

## 6. Resultado reportado

| Bloque | Total | PASA | FALLA | PARCIAL | LIMITACIÓN | PENDIENTE |
|---|---:|---:|---:|---:|---:|---:|
| APK Android | 17 | 17 | 0 | 0 | 0 | 0 |
| Servicios públicos | 5 | 4 | 0 | 1 | 0 | 0 |
| Total | 22 | 21 | 0 | 1 | 0 | 0 |

Resultado funcional APK: 17/17 reportado.

El segundo Android fue validado mediante A17.

S05 presenta comprobaciones ejecutadas
satisfactorias, con alcance pendiente de
aceptación respecto a autorización de escritura.

La matriz oficial A01-A17 y S01-S05 se encuentra en:

[PRUEBAS.md — Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).

No se duplica la matriz completa en el
repositorio móvil.

## 7. Alcance funcional

### 7.1. Validación inicial A01-A16

Se conservan los resultados reportados de:

- Instalación y apertura independiente.
- Identidad visual.
- Inicio de sesión.
- Consulta y gestión de mascotas.
- Cámara y galería.
- Carnet digital y exportación PNG.
- Escaneo QR.
- Perfil público y privacidad.
- Acciones de contacto autorizado.
- Historial médico.
- Alertas y estado de pérdida.
- Mapa y GPS.
- Integración web/móvil.
- Persistencia y cierre de sesión.
- Conectividad mediante datos móviles.

Las comprobaciones históricas sin evidencia
individual se identifican como resultados
funcionales reportados.

### 7.2. Validación complementaria A17

Dispositivo: HONOR BRP-NX3.

Android: 16.

MagicOS: 10.0.

Ejecutor: Soledad Viscarra.

Consolidación: Soledad Vásquez.

Fecha: 09/12/2026.

Red: Wi-Fi.

Instalación: nueva.

| ID | Comprobación | Resultado reportado |
|---|---|---|
| B1 | APK oficial instalada y versión 1.1.0 comprobada | PASA |
| B2 | Apertura sin Expo Go, Metro ni servidor local | PASA |
| B3 | Login correcto y red registrada | PASA |
| B4 | Consulta de mascotas e historial médico | PASA |
| B5 | Carnet y QR que abre perfil HTTPS correcto | PASA |
| B6 | Mapa, GPS, alertas, persistencia y cierre de sesión | PASA |
| B7 | Sincronización entre web y segundo Android | PASA |

Resultado A17: PASA reportado.

Las siete subcomprobaciones forman parte de
A17 y no incrementan el número de casos de
la matriz oficial.

## 8. Servicios públicos

API:

https://petpass-la-paz-api.onrender.com

Web:

https://petpass-la-paz-web.onrender.com

### 8.1. Resultados de disponibilidad y protección

- S01: HTTP 200, status ok.
- S02: HTTP 401 sin token.
- S03: login, PDF y QR reportados como PASA.
- S04: GPS HTTPS reportado como PASA.

Evidencia S01:

09/12/2026, 09:52:32.

Revalidación de health:

09/12/2026, 22:30:24.

### 8.2. S05 — Aislamiento entre cuentas

Responsable de comprobación HTTP:
Soledad Vásquez.

Herramienta: Windows PowerShell.

Recurso temporal QA: QA-A-Coco.

Se confirmaron dos sesiones independientes.

| Comprobación | Resultado observado |
|---|---|
| Sesiones independientes | OK |
| Listado ajeno contiene mascota QA | False |
| Consulta propia | HTTP 200 |
| Consulta ajena | HTTP 404 |
| Alerta comunitaria visible | True |
| Propietario puede editar | True |
| Otra cuenta puede editar | False |

La consulta privada ajena se rechazó
correctamente mediante HTTP 404.

La alerta pública permaneció visible y
canEdit=false para la otra cuenta.

Se ejecutaron solicitudes de cierre de sesión
en ambas sesiones temporales, sin errores
visibles en la salida compartida.

Fecha y hora del cierre:

09/12/2026, 23:52:06.

### 8.3. Alcance S05

Las comprobaciones ejecutadas fueron
satisfactorias.

No se ejecutó un PUT ajeno contra la alerta
temporal.

No se afirma haber comprobado el rechazo
HTTP de escritura.

Debe confirmarse si ambas sesiones finales
fueron exclusivamente de QA o si se
reutilizó una cuenta Demo.

Clasificación conservadora:

PARCIAL de alcance, pendiente de aceptación
formal por el equipo.

Consultar el registro textual completo en
la sección 8 de PRUEBAS.md.

## 9. Evidencias

Se dispone de información técnica de:

- Samsung Galaxy A56 5G.
- HONOR BRP-NX3.

Ambos dispositivos utilizan Android 16.

Las capturas de información del sistema fueron
compartidas durante la preparación del cierre.

Las siete subcomprobaciones de A17 se
encuentran respaldadas por el reporte escrito
de resultados.

Las evidencias HTTP de S01, S02 y S05
se consolidan en PRUEBAS.md.

### Referencias al índice oficial

| Evidencia | Contenido |
|---|---|
| E01 | Reporte funcional A01-A16 |
| E02 | Información técnica de los dispositivos |
| E03 | Registro de B1-B7 |
| E04 | Health y revalidación |
| E05 | HTTP 401 sin token |
| E06 | Reporte S03 |
| E07 | Reporte S04 |
| E08 | Aislamiento y permisos S05 |
| E09 | Cierre de sesiones S05 |

Estas referencias corresponden al índice
documental de PRUEBAS.md.

No representan rutas de archivos no incorporados.

Cuando no se conserva una captura individual,
se identifica la fuente como reporte funcional.

Los respaldos adicionales deberán revisarse
antes de adjuntarlos a GitHub.

### Privacidad

No publicar:

- IMEI o números de serie.
- Contraseñas.
- Tokens.
- Correos personales.
- Teléfonos.
- Ubicaciones precisas.
- Información de terceros.
- Archivos de base de datos o sesión.

## 10. Limitaciones

### Producción

- SQLite utiliza almacenamiento efímero en Render Free.
- Los datos y sesiones pueden perderse por reinicios
  o reemplazos de instancia.
- Los UUID de recursos semilla pueden cambiar.
- El servicio puede presentar arranques en frío.
- La recuperación por correo no dispone de proveedor.
- La sincronización se realiza por reconsulta.

### Android

La auditoría previa reportó tres vulnerabilidades
moderadas en dependencias transitivas:

Expo -> @expo/fingerprint -> minimatch.

Referencias:

- GHSA-g3hv-75wg-m249.
- GHSA-c859-jr93-m5j4.

No se afirma que la auditoría esté limpia ni
que exista una explotación observada.

No ejecutar npm audit fix --force durante el cierre.

La configuración permite HTTP local para
desarrollo y HTTPS para producción.

### Alcance del QA

- Algunas pruebas históricas no conservan
  evidencia individual.
- S05 no incluye un PUT ajeno ejecutado.
- La aceptación del alcance corresponde
  al equipo.

## 11. Control de versión

### Producto Android evaluado

20004e97b88f79c64c0d009b62a16882d5e6b28c.

### Documentación inicial

Commit:

a1c44260f5839d37e4d4148075ca054b2fcc98fa.

Pull Request:

https://github.com/heycamQC/petpass-movil/pull/26.

Estado: integrado según revisión del equipo.

### Main de partida

da2c9f4c99ce67c7e76c7bc415d539c9ecdd08ce.

### Rama de correcciones

docs/ecm-correcciones-finales.

### Diferencias iniciales verificadas

```text
M README.md
A docs/ecm/PARTE7_QA_APK_SOLEDAD.md
```

La comparación se realizó respecto a 20004e9.

Los cambios corresponden al cierre documental
inicial y no al producto compilado.

### Tag y Release

Tag objetivo: v1.1.0.

Estado: pendiente de creación o verificación,
tras la aprobación del equipo.

El tag debe corresponder al commit compilado,
no al merge documental posterior.

[Consultar tags](https://github.com/heycamQC/petpass-movil/tags).

[Consultar Releases](https://github.com/heycamQC/petpass-movil/releases).

No se requiere una nueva compilación para
los cambios documentales.

## 12. Conclusión

PetPass ECM cuenta con una APK Android v1.1.0
validada funcionalmente en dos dispositivos
Android físicos.

El resultado reportado de QA APK es 17/17.

La validación del segundo dispositivo mediante
A17 incluye siete subcomprobaciones satisfactorias.

Los servicios públicos presentan cuatro casos
PASA y un caso parcial de alcance.

S05 cuenta con comprobaciones HTTP de aislamiento
y permisos satisfactorias, sin prueba ejecutada
de escritura ajena.

No se reportaron fallos funcionales en las
comprobaciones de la matriz final.

La documentación se prepara para revisión
de Heidy y aceptación del equipo.

Estado:

QA APK FUNCIONAL REPORTADO COMO APROBADO.

CIERRE DOCUMENTAL SUJETO A REVISIÓN.

## 13. Referencias

- [README móvil](../../README.md).
- [Matriz oficial de pruebas](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).
- [Arquitectura ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/ARQUITECTURA_ECM.md).
- [Cierre final ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/PARTE7_CIERRE_FINAL.md).
- [APK oficial](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- Guía de correcciones y cierre definitivo del 09/12/2026.
- Registros QA y PowerShell del 09/12/2026.
