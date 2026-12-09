# PETPASS ECM — Parte 7

# QA de APK Android — Soledad Vásquez

## 1. Información general

| Campo | Valor |
|---|---|
| Proyecto | PetPass La Paz |
| Entrega | ECM |
| Responsable | Soledad Vásquez |
| Fecha | 09/12/2026 |
| Versión | 1.1.0 |
| versionCode | 2 |
| Entorno | Producción HTTPS |

## 2. Objetivo

Validar la aplicación Android instalada en
dispositivos reales, utilizando la API pública
de producción, sin depender de Expo Go ni de
un entorno local de desarrollo.

## 3. Referencia del artefacto

Commit compilado:

20004e97b88f79c64c0d009b62a16882d5e6b28c

EAS Build ID:

ed2aa827-a97f-4f01-9c6f-5616110582e4

Perfil: preview.

Estado de compilación reportado: finished.

- [APK oficial](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- [EAS Build](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4).

## 4. Dispositivo utilizados

| Dispositivo | Marca y modelo | Android | One UI | Red | Instalación |
|---|---|---|---|---|---|
| A | Samsung Galaxy A56 5G (SM-A566E/DS) | 16 | 8.5 | Wi-Fi y datos móviles | Por confirmar si fue nueva o actualización |
| B | Pendiente de validación | Pendiente | Pendiente | Pendiente | Pendiente |

### Información adicional del dispositivo A

- Marca: Samsung.
- Modelo: Galaxy A56 5G.
- Código de modelo: SM-A566E/DS.
- Sistema operativo: Android 16.
- Versión de One UI: 8.5.
- Parche de seguridad: 5 de septiembre de 2026.
- Fecha de QA: 9 de diciembre de 2026.
- Versión evaluada de PetPass: 1.1.0.
- versionCode: 2.
- Entorno: producción HTTPS.
- API: https://petpass-la-paz-api.onrender.com

La validación funcional se realizó mediante la APK
instalada en el dispositivo A, sin depender de
Expo Go, Metro ni servidores locales.

Se reportó funcionamiento mediante Wi-Fi y datos
móviles.

La validación en un segundo dispositivo Android
queda pendiente de ejecución y documentación.

Por privacidad, no se incluyen números de serie,
IMEI ni otros identificadores únicos del dispositivo.

## 5. Metodología

Se utilizó la aplicación instalada para realizar
pruebas funcionales contra la API de producción.

La cuenta Demo se utilizó para comprobar
el acceso al sistema.

Para las operaciones de escritura se utilizaron
recursos de prueba autorizados.

Se incluyeron flujos de:

- Autenticación.
- Gestión de mascotas.
- Cámara y galería.
- Carnet digital.
- Códigos QR.
- Privacidad.
- Historial médico.
- Alertas.
- Mapa y GPS.
- Integración web/móvil.
- Persistencia de sesión.
- Conectividad móvil.
- Segundo dispositivo Android.

## 6. Resultado reportado

| Bloque | Casos | PASA reportado |
|---|---:|---:|
| QA APK instalada | 17 | 17 |
| Servicios públicos | 5 | 5 |

No se reportaron fallos funcionales en la
matriz final presentada por la responsable.

La matriz oficial A01-A17 y S01-S05 se encuentra en:

[PRUEBAS.md oficial — Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).

No se duplica la matriz completa en este documento
para evitar inconsistencias entre repositorios.

## 7. Alcance funcional

Se reportó la aprobación de los flujos de
instalación, identidad visual, login, mascotas,
gestión de fotografías, carnet PNG, escáner QR,
privacidad, contacto autorizado, historial,
alertas, mapa, integración con web y sesión.

También se reportó funcionamiento con datos
móviles y validación en un segundo Android.

El resultado debe acompañarse de los respaldos
disponibles de cada prueba.

## 8. Servicios públicos

API:
https://petpass-la-paz-api.onrender.com

Web:
https://petpass-la-paz-web.onrender.com

Comprobaciones independientes en PowerShell:

- S01: HTTP 200, status ok.
- S02: HTTP 401 sin token.

Fecha y hora de S01:
09/12/2026, 09:52:32.

S03 y S04 reportadas como aprobadas.

S05 reportada como aprobada funcionalmente;
detalle HTTP pendiente de documentar.

## 9. Evidencias

Las referencias individuales de capturas,
archivos y registros de ejecución deben
consolidarse en la matriz oficial.

No se afirma la existencia de archivos de
evidencia que no se hayan incorporado.

Datos pendientes:

- Modelo y Android del dispositivo A.
- Modelo y Android del dispositivo B.
- Red utilizada por cada dispositivo.
- Tipo de instalación.
- Referencias de evidencia.

Las capturas deben excluir credenciales,
tokens, números personales, ubicaciones
precisas y datos de terceros.

## 10. Limitaciones

- La producción utiliza almacenamiento SQLite
  efímero en Render Free.
- Los datos pueden perderse por reemplazo
  o reinicio de instancia.
- La sincronización se realiza por reconsulta.
- La recuperación por correo no dispone de
  proveedor de envío.
- La auditoría previa reportó 3 vulnerabilidades
  moderadas en dependencias transitivas de Expo.

Referencias de auditoría:

- GHSA-g3hv-75wg-m249.
- GHSA-c859-jr93-m5j4.

No modificar dependencias ni ejecutar
npm audit fix --force durante el cierre.

La configuración permite HTTP local para
desarrollo y HTTPS para producción.

## 11. Control de versión

El QA corresponde al commit:

20004e97b88f79c64c0d009b62a16882d5e6b28c

Rama documental:

docs/ecm-cierre-final

Tag objetivo:

v1.1.0

El tag debe crearse o verificarse sobre el
commit compilado tras la aprobación del equipo.

No se requiere una nueva compilación para
los cambios documentales.

## 12. Conclusión

La aplicación Android ECM presenta un resultado
funcional reportado de 17/17 pruebas aprobadas.

Los servicios públicos presentan un resultado
reportado de 5/5 pruebas aprobadas.

La documentación se prepara para la revisión
final del equipo, manteniendo transparentes
los respaldos pendientes.

Estado:
QA FUNCIONAL REPORTADO COMO APROBADO.
CIERRE DOCUMENTAL SUJETO A REVISIÓN.

## 13. Referencias

- [README móvil](../../README.md).
- [Matriz oficial de pruebas](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).
- [Arquitectura ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/ARQUITECTURA_ECM.md).
- [Cierre final ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/PARTE7_CIERRE_FINAL.md).
