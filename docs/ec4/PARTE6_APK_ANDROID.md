# PETPASS LA PAZ
## EC4 — Parte 6: Generación, instalación y validación del APK Android con EAS Build

**Responsable:** Heidy

**Proyecto:** PetPass La Paz

**Materia:** Taller de Proyectos Interactivos — IMU-324

**Fecha de registro:** 1 de diciembre de 2026

**Repositorio móvil:** `heycamQC/petpass-movil`

**Rama de trabajo:** `chore/ec4-parte6-apk-android-eas`

**Estado:** **APK preview funcional y probado; documentación y cierre de Git pendientes**

> **Alcance:** esta entrega valida un APK de distribución interna para Android. No equivale a una publicación en Google Play ni a una validación de todas las operaciones de escritura de la API. Los resultados «PASA» se limitan a las pruebas efectivamente realizadas.

## 1. Objetivo

Generar un APK instalable de PetPass La Paz mediante Expo Application Services (EAS Build), conectarlo a la API y la web públicas alojadas en Render y comprobar su funcionamiento en un teléfono Android real, sin depender de Expo Go ni de Metro.

## 2. Entorno y configuración

| Elemento | Configuración comprobada |
|---|---|
| Framework | React Native con Expo SDK 58 |
| Proyecto EAS | `@heycam/petpass-movil` |
| Expo project ID | `84f0f5b2-0a99-4602-aa60-ff967af5b61f` |
| Identificador de Android | `com.petpasslapaz.movil` |
| Versión de la aplicación | `1.0.0` |
| Version code | `1` |
| Perfil EAS | `preview` |
| Distribución | `internal` |
| Artefacto Android | APK (`android.buildType: apk`) |
| API pública | `https://petpass-la-paz-api.onrender.com` |
| Web pública | `https://petpass-la-paz-web.onrender.com` |

Se configuraron en el entorno remoto `preview` de EAS las variables **`EXPO_PUBLIC_API_URL`** y **`EXPO_PUBLIC_WEB_URL`**, ambas con las direcciones HTTPS públicas indicadas. EAS confirmó su carga durante las dos compilaciones. En pruebas locales se utilizaron los mismos valores en `.env.local`, archivo no incorporado a Git.

La configuración Android conserva permisos de cámara y ubicación, así como los plugins de `expo-camera`, `expo-image-picker`, `expo-location`, `expo-build-properties` y `@react-native-community/datetimepicker`.

## 3. Preparación de dependencias y compilación JavaScript

- Se ejecutó `npm ci` y se revisaron las alertas de seguridad. `npm audit fix` eliminó la vulnerabilidad crítica identificada, pero quedaron tres avisos moderados asociados a dependencias transitivas; **no** se utilizó `npm audit fix --force` para evitar cambios incompatibles.
- Se ejecutó `npx expo install --fix`, que alineó `expo`, `expo-image` y `expo-location` con las versiones recomendadas.
- `npx expo install --check` indicó que las dependencias estaban actualizadas.
- `npx expo-doctor@latest` devolvió **20/20 checks passed** antes de la primera compilación y después de la corrección Android.
- `npx expo export --platform android` exportó correctamente **1.285 módulos**, **31 recursos** y un bundle Android de aproximadamente **3,1 MB** en `dist/`.

La exportación JavaScript fue satisfactoria, pero por sí sola no garantiza que la aplicación nativa pueda iniciarse.

## 4. Historial de compilaciones EAS

| Intento | Build ID | Commit | Resultado EAS | Resultado en dispositivo |
|---|---|---|---|---|
| 1 | `c0b7ac30-1ec0-4a7c-9dd9-a4897830dec5` | `898f58c` | `finished` | **FALLA:** se cerraba inmediatamente al iniciar |
| 2 | `0d3b4085-a892-41a2-a32f-b61dcb0a4f84` | `1eb4e87` | `finished` | **PASA:** abre y ejecuta las funcionalidades comprobadas |

