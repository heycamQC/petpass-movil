# PETPASS LA PAZ · EC4 — PARTE 7
## APK Android corregida — evidencia técnica de Heidy

**Responsable:** Heidy
**Fecha de compilación y validación inicial:** 01/12/2026
**Materia:** Taller de Proyectos Interactivos (IMU-324)
**Repositorio móvil:** https://github.com/heycamQC/petpass-movil
**Estado del documento:** Evidencia técnica consolidada de EC4 Parte 7. La APK definitiva fue compilada y validada inicialmente por Heidy. Posteriormente, Soledad documentó una regresión manual de 20 casos sobre la misma compilación, con 20 resultados PASA reportados y las limitaciones correspondientes.

## 1. Objetivo

Entregar una aplicación Android instalable de **PetPass La Paz**, con ícono propio, capaz de consultar y modificar datos mediante la API pública de Render sin depender de Expo Go, de la IP privada del laboratorio ni de un servidor local encendido.

## 2. Integración de código y Pull Requests

| Hito | Referencia | Estado |
|---|---|---|
| Base móvil posterior al QA de Soledad | PR #16 · merge `9c40fce` | Integrado |
| Branding Android y respaldo público de API | [PR #17](https://github.com/heycamQC/petpass-movil/pull/17) · commit `16d8196` · merge `bea5d55` | Integrado |
| Corrección de recorte del ícono adaptable | [PR #18](https://github.com/heycamQC/petpass-movil/pull/18) · commit `14e100d` · merge `6f786de` | Integrado |

**Commit exacto del código compilado en la APK corregida:** `6f786de608e3f8b0782533f8ea76e003ef229f28`.

## 3. Configuración Android conservada

| Parámetro | Valor comprobado |
|---|---|
| Nombre | `PetPass La Paz` |
| Paquete Android | `com.petpasslapaz.movil` |
| Versión de aplicación | `1.0.0` |
| Android `versionCode` | `1` |
| Expo SDK | `58.0.0` |
| Proyecto EAS | `@heycam/petpass-movil` |
| `extra.eas.projectId` | `84f0f5b2-0a99-4602-aa60-ff967af5b61f` |
| Perfil | `preview` |
| Ambiente EAS | `preview` |
| Distribución | `internal` |
| Formato Android | `apk` |
| Firma | Keystore remota existente reutilizada |

Se conservaron las reglas `extraProguardRules` para `androidx.room.RoomDatabase` y `androidx.work.InputMerger`, incorporadas tras la incidencia de cierre al iniciar detectada durante la Parte 6. No se modificaron las credenciales Android existentes.

### URLs públicas

- **API:** https://petpass-la-paz-api.onrender.com
- **Salud de la API:** https://petpass-la-paz-api.onrender.com/api/health
- **Web:** https://petpass-la-paz-web.onrender.com
- **Configuración:** EAS `preview` carga `EXPO_PUBLIC_API_URL` y `EXPO_PUBLIC_WEB_URL`. Además, `src/config.js` conserva como respaldo `https://petpass-la-paz-api.onrender.com`.

## 4. Identidad visual de Android

Se utilizaron las imágenes originales preparadas para PetPass, sin sustituir la marca por recursos de Expo.

- `assets/icon.png`: ícono principal con la identidad PetPass.
- `assets/android-icon-foreground.png`: símbolo de PetPass sobre fondo transparente. La segunda versión elimina el texto que se recortaba bajo la máscara del launcher Android.
- `assets/android-icon-background.png`: fondo corporativo azul grisáceo.
- `app.json`: fondo `#90A4C4`; `foregroundImage` y `backgroundImage` apuntan a las imágenes anteriores. Se retiró la referencia al ícono monocromático predeterminado de Expo.

**Comprobaciones técnicas previas:** las tres imágenes están en formato PNG y miden 1024 × 1024 píxeles; en la corrección del foreground se observó alfa 0 en la esquina y alfa 255 en el centro. `npx expo install --check` confirmó dependencias actualizadas, `npx expo-doctor@latest` terminó con 20/20 comprobaciones aprobadas y `npx expo export --platform android` generó el paquete de JavaScript correctamente.

## 5. Compilación EAS de referencia

### APK corregida — recomendada para instalación y QA final

| Campo | Valor |
|---|---|
| Build ID | `4d17b998-27ee-4466-bf6c-feb1e1137ee4` |
| Estado | `finished` |
| Plataforma | Android |
| Perfil | `preview` |
| Versión | `1.0.0` |
| Commit completo | `6f786de608e3f8b0782533f8ea76e003ef229f28` |
| Inicio EAS | 01/12/2026, 22:38:20, según registro de EAS |
| Finalización EAS | 01/12/2026, 22:46:59, según registro de EAS |
| [Detalles y logs del build](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/4d17b998-27ee-4466-bf6c-feb1e1137ee4) | Registro oficial de EAS |
| [Descarga directa de APK](https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk) | Artefacto de instalación |

### APK anterior — respaldo histórico

- Build ID: `bf88e937-9efe-4d40-ae39-ed8da4da00be`.
- Commit: `bea5d55f70be7a81c8410debee9553c717114929`.
- Estado EAS: `finished`.
- [Registro en Expo](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/bf88e937-9efe-4d40-ae39-ed8da4da00be).
- Se utilizó para las primeras pruebas funcionales amplias. El ícono adaptable mostraba texto interior recortado, posteriormente corregido en el build `4d17b998`.

**Importante:** la compilación finalizada no implica que todas las pruebas estén aprobadas automáticamente; los resultados siguientes distinguen qué versión se verificó.

## 6. Pruebas observadas en Android físico

**Leyenda:** `PASA` = resultado reportado por Heidy durante la prueba; `PENDIENTE EN APK CORREGIDA` = resultado que no se volvió a confirmar explícitamente en el build `4d17b998`.

### 6.1 Verificación reportada de la APK corregida `4d17b998`

| ID | Caso | Resultado esperado | Resultado observado por Heidy | Estado |
|---|---|---|---|---|
| H7-01 | Instalar y abrir la APK corregida | App abre como PetPass La Paz sin cierre inmediato | Reportó que la nueva APK abre normalmente | PASA |
| H7-02 | Ícono adaptable actualizado | Símbolo propio sin texto recortado | Reportó que el ícono ya se ve bien | PASA |
| H7-03 | Carga y navegación inicial | Interfaz responde normalmente | Reportó que la app carga normalmente | PASA (revisión inicial) |
| H7-04 | Conexión con datos móviles en APK corregida | Mascotas accesibles sin Wi-Fi | No se registró una nueva prueba explícita identificada con este Build ID | PENDIENTE EN APK CORREGIDA |
| H7-05 | Crear mascota en APK corregida y verla en Web | Registro visible en ambos clientes | No se registró una nueva prueba explícita identificada con este Build ID | PENDIENTE EN APK CORREGIDA |
| H7-06 | QR, GPS, cámara y galería en APK corregida | Funciones nativas operativas | No se registró repetición explícita en este Build ID | PENDIENTE EN APK CORREGIDA |


### Actualización posterior — Regresión final del equipo

Los estados `PENDIENTE EN APK CORREGIDA` de H7-04,
H7-05 y H7-06 reflejan las pruebas que Heidy no había
repetido personalmente al redactar la evidencia inicial.

Posteriormente, Soledad ejecutó y documentó una
regresión funcional de 20 casos sobre la APK definitiva,
Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.

Los resultados registrados fueron:

- **Conectividad mediante datos móviles:** SA-02, PASA.
- **Integración APK → API → Web:** SA-20, PASA reportado.
- **QR y perfiles públicos:** SA-06 a SA-10, PASA.
- **Mapa, GPS, cámara y galería:** SA-11 a SA-16, PASA.
- **Recuperación de conexión:** SA-17, PASA.

**Resumen:** 20 casos ejecutados y 20 resultados PASA
reportados por Soledad. SA-19 corresponde a la revisión
del control de contacto y no acredita una llamada
telefónica real.

Estos resultados complementan las verificaciones
iniciales de Heidy; no modifican retroactivamente
la autoría ni los estados de sus pruebas originales.

**Evidencia:** [Informe final de QA móvil de Soledad](PARTE7_QA_MOVIL_SOLEDAD.md).

### 6.2 Pruebas reportadas en la APK anterior `bf88e937`

| ID | Flujo probado | Resultado observado | Estado |
|---|---|---|---|
| H7-A01 | Instalar, abrir y navegar | App abrió y permitió ir al inicio | PASA |
| H7-A02 | Consultar mascotas con Wi-Fi apagado y datos móviles activos | Las mascotas cargaron desde Render | PASA |
| H7-A03 | Registrar mascota ficticia desde APK y comprobarla en Web | La mascota apareció en ambos clientes | PASA |
| H7-A04 | QR del carnet y perfil público | El QR abrió el perfil público web de la mascota | PASA |
| H7-A05 | Mapa y lugares | Mostró lugares e información | PASA |
| H7-A06 | GPS y Google Maps | Ubicación y apertura externa funcionaron | PASA |
| H7-A07 | Cámara y galería | Permitieron obtener o elegir fotografía | PASA |
| H7-A08 | Guardar foto y visualizar en Web | La foto persistió y se mostró en la Web | PASA |

**Comportamiento esperado sin Internet:** si están desactivados tanto Wi-Fi como datos móviles, la app no puede consultar la API de Render; esto no equivale a un fallo de acceso por IP privada. Las verificaciones EC4 deben realizarse con Internet disponible mediante datos móviles, sin depender de Metro o de la laptop.

## 7. Incidencias y limitaciones conocidas

1. **Cierre de una APK anterior a la Parte 7:** se documentó y corrigió durante la Parte 6 mediante reglas ProGuard de Room/WorkManager. Las compilaciones posteriores mantuvieron dichas reglas.
2. **Ícono con texto recortado en build `bf88e937`:** corregido con el foreground sin texto en PR #18; Heidy confirmó su visualización correcta en build `4d17b998`.
3. **Sin conexión a Internet:** la consulta remota de datos no es posible cuando el teléfono no tiene conectividad. No se ofrece un modo offline de sincronización.
4. **Llamada al tutor:** el helper de llamada nativa existe, pero el flujo QR habitual abre el perfil público web, donde la llamada está documentada como simulada; **no se presenta como llamada real comprobada**.
5. **Cambio de fotografía en edición:** la selección de fotografía funciona al registrar una mascota; la edición posterior de la fotografía desde `EditPetScreen` sigue documentada como limitación.
6. **Autenticación:** las pantallas de cuenta/login no representan un sistema de autenticación real contra backend; no se declara lo contrario.
7. **Persistencia de demo:** la API utiliza SQLite en un servicio de Render; no se garantiza persistencia permanente ante reconstrucciones o reinicios del entorno que repongan su base.

No se afirma distribución mediante Google Play Store ni auditoría de seguridad de producción.

## 8. Procedimiento de instalación para evaluación

1. Abrir en Android el enlace de descarga de la APK corregida indicado en la sección 5.
2. Descargar e instalar el archivo `.apk`. Si Android lo solicita, autorizar temporalmente instalaciones de esa fuente.
3. Abrir **PetPass La Paz** desde el ícono del launcher (no desde Expo Go).
4. Desactivar Wi-Fi y mantener activos los datos móviles con Internet.
5. Comprobar Inicio → Mis mascotas y el carnet digital; verificar en la Web una mascota de prueba creada en el móvil.
6. Utilizar exclusivamente datos ficticios; evitar información personal o médica real.

Si Render estaba inactivo, comprobar antes `https://petpass-la-paz-api.onrender.com/api/health` y repetir la consulta.

## 9. Estado final de las evidencias

- [x] Ícono oficial y nombre PetPass La Paz
  visualizados correctamente en el launcher Android.
  Verificación realizada por Heidy. Captura conservada
  como evidencia externa al documento.

- [x] APK definitiva instalada y abierta correctamente,
  con consulta de mascotas mediante datos móviles.
  Funcionamiento comprobado y captura conservada
  como evidencia externa al documento.

- [x] Integración APK → API → Web comprobada mediante
  el registro y consulta de una mascota ficticia.
  Resultado PASA documentado en la prueba SA-20 de Soledad
  y en las pruebas públicas del equipo.

- [x] Regresión funcional final de Soledad sobre el
  Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.
  Resultado reportado: 20 casos PASA de 20.

- [x] PR documental de Heidy #19 integrado en `main`.
  https://github.com/heycamQC/petpass-movil/pull/19

- [x] Tag Git `v1.0.0` publicado en `origin`.
  Apunta al commit
  `6f786de608e3f8b0782533f8ea76e003ef229f28`.

## 10. Traspaso al equipo

**Soledad — QA Android final:** completó la regresión
manual de la APK definitiva, Build ID `4d17b998`,
y documentó 20 resultados PASA de 20 casos.
Su informe se encuentra en
`docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md`.

**Daniel — pruebas públicas integradas:** actualizó
`PRUEBAS.md` del repositorio Web/API con doce casos
de ejecución pública EC4. Su cierre fue integrado
mediante el PR #82.

**Heidy — APK definitiva y versionado:** registró
la compilación final, los recursos Android y la
configuración EAS. El PR documental #19 fue integrado
en `main` y el tag móvil `v1.0.0` fue verificado
contra el commit utilizado para construir la APK.

## 11. Estado de cierre

- **APK definitiva compilada:** CONFIRMADO.
  Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`.
- **Commit de compilación:** CONFIRMADO.
  `6f786de608e3f8b0782533f8ea76e003ef229f28`.
- **Nombre e ícono propios:** PASA, según
  validación inicial de Heidy.
- **Instalación y apertura Android:** PASA,
  según las pruebas documentadas.
- **Regresión final del equipo:** 20/20 casos
  PASA reportados por Soledad sobre la APK definitiva.
- **Integración APK → API → Web:** PASA reportado
  en el informe de QA y en las pruebas públicas.
- **PR documental de Heidy #19:** MERGED.
- **Tag móvil `v1.0.0`:** PUBLICADO Y VERIFICADO.
  Coincide con el commit de la compilación.
- **Limitaciones conocidas:** llamada real desde
  el perfil público web no acreditada; cambio de
  fotografía en edición no implementado; SQLite
  sin persistencia permanente garantizada en
  el alojamiento gratuito.

**Conclusión:** la entrega técnica Android de
EC4 Parte 7 se encuentra completada y documentada,
con las limitaciones identificadas y sin afirmar
funcionalidades que no fueron verificadas.