**Primera compilación:** iniciada el 01/12/2026 a las 05:03:27 y finalizada a las 05:18:56 (hora mostrada por EAS).

Registro: <https://expo.dev/accounts/heycam/projects/petpass-movil/builds/c0b7ac30-1ec0-4a7c-9dd9-a4897830dec5>

**Segunda compilación:** iniciada el 01/12/2026 a las 05:45:15 y finalizada a las 05:56:44 (hora mostrada por EAS).

Registro: <https://expo.dev/accounts/heycam/projects/petpass-movil/builds/0d3b4085-a892-41a2-a32f-b61dcb0a4f84>

APK funcional: <https://expo.dev/artifacts/eas/ZpPOJOUERfEtARgspeJ2dvSj-Yt-nrphyldy21UeSn4.apk>

Ambos builds utilizaron Expo SDK 58, el perfil `preview`, distribución `internal`, versión `1.0.0`, `versionCode: 1` y la Keystore Android remota administrada por EAS. El estado `finished` indica que la compilación terminó; no equivale a una prueba funcional aprobada.

## 5. Incidencia crítica y corrección del inicio

### 5.1. Síntoma

La primera versión se instalaba en Android, pero se cerraba inmediatamente. El sistema mostraba «PetPass continúa fallando».

### 5.2. Diagnóstico con ADB

Se conectó el teléfono por USB con depuración habilitada. `adb devices` confirmó el estado `device` y se capturó el fallo con:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" logcat -d -b crash -v time -t 300
```

El registro contenía:

```text
FATAL EXCEPTION: main
Process: com.petpasslapaz.movil
Unable to get provider androidx.startup.InitializationProvider
Failed to create an instance of class androidx.work.impl.WorkDatabase.canonicalName
```

El error ocurría durante la inicialización nativa de AndroidX Startup/WorkManager, antes de presentar la interfaz de React Native. El diagnóstico indicó como causa probable un problema de conservación de clases/constructores durante la optimización de Android.

### 5.3. Corrección aplicada

Se agregó `extraProguardRules` al plugin `expo-build-properties` de `app.json`, conservando `usesCleartextTraffic`:

```json
[
  "expo-build-properties",
  {
    "android": {
      "usesCleartextTraffic": true,
      "extraProguardRules": "-keep class * extends androidx.room.RoomDatabase { <init>(); }\n-keep class * extends androidx.work.InputMerger { <init>(); }"
    }
  }
]
```

El ajuste se registró en el commit **`1eb4e87`** (`fix(android): preserve Room and WorkManager constructors`). Expo Doctor volvió a mostrar 20/20 comprobaciones aprobadas y se generó el segundo APK.

### 5.4. Verificación

La segunda compilación se instaló sobre la anterior utilizando la misma firma y **PetPass abrió sin cerrarse**. Posteriormente cargó las mascotas y superó las pruebas funcionales descritas abajo. La observación confirma la resolución práctica del fallo de arranque en el teléfono probado; no demuestra compatibilidad universal con todos los dispositivos Android.

## 6. Corrección del flujo de perfil público y QR

Durante la regresión previa en Expo Go se detectó una diferencia: el botón «Ver perfil público» y el escáner QR llevaban a la pantalla interna `PerfilPublico`, mientras que «Enlace QR» abría PetPass Web.

Se unificó el comportamiento:

- `src/screens/QRScannerScreen.js`: valida que el QR corresponda al dominio/ruta configurados de PetPass y abre la URL pública mediante `Linking.openURL()`; permite reintentar la lectura.
- `src/screens/DigitalCardScreen.js`: el botón «Ver perfil público» reutiliza la función que abre el enlace público web.

Se comprobó en Expo Go la lectura de QR válido, la lectura consecutiva de otra mascota, el rechazo de un QR externo y el reintento. En el APK se probaron **dos QR válidos**, ambos con apertura correcta del perfil web.

Estos cambios forman parte del commit **`898f58c`** (`chore(ec4): prepare Android EAS build and fix public QR navigation`).

## 7. Matriz de comprobaciones de EC4 Parte 6

**Criterio de estados:** **PASA** = resultado observado; **FALLA** = problema reproducido; **NO EJECUTADA** = prueba no realizada; **PENDIENTE** = requiere validación adicional. Se identifica la plataforma cuando la prueba no corresponde al APK.

| ID | Prueba | Evidencia / resultado observado | Estado |
|---|---|---|---|
| A6-01 | Dependencias y compatibilidad | `expo install --check` correcto; `expo-doctor` 20/20 | PASA |
| A6-02 | Exportación JavaScript Android | 1.285 módulos, 31 assets, `Exported: dist` | PASA |
| A6-03 | EAS Build `preview` | Segundo build `finished`, APK disponible | PASA |
| A6-04 | Instalación en celular Android | Segunda compilación instalada | PASA |
| A6-05 | Inicio autónomo del APK | Abre desde el ícono, sin Expo Go | PASA |
| A6-06 | Variables HTTPS de `preview` | EAS confirmó carga de API y web públicas | PASA |
| A6-07 | Consulta pública tras arranque de Render | La API inicialmente mostró pantalla de activación; luego respondió JSON | PASA CON OBSERVACIÓN |
| A6-08 | Listado de mascotas en APK | Aparecieron las mascotas tras activarse Render | PASA |
| A6-09 | Carnet digital en APK | Abre y muestra los datos de la mascota | PASA |
| A6-10 | QR visible en el carnet | Se visualiza código QR | PASA |
| A6-11 | Botón «Ver perfil público» en APK | Abre PetPass Web y la mascota correspondiente | PASA |
| A6-12 | Escáner QR en APK | Se escanearon dos QR válidos y ambos redirigieron a la web | PASA |
| A6-13 | Rechazo y reintento de QR inválido | Comprobado en **Expo Go**; no repetido en APK | PASA EN EXPO GO / NO EJECUTADA EN APK |
| A6-14 | Navegación general | Pantallas y regreso comprobados en **Expo Go**; regresión integral no repetida en APK | PASA EN EXPO GO / NO EJECUTADA EN APK |
| A6-15 | Mapa y marcadores en APK | Carga y selección de lugares | PASA |
| A6-16 | Ubicación GPS en APK | Funciona desde la app instalada | PASA |
| A6-17 | Apertura de Google Maps desde APK | Abre el destino seleccionado | PASA |
| A6-18 | Selección de foto de galería en APK | Funciona y muestra vista previa | PASA |
| A6-19 | Captura de foto con cámara en APK | Funciona y muestra vista previa | PASA |
| A6-20 | Apertura del marcador telefónico nativo | `nativeContact.js` implementa `tel:`, pero el flujo actual no ofrece acceso comprobado a esa pantalla | NO VERIFICADA |

**Pruebas no realizadas sobre la API pública compartida:** creación, edición o eliminación de mascotas, alertas u otros registros; no se hicieron escrituras para evitar alterar datos de demostración. Tampoco se documenta como realizada una prueba controlada de pérdida total de conexión o compatibilidad en varios teléfonos.

### Evidencias disponibles

- Salidas de `expo-doctor`, `expo export`, `git status`, `eas build:list` y `adb logcat` revisadas durante el trabajo.
- Dos registros oficiales de compilación EAS enlazados arriba.
- Confirmaciones manuales de funcionamiento en Expo Go y en el APK físico.
- No se afirma que existan capturas o vídeos anexos si todavía no han sido incorporados al repositorio.

## 8. Limitaciones y observaciones

### 8.1. Inicio en frío de Render

La API pública puede tardar al reactivarse tras inactividad. Durante las pruebas del APK, el navegador mostró la pantalla de activación de Render; después respondió JSON y la aplicación cargó mascotas. El cliente contempla un timeout de **90 segundos** para solicitudes GET. Se recomienda informar esta posible demora en la demostración.

### 8.2. Persistencia de datos de demostración

El backend público utiliza SQLite. En un entorno de despliegue con almacenamiento efímero, los datos escritos pueden no persistir tras reinicios o nuevos despliegues. No se asume persistencia garantizada ni se realizan modificaciones destructivas sobre la API compartida.

### 8.3. Contacto telefónico

`src/utils/nativeContact.js` implementa una apertura del marcador mediante `Linking.openURL('tel:...')` cuando una alerta de pérdida activa incluye un teléfono válido. La pantalla `PublicPetProfileScreen.js` contiene el botón, pero la búsqueda de referencias solo encontró el registro de la ruta `PerfilPublico`, sin una navegación activa hacia ella desde los flujos habituales, después de unificar QR y carnet hacia la web.

La prueba sobre el botón «Llamada de emergencia» de **PetPass Web** mostró una pantalla de simulación, **no** el marcador nativo de Android. Se registra como limitación de alcance; **no se presenta la llamada nativa como verificada**.

### 8.4. Ícono visual

El APK instala correctamente, pero muestra el ícono predeterminado de Expo en vez del símbolo oficial de PetPass. Se acordó **posponer el reemplazo de los recursos gráficos** (`icon.png`, `android-icon-foreground.png`, `android-icon-background.png`, `android-icon-monochrome.png`) a una mejora posterior. Esto no bloquea las pruebas funcionales del APK de distribución interna.

### 8.5. Entrega y versionado

La compilación funcional corresponde al commit `1eb4e87`. Hasta el registro de este documento, ambos APK tienen versión `1.0.0` y `versionCode: 1`; en actualizaciones futuras deberá planificarse el incremento de versión/código. El aviso sobre `cli.appVersionSource` no bloqueó esta compilación; es una configuración pendiente para trabajos futuros.

## 9. Control de versiones y archivos relevantes

**Rama:** `chore/ec4-parte6-apk-android-eas`

| Commit | Propósito |
|---|---|
| `898f58c` | Preparación de EAS/Expo y corrección de redirección pública del QR y carnet |
| `1eb4e87` | Reglas ProGuard para conservar constructores de Room/WorkManager |

**Archivos de aplicación incluidos en estos commits:** `app.json`, `package.json`, `package-lock.json`, `src/screens/DigitalCardScreen.js`, `src/screens/QRScannerScreen.js`.

**Documentación de esta fase:** `docs/ec4/PARTE6_APK_ANDROID.md` (este archivo) y actualización pendiente del `README.md`.

**Seguridad del repositorio:** no se incorporan `.env.local`, credenciales de firma de Android, datos privados ni la carpeta generada `dist/`. Los enlaces `EXPO_PUBLIC_*` son de configuración pública, no deben contener secretos.

**Estado de publicación del trabajo:** Pull Request, revisión y merge a `main` **pendientes**. No se afirma que estos pasos ya se hayan ejecutado.

## 10. Pendientes para el cierre formal

- [ ] Confirmar la creación y revisión de este documento dentro del repositorio.
- [ ] Actualizar `README.md` con los pasos de instalación y el enlace a la compilación funcional.
- [ ] Revisar `git diff --check` y registrar la documentación mediante commit.
- [ ] Enviar la rama remota, crear PR, revisar y fusionar a `main` según el flujo del equipo.
- [ ] Registrar como mejoras futuras el ícono oficial y la accesibilidad del contacto telefónico nativo.

## 11. Conclusión

Se generó, instaló y verificó en un teléfono Android real un APK funcional de PetPass La Paz mediante EAS Build con perfil `preview`. La primera compilación falló al iniciar por un error de inicialización nativa relacionado con AndroidX WorkManager; la segunda, con reglas ProGuard de conservación, abrió correctamente. Se comprobaron conectividad pública, mascotas, carnet, perfiles web, lectura de dos códigos QR, mapa/GPS, Google Maps, cámara y galería. Las limitaciones no verificadas —contacto telefónico nativo, imagen de marca y pruebas de escritura— quedan declaradas expresamente y no se presentan como funcionalidades aprobadas.
