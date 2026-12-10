# PetPass La Paz — Android ECM v1.1.0

![Version](https://img.shields.io/badge/version-1.1.0-aaa648)
![Android](https://img.shields.io/badge/platform-Android-3ddc84)
![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020)

**Proyecto académico — Taller de Proyectos Interactivos (IMU-324).**

**APK oficial vigente: v1.1.0 / versionCode 2.**

PetPass Android corresponde a la etapa ECM,
desarrollada después de EC4 para fortalecer
el producto presentado en el Hito 5.

## Descarga y acceso

- [Descargar APK Android v1.1.0](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk).
- [Consultar EAS Build](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4).
- [Release Android v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0).
- [Release Web/API v1.1.0](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/releases/tag/v1.1.0).
- [Abrir PetPass Web](https://petpass-la-paz-web.onrender.com).
- [Consultar estado API](https://petpass-la-paz-api.onrender.com/api/health).
- [Repositorio Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass).
- [Matriz oficial de pruebas](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).

La APK funciona de manera independiente
y no necesita Expo Go, Metro ni servidores
locales para acceder a producción.

## 1. Descripción

PetPass Móvil es la aplicación Android del
proyecto PetPass La Paz.

Permite gestionar mascotas, consultar carnets
digitales, acceder al historial médico, publicar
alertas comunitarias y consultar lugares
relacionados con el bienestar animal.

La aplicación comparte la API REST y la base
de datos con PetPass Web.

## 2. Problema y público objetivo

La aplicación está orientada a tutores de mascotas
que necesitan organizar información de sus
animales y utilizar mecanismos digitales de
identificación, cuidado y comunicación.

PetPass facilita el acceso móvil a los
recursos del sistema mediante una experiencia
adaptada a dispositivos Android.

El proyecto corresponde a un producto académico.
Las demostraciones deben utilizar datos ficticios.

## 3. Funcionalidades ECM

| Módulo | Funcionalidad |
|---|---|
| Autenticación | Registro, login, sesión y logout |
| Mascotas | Consulta y gestión de recursos propios |
| Cámara | Captura de fotografías |
| Galería | Selección de imágenes |
| Carnet | Identificación digital de mascotas |
| PNG | Exportación y compartición de carnet |
| QR | Escaneo y acceso a perfil público |
| Privacidad | Consentimientos de exposición de datos |
| Historial | Consulta y gestión de registros médicos |
| Alertas | Publicación, pérdida y resolución |
| Mapa | Lugares de interés, filtros y GPS |
| Contacto | Acciones de comunicación autorizadas |
| Integración | Datos compartidos con PetPass Web |

La exportación de carnet utiliza PNG en Android
y PDF o impresión en la plataforma web.

El GPS corresponde a la ubicación del dispositivo.
No constituye un sistema de rastreo de mascotas.

## 4. Equipo y aportes

### Heidy Quispe

- Diseño y sistema visual móvil.
- Historial médico y funcionalidades especiales.
- EC4: versionado, despliegue web y compilación APK.
- ECM: autenticación backend, PR web #87.
- Correcciones complementarias de autenticación.
- Cierre Parte 4, PR web #93.
- Correcciones web, PR web #95.
- Parte 6 móvil, PR #23.
- Integración móvil, PR #24.
- Preparación APK, PR #25.
- Despliegue web, EAS Build y QA previo.

### Daniel Gutierrez

- Componentes reutilizables.
- Registro, edición y eliminación de mascotas.
- Alertas y operaciones CRUD.
- QA y preparación inicial de EAS.
- EC4: publicación de API y pruebas públicas.
- ECM Parte 3: autenticación móvil, PR #22.
- Referencia de implementación: a5dc284.
- Despliegue y QA API ECM.

### Soledad Vásquez

- Navegación móvil.
- Mascotas y carnet.
- Home, mapa y perfil público.
- Login, Cuenta y Registro Tutor.
- Integración de funcionalidades nativas.
- EC4: preparación backend, integración móvil
  con servicios públicos y regresión APK.
- ECM Parte 2: autenticación web, PR web #88,
  #89 y #90.
- Parte 4: recursos backend, PR web #92.
- Parte 5: mejoras web, PR web #94.
- Parte 7: QA APK y servicios públicos.
- Cierre documental Web, PR #97.
- Cierre documental Android, PR #26.
- Consolidación de las correcciones finales.

### Referencias de contribución

- [PR Android](https://github.com/heycamQC/petpass-movil/pulls).
- [PR Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/pulls).
- [Historial Android](https://github.com/heycamQC/petpass-movil/commits/main/).

Los aportes históricos de EC3 y EC4 se
conservan en las secciones posteriores.

Las referencias del tablero, prototipo y
evidencias UX deben incorporarse una vez
confirmadas por el equipo.

## 5. Tecnologías

| Tecnología | Responsabilidad |
|---|---|
| React Native | Interfaz móvil nativa |
| Expo SDK 58 | Desarrollo y funciones del dispositivo |
| JavaScript | Lógica cliente |
| SecureStore | Almacenamiento móvil de sesión |
| EAS Build | Generación de APK |
| Node.js 24 y Express | Backend compartido |
| SQLite | Persistencia centralizada |
| React y Vite | Cliente web |
| HTTPS | Comunicación de producción |
| Git y GitHub | Versionado y colaboración |

React Native y Expo permiten aprovechar la
experiencia del equipo con React y mantener
coherencia entre los clientes web y móvil.

La API compartida centraliza las reglas de
negocio, autorización y persistencia.

## 6. Arquitectura

```mermaid
flowchart TD
    M["PetPass Android"]
    W["PetPass Web"]
    S["SecureStore"]
    A["API REST Express"]
    D[("SQLite")]

    M --> S
    M -->|HTTPS| A
    W -->|HTTPS| A
    A --> D
```

La aplicación no accede directamente a SQLite.

La API administra sesiones con tokens opacos,
propiedad de recursos y exposición autorizada
de perfiles públicos.

Las sesiones móviles utilizan SecureStore.

La sincronización se realiza mediante nuevas
consultas a la API y no mediante WebSockets.

[Consultar arquitectura ECM completa](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/ARQUITECTURA_ECM.md).

## 7. Ejecución local para desarrollo

### Requisitos

- Git.
- Node.js y npm compatibles con Expo SDK 58.
- Node.js 24 para ejecutar el backend compartido.
- Expo Go compatible para desarrollo.
- Dispositivo Android o emulador.

### Clonar el repositorio

```powershell
git clone https://github.com/heycamQC/petpass-movil.git
cd petpass-movil
npm ci
```

Si los repositorios ya existen localmente,
utilizar sus carpetas actuales.

### Configuración de entorno

Crear `.env.local` a partir de `.env.example`.

#### Desarrollo contra producción

```dotenv
EXPO_PUBLIC_API_URL=https://petpass-la-paz-api.onrender.com
EXPO_PUBLIC_WEB_URL=https://petpass-la-paz-web.onrender.com
```

Utilizar únicamente recursos de prueba autorizados.

#### Desarrollo completamente local

```dotenv
EXPO_PUBLIC_API_URL=http://TU_IPV4_LAN:3000
EXPO_PUBLIC_WEB_URL=http://TU_IPV4_LAN:5173
```

Reemplazar TU_IPV4_LAN por la dirección real
del equipo que ejecuta Express y Vite.

No añadir /api a las URLs base.

No utilizar localhost como dirección del PC
desde un Android físico.

### Terminal 1 — Backend local

Desde el repositorio Web/API:

```powershell
cd backend
npm ci
npm run dev
```

Utilizar una base SQLite local separada
para las pruebas de desarrollo.

### Terminal 2 — Web local

Desde la raíz del repositorio Web/API:

```powershell
npm ci
npm run dev -- --host 0.0.0.0
```

Configurar las variables del frontend según
el README Web.

### Terminal 3 — Android

Desde la raíz de petpass-movil:

```powershell
npm ci
npx expo start --clear
```

Abrir Expo Go para el entorno de desarrollo.

La APK oficial de producción no requiere
ejecutar estas terminales.

No subir `.env.local`, node_modules, bases
SQLite, credenciales ni tokens.

## 8. Servicios de producción

| Servicio | URL |
|---|---|
| Web | https://petpass-la-paz-web.onrender.com |
| API | https://petpass-la-paz-api.onrender.com |
| Health | https://petpass-la-paz-api.onrender.com/api/health |
| APK | [Descargar v1.1.0](https://expo.dev/artifacts/eas/Wkvs-dRO9SHjR5yi1kh09CCGGyyt8tTnQx3O2Y1CTrA.apk) |
| EAS | [Compilación oficial](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/ed2aa827-a97f-4f01-9c6f-5616110582e4) |

La contraseña de la cuenta Demo se solicita
al equipo mediante un canal privado.

## 9. APK oficial e instalación

### Información del artefacto

| Campo | Valor |
|---|---|
| Proyecto Expo | @heycam/petpass-movil |
| Versión | 1.1.0 |
| versionCode | 2 |
| Plataforma | Android |
| Expo SDK | 58 |
| Perfil EAS | preview |
| Distribución | internal |
| Package | com.petpasslapaz.movil |
| Build ID | ed2aa827-a97f-4f01-9c6f-5616110582e4 |
| Estado EAS reportado | finished |
| SHA compilado | 20004e97b88f79c64c0d009b62a16882d5e6b28c |
| Fingerprint | d738e4ba52a0572045191ebc4b90f256d675fb5b |

### Instalar

1. Descargar la APK oficial v1.1.0.
2. Instalar el artefacto en Android.
3. Comprobar que la versión instalada sea 1.1.0.
4. Abrir PetPass.
5. Iniciar sesión con una cuenta autorizada.
6. Conceder permisos únicamente cuando se requieran.

Si Android informa un problema de instalación
o firma, consultar al equipo responsable.

La APK necesita conexión a Internet para
consultar los servicios remotos.

No depende de Metro ni Expo Go.

## 10. Calidad y versionado

### Dispositivos evaluados

| Dato | Dispositivo A | Dispositivo B |
|---|---|---|
| Ejecutor | Soledad Vásquez | Soledad Viscarra |
| Modelo | Samsung Galaxy A56 5G | HONOR BRP-NX3 |
| Android | 16 | 16 |
| Interfaz | One UI 8.5 | MagicOS 10.0 |
| Red | Wi-Fi y datos móviles | Wi-Fi |
| Instalación | Nueva | Nueva |
| APK | 1.1.0 | 1.1.0 |
| Fecha QA | 09/12/2026 | 09/12/2026 |
| Resultado reportado | PASA | PASA |

### Resultados

| Bloque | PASA | FALLA | PARCIAL | Total |
|---|---:|---:|---:|---:|
| APK Android | 17 | 0 | 0 | 17 |
| Servicios públicos | 5 | 0 | 0 | 5 |
| Total | 22 | 0 | 0 | 22 |

A17: PASA reportado.

B1-B7: siete subcomprobaciones satisfactorias.

S05: comprobaciones visuales y HTTP de lectura satisfactorias en el reporte original de Soledad; autorización de escritura comprobada posteriormente por Heidy.

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

La matriz oficial se mantiene exclusivamente
en el repositorio Web/API.

### Documentación

- [Informe QA APK](docs/ecm/PARTE7_QA_APK_SOLEDAD.md).
- [PRUEBAS.md oficial](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).
- [Parte 3 — Auth móvil](docs/ecm/PARTE3_MOVIL_AUTH.md).
- [Parte 6 — Mejoras móviles](docs/ecm/PARTE6_MOVIL_ENHANCEMENTS.md).
- [Cierre ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/PARTE7_CIERRE_FINAL.md).

### Versionado

Producto compilado: v1.1.0.

SHA:

20004e97b88f79c64c0d009b62a16882d5e6b28c.

PR documental inicial integrado: #26.

Commit documental inicial:

a1c44260f5839d37e4d4148075ca054b2fcc98fa.

Rama de correcciones:

docs/ecm-correcciones-finales.

Tag publicado y verificado: `v1.1.0`, creado el 10/12/2026. SHA del objeto tag: `9856580bd39d6bb3998d1dd57af9f6e727c77e2b`.

PR de correcciones [#27](https://github.com/heycamQC/petpass-movil/pull/27), integrado a `3835d82973b74924884b8ac8d09e1828682a8423`. El diff respecto a `20004e9` contiene únicamente README e informe QA.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

El tag debe corresponder al commit compilado,
no al HEAD documental.

- [Tags Android](https://github.com/heycamQC/petpass-movil/tags).
- [Releases Android](https://github.com/heycamQC/petpass-movil/releases).

Se conserva el tag histórico v1.0.0.

## 11. Limitaciones conocidas

- SQLite efímera en Render Free.
- Posible pérdida de datos, sesiones y UUID.
- Arranque en frío de servicios.
- Recuperación por correo sin proveedor.
- Sincronización mediante reconsulta.
- Sin rastreo de mascotas ni sincronización permanente.
- Auditoría previa con tres vulnerabilidades
  moderadas en dependencias transitivas Expo.
- HTTP local para desarrollo y HTTPS en producción.
- Distribución interna académica, no publicación
  en Google Play.

No ejecutar npm audit fix --force durante
las correcciones documentales.

No modificar dependencias, app.json, eas.json
ni configuración de producción.

## 12. Estado de cierre

El producto ECM está publicado y versionado. Los PR de Soledad #97 y #98 (web/API) y #26 y #27 (Android) están integrados; las comparaciones Git contra los commits de producto confirmaron únicamente cambios documentales. El QA final consolidado registra 22 PASA, 0 FALLA y 0 PARCIAL en la matriz final (17/17 APK reportadas y 5/5 servicios públicos).

**S05: PASA (10/10 subcomprobaciones)** tras la validación complementaria ejecutada por Heidy el 10/12/2026 (02:43:24–02:43:31, hora local), con dos cuentas nuevas exclusivamente QA. PUT propio HTTP 200 y ajeno HTTP 404 para mascota y alerta; ambos recursos permanecieron intactos tras los intentos ajenos. Limpieza y cierre de sesiones verificados. Se conserva el reporte original de Soledad del 09/12 como antecedente parcial.

Las dos Releases v1.1.0 fueron publicadas según confirmación de la responsable del cierre el 10/12/2026. Los tags se verificaron mediante Git remoto. La apertura de las Releases y la descarga del adjunto APK quedan como comprobación final por el equipo; no se acredita aquí una descarga independiente.

El cierre técnico documental queda listo para aceptación del equipo después de integrar este último ajuste y comprobar los enlaces. El PDF de las diapositivas, el ensayo y la defensa pertenecen al Hito 5; no constituyen una nueva fase de desarrollo ECM.

No se requiere modificar código, desplegar Render ni recompilar la APK. La incidencia de persistencia observada el 10/12 permanece documentada en PRUEBAS.md; no se garantiza persistencia durable.

---

# Archivo histórico del proyecto — EC3 y EC4

La documentación siguiente corresponde a las
etapas anteriores de desarrollo y despliegue.

Se conservan las versiones anteriores, resultados,
contribuciones y configuraciones como evidencia.

Las referencias a autenticación demostrativa,
APK 1.0.0 y funcionamiento mediante Expo Go
describen sus respectivos antecedentes históricos.

Para instalar y evaluar el producto vigente,
utilizar exclusivamente las instrucciones y
enlaces de ECM v1.1.0 al comienzo del README.

---

## Antecedente histórico — PetPass La Paz · App móvil (EC4)

**PetPass La Paz** es una aplicación móvil para tutores de mascotas que permite registrar a sus animales, consultar su carnet digital y su historial médico, publicar alertas comunitarias y explorar lugares de interés para mascotas en La Paz. Se desarrolla con **React Native + Expo** y comparte la **API Express y la base SQLite** con PetPass Web.

> **Entrega histórica: EC4 — Despliegue y calidad (03/12/2026).**
> PetPass La Paz dispone de una APK Android instalable, con
> ícono propio y conexión a los servicios públicos de Render.
> La entrega EC3 mediante Expo Go se conserva como antecedente
> del desarrollo móvil.

## EC4 — APK Android

La aplicación puede instalarse directamente en un teléfono
Android, sin Expo Go y sin mantener una computadora encendida.

### APK recomendada

- **Aplicación:** PetPass La Paz
- **Versión:** 1.0.0
- **Paquete Android:** `com.petpasslapaz.movil`
- **Perfil EAS:** `preview`
- **Build ID:** `4d17b998-27ee-4466-bf6c-feb1e1137ee4`
- **Commit del código compilado:** `6f786de`
- **Estado EAS:** `finished`

**[Descargar APK de PetPass La Paz](https://expo.dev/artifacts/eas/exCJhlNOwudPjc9e40rz6LlNq1Poe0eixtc2B3PMW-M.apk)**

[Consultar compilación en Expo](https://expo.dev/accounts/heycam/projects/petpass-movil/builds/4d17b998-27ee-4466-bf6c-feb1e1137ee4)

### Servicios públicos

- **Web:** https://petpass-la-paz-web.onrender.com
- **API:** https://petpass-la-paz-api.onrender.com
- **Verificación API:** https://petpass-la-paz-api.onrender.com/api/health

### Versiones y pruebas de la entrega EC4

| Entregable | Versión o evidencia | Ubicación |
|---|---|---|
| Mobile | Tag `v1.0.0` · commit `6f786de608e3f8b0782533f8ea76e003ef229f28` | [Tags de Mobile](https://github.com/heycamQC/petpass-movil/tags) |
| Web/API | Tags `v1.0` y `v1.0.1` | [Tags de Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/tags) |
| Pruebas públicas EC4 | 12 casos de flujo, datos, errores y función especial | [`PRUEBAS.md` — Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md) |
| QA de APK definitiva | 20 casos PASA reportados por Soledad | [Informe QA Mobile](docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md) |

El tag móvil identifica el commit empleado para generar la APK definitiva. Las actualizaciones documentales posteriores en `main` no modifican ese artefacto ni requieren volver a compilarlo.

La aplicación móvil y la web consumen la misma API Express,
que utiliza SQLite para almacenar los datos de demostración.

### Cómo instalar la APK en Android

1. Abrir el enlace de descarga desde un teléfono Android.
2. Descargar el archivo `.apk`.
3. Si Android lo solicita, permitir la instalación desde
   esa fuente.
4. Instalar y abrir **PetPass La Paz**.
5. Mantener una conexión a Internet mediante Wi-Fi o datos
   móviles.
6. Entrar en **Mis mascotas** para comprobar la conexión
   con la API pública de Render.

No es necesario ejecutar `npm run dev`, `npx expo start`
ni instalar Expo Go para utilizar esta APK.

### Verificaciones y alcance

- Ícono oficial de PetPass corregido.
- Instalación y apertura de la APK corregida confirmadas.
- La APK definitiva, identificada por el Build ID
  `4d17b998-27ee-4466-bf6c-feb1e1137ee4`, fue sometida
  a la regresión funcional final del equipo.
- Soledad documentó 20 casos ejecutados sobre esta APK,
  con 20 resultados PASA reportados. Las verificaciones
  incluyen navegación, mascotas, QR, GPS, mapas,
  cámara, galería e integración con los servicios públicos.
- Evidencia: [Informe final de QA móvil](docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md).

La aplicación requiere Internet para consultar los datos
remotos. No ofrece sincronización offline ni autenticación
real de usuarios.

Esta APK es una entrega académica de distribución interna,
no una aplicación publicada en Google Play.

**Evidencia técnica:** [Informe EC4 de Heidy](docs/ec4/PARTE7_APK_DEFINITIVA_HEIDY.md).

### Pruebas funcionales oficiales de EC4

La matriz oficial de 12 pruebas funcionales del sistema
completo se encuentra en el archivo `PRUEBAS.md` del
repositorio Web/API:

[Consultar PRUEBAS.md](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md)

Esta matriz incluye verificaciones de los servicios
públicos de Render, la aplicación web y la APK Android.

Las pruebas específicas del APK definitivo se encuentran
en [el informe de QA móvil](docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md),
con 20 casos PASA reportados.

## Repositorios

| Proyecto | Repositorio | Función |
|---|---|---|
| **PetPass Mobile (este repositorio)** | [heycamQC/petpass-movil](https://github.com/heycamQC/petpass-movil) | Interfaz nativa, navegación y funcionalidades de dispositivo |
| **PetPass Web + API + SQLite** | [soledadvasquez-a11y/Protecto_Interactivo_PetPass](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass) | Sitio React/Vite, API Express y datos compartidos |

Los dos proyectos se ejecutan por separado, pero **el móvil y la web leen y escriben en la misma API y la misma SQLite** cuando apuntan al mismo backend. No se necesita ejecutar dos instancias de Express.

## ¿Por qué React Native?

Elegimos **React Native con Expo** porque permite construir una aplicación móvil multiplataforma utilizando JavaScript y la experiencia previa del equipo con React.
Reutilizamos de PetPass Web los flujos, la identidad visual y los contratos de su API Express, adaptando las pantallas a componentes nativos.
Con **Expo Go** podemos probar la app directamente en un celular Android y utilizar cámara, fotografías, GPS y lectura de QR.
Frente a Flutter, React Native nos permitió avanzar usando las tecnologías que ya conocíamos y mantener coherencia con la aplicación web.

## Arquitectura

```text
PetPass Web (React + Vite, puerto 5173) ──┐
                                          ├── API Express (puerto 3000) ── SQLite (petpass.db)
PetPass Mobile (React Native + Expo) ─────┘
```

- La app móvil no se conecta directamente a SQLite: consume endpoints HTTP de Express.
- Los cambios guardados en móvil se reflejan en PetPass Web al volver a consultar la misma API, y viceversa.
- En EC3 se utiliza una **red local**; la IP del laboratorio puede cambiar.
- La autenticación de Login, Registro Tutor, Recuperación y Cuenta **no es real**: esas interfaces conservan validación y estado local, sin Firebase Auth, JWT ni cuentas persistidas.

## Requisitos para desarrollo local (EC3 / Expo Go)

> Las instrucciones siguientes corresponden al entorno de desarrollo local. **Para instalar y evaluar la APK definitiva de EC4 no se necesitan Expo Go, Metro, una computadora encendida ni servidores locales:** utiliza la descarga y los servicios públicos indicados al inicio.

- **Node.js y npm** instalados; comprobar con `node -v` y `npm -v`.
- **Git** instalado; comprobar con `git --version`.
- **Android con Expo Go compatible con Expo SDK 58** y permisos de red/cámara/ubicación según cada funcionalidad.
- Computadora y celular en **la misma Wi-Fi**, con comunicación entre dispositivos permitida.
- Acceso a internet para Expo, Leaflet/OpenStreetMap y Google Maps cuando se utilicen esas funciones.
- Repositorios móvil y web/API descargados. En PowerShell se pueden clonar así:

```powershell
# Ejemplo de carpeta de trabajo; elige otra si ya tienes los repositorios.
New-Item -ItemType Directory -Force 'C:\PetPassEC3' | Out-Null
cd 'C:\PetPassEC3'

git clone https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass.git petpass-la-paz
git clone https://github.com/heycamQC/petpass-movil.git petpass-movil
```

Si ya tienes los repositorios, **no los clones de nuevo**: ubica sus carpetas existentes. No elimines `backend/petpass.db` ni reemplaces su base con una descarga nueva.

## Cómo ejecutar localmente (EC3): tres terminales

Primero confirma que el repositorio móvil y el repositorio web/API se encuentren actualizados en `main` y que tus cambios locales estén guardados antes de hacer `pull`.

### 1. Terminal A — API Express (puerto 3000)

```powershell
cd 'C:\PetPassEC3\petpass-la-paz\backend'
npm ci
npm run dev
```

Deja esta terminal encendida. Si todo está bien, la API debe responder con `{"status":"ok"}` en `http://localhost:3000/api/health`.

### 2. Terminal B — PetPass Web (puerto 5173)

```powershell
cd 'C:\PetPassEC3\petpass-la-paz'
npm ci
npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
```

Deja Vite encendido para mostrar los cambios web y para abrir los perfiles públicos desde los QR. El parámetro `--strictPort` evita que Vite cambie silenciosamente a otro puerto.

### 3. Identificar la IPv4 del equipo que ejecuta Express y Vite

Desde una terminal PowerShell:

```powershell
ipconfig
```

Busca la **dirección IPv4 del adaptador Wi-Fi que comparte red con el celular**, por ejemplo `192.168.1.105`. **Es solo un ejemplo:** no debes copiar esa IP si tu computadora tiene otra. No utilices la IPv4 de VirtualBox, VPN, Ethernet desconectado ni adaptadores virtuales.

Puedes obtener un resumen de interfaces activas con:

```powershell
Get-NetIPConfiguration | Where-Object { $_.IPv4Address -and $_.NetAdapter.Status -eq 'Up' } |
  Select-Object InterfaceAlias, @{Name='IPv4';Expression={$_.IPv4Address.IPAddress}}
```

### 4. Configurar las direcciones móviles sin cambiar código fuente

En la **raíz de `petpass-movil`** crea un archivo llamado `.env.local` (no se publica en Git). Puedes partir de `.env.example`, que viene con este repositorio:

```powershell
cd 'C:\PetPassEC3\petpass-movil'
Copy-Item .env.example .env.local
notepad .env.local
```

Reemplaza `TU_IPV4_LAN` por la **misma IP real** obtenida en el paso anterior:

```dotenv
EXPO_PUBLIC_API_URL=http://TU_IPV4_LAN:3000
EXPO_PUBLIC_WEB_URL=http://TU_IPV4_LAN:5173
```
**Importante:** `src/config.js` prioriza `EXPO_PUBLIC_API_URL`.
En la versión actual, si esta variable no está definida,
utiliza como respaldo la API pública
`https://petpass-la-paz-api.onrender.com`.

Para trabajar con los servidores locales de EC3, se deben
configurar expresamente `EXPO_PUBLIC_API_URL` y
`EXPO_PUBLIC_WEB_URL` en `.env.local` con las direcciones IPv4
correspondientes.

El carnet digital utiliza `EXPO_PUBLIC_WEB_URL` para
generar el enlace al perfil público de cada mascota.

El archivo `.env.local` ya está excluido de Git mediante `.gitignore` (`.env*.local`). **No subas una IP específica como si fuese universal.** Reinicia Expo tras modificarlo.

### 5. Comprobar la red antes de abrir Expo

En la **computadora**:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
Invoke-RestMethod http://TU_IPV4_LAN:3000/api/health
Invoke-RestMethod http://TU_IPV4_LAN:3000/api/mascotas
```

En el **navegador del teléfono**, abre manualmente estas direcciones (sustituyendo la IP):

```text
http://TU_IPV4_LAN:3000/api/health
http://TU_IPV4_LAN:5173/mascotas/1/perfil-publico
```

Para la segunda ruta, utiliza el ID de una mascota que realmente exista. Si la API funciona en `localhost` pero no desde el teléfono, comprueba Wi-Fi, IP, firewall de Windows y aislamiento de clientes de la red. No desactives permanentemente el firewall; habilita únicamente el acceso local autorizado necesario para la práctica.

### 6. Terminal C — Expo Mobile

```powershell
cd 'C:\PetPassEC3\petpass-movil'
npm ci
npx expo install --check
npx expo start --clear
```

Abre **Expo Go** en el Android y escanea el QR de Metro. Si la red impide la conexión de Metro, se puede estudiar `npx expo start --tunnel`, pero **el túnel de Expo no vuelve accesibles automáticamente la API Express ni la web Vite**: esas dos URLs deben seguir funcionando desde el teléfono.

## Flujo principal de PetPass (EC3)

```text
Onboarding → Login demostrativo → Home → Mis mascotas (GET)
                                             ↓
                                    Seleccionar mascota
                                             ↓
                                       Carnet digital
                                             ↓
                                Historial médico (GET/POST/PUT)

Mis mascotas → Registrar (POST) → Volver y verificar GET
Mis mascotas → Editar (PUT) / Eliminar (DELETE)
Carnet → QR → Perfil público web de la mascota
```

El resto de la experiencia migrada incluye alertas comunitarias (publicar, filtrar, resolver/reactivar), mapa interactivo y perfil público por ID, Cuenta, Registro Tutor y Recuperación. Estos últimos formularios **no crean usuarios reales**.

## Módulos y funcionalidades

| Módulo | Qué permite |
|---|---|
| Onboarding / Login | Conocer PetPass y navegar; login demostrativo sin sesiones reales |
| Home / Mascotas | Consultar la API; seleccionar, registrar, editar y eliminar mascotas |
| Carnet y perfil público | Mostrar información por ID, QR del perfil web y estado de pérdida |
| Historial médico | Consultar, filtrar, agregar y editar vacunas, desparasitaciones y consultas |
| Alertas | Filtrar por tipo/zona, publicar, resolver y reactivar; la API sincroniza `pets.status` |
| Mapa | OpenStreetMap + Leaflet en WebView, lugares con GPS verificado y Google Maps externo |
| Fotografía | Selección de galería/cámara, compresión JPEG y persistencia en `pets.photo` |
| Lector QR / GPS / llamada | Escaneo de carnets PetPass, GPS del **teléfono** y apertura del marcador telefónico |
| Cuenta / Registro Tutor / Recuperación | Flujos y validaciones locales, sin autenticación persistente |

## Endpoints que reutiliza la aplicación móvil

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/health` | Comprobar conexión |
| GET, POST | `/api/mascotas` | Listar y registrar |
| GET, PUT, DELETE | `/api/mascotas/:id` | Detalle, edición y eliminación |
| GET, POST | `/api/mascotas/:petId/historial` | Historial de una mascota |
| GET, PUT | `/api/historial/:id` | Consultar y editar un registro médico |
| GET | `/api/lugares` | Lugares reales y coordenadas verificadas disponibles |
| GET, POST | `/api/alertas` | Listar/publicar alertas |
| GET, PUT | `/api/alertas/:id` | Detalle, resolver y reactivar |

El DELETE de mascota responde **HTTP 204 sin cuerpo**. Al eliminar una mascota, SQLite elimina sus registros médicos asociados y las alertas que la referenciaban mantienen su registro con `petId = NULL`. No existe DELETE individual de alerta o historial médico en esta versión.

## Requisito especial para el mapa GPS

El nuevo `MapScreen.js` muestra marcadores cuando la API devuelve `latitude`, `longitude` y `locationVerified` válidos. El código de ampliación de lugares GPS se fusionó al repositorio Web/API mediante su **PR #75**. En la base de demostración actualizada deberían existir **seis lugares con GPS verificado**; la cantidad total de lugares puede variar según la SQLite local.

Comprobar desde PowerShell, con Express encendido:

```powershell
$places = @(Invoke-RestMethod http://localhost:3000/api/lugares)
$gps = @($places | Where-Object {
  $_.locationVerified -eq $true -and $null -ne $_.latitude -and $null -ne $_.longitude
})
"Total lugares: $($places.Count)"
"Lugares GPS verificados: $($gps.Count)"
```

Si el número es menor al esperado, **no borres ni reemplaces `petpass.db`**. Primero confirma que el código Web/API esté actualizado; después respalda la base SQLite y revisa los scripts de migración del repositorio Web/API. El `git pull` descarga código pero **no necesariamente migra los registros de una base local antigua**.

## Pruebas de funcionamiento y evidencias (EC3)

El archivo [docs/qa/MATRIZ_QA_PARTE8.csv](docs/qa/MATRIZ_QA_PARTE8.csv) contiene los **78 casos** registrados en la Parte 8. Las pruebas de integración más importantes son:

1. GET de mascotas y detalle correcto por ID, con carga, vacío o error según corresponda.
2. POST de una mascota desde móvil; comprobar su presencia al recargar PetPass Web.
3. PUT o DELETE desde móvil; comprobar el resultado en web y SQLite sin destruir mascotas importantes.
4. GET/POST/PUT del historial médico de la mascota correcta.
5. Publicación y resolución de alertas y cambio coherente de `pets.status`.
6. Fotografía seleccionada, guardada y visible de nuevo; QR que abre el perfil correcto desde otro dispositivo.
7. Mapa con lugares reales, GPS de teléfono, Google Maps externo y acceso a ubicación/cámara sujeto a permisos.
8. Desactivar Express temporalmente para comprobar un mensaje de error y luego reactivarlo.

La matriz registra resultados del equipo. **La evidencia visual (capturas o videos) debe corresponder a pruebas efectivamente realizadas**; evita incorporar datos personales o teléfonos reales en capturas públicas.

## Organización, equipo y aportes

### Desarrollo móvil — EC3 (antecedentes)

| Integrante | Cuenta GitHub | Pantallas / módulos desarrollados | Funciones especiales y trabajo |
|---|---|---|---|
| **Heidy** | [@heycamQC](https://github.com/heycamQC) | Diseño y sistema visual de Parte 1, `MedicalHistoryScreen` | GET/POST/PUT de historial; QR, fotografía, mapa/GPS junto con Soledad |
| **Soledad** | [@soledadvasquez-a11y](https://github.com/soledadvasquez-a11y) | Navegación, Mascotas/Carnet, Home, Mapa, Perfil Público, Login, Cuenta, Onboarding, Registro Tutor y Recuperación | Integración de funciones nativas junto con Heidy, mapa interactivo y lector QR |
| **Daniel** | [@dani4773](https://github.com/dani4773) | Componentes reutilizables, Registro/Edición/Eliminación de Mascotas, Alertas | CRUD, sincronización con API, QA, README y preparación inicial de EAS |

**Distribución EC3:** Parte 0 (equipo); Parte 1 (equipo: navegación, componentes y diseño); Parte 2 (Soledad); Parte 3 (Daniel); Parte 4 (Heidy); Parte 5 (Daniel); Parte 6 (Soledad); Parte 7 (Heidy y Soledad); Parte 8 (Daniel).

### Despliegue y calidad — EC4 (24/11 al 03/12/2026)

Los aportes de EC4 abarcan **los dos repositorios**: PetPass Web/API y PetPass Mobile. No deben confundirse con la distribución de responsabilidades de EC3.

| Integrante | Partes EC4 | Responsabilidad principal |
|---|---|---|
| **Heidy** | 1, 4, 6 y 7 | Versionado inicial; publicación web; EAS, APK Android e identidad visual definitiva |
| **Soledad** | 2, 5 y 7 | Backend preparado para Render; integración móvil pública; regresión funcional del APK |
| **Daniel** | 3 y 7 | Publicación de API; pruebas oficiales Web/APK; documentación y versionado final Web/API |

**Heidy — versión, web y APK:**
- En la Parte 1, preparó el tag inicial Web/API `v1.0` y la base de pruebas funcionales de `PRUEBAS.md`.
- En la Parte 4, publicó PetPass Web mediante Render Static Site, adaptó el frontend para consumir la API pública y verificó las rutas publicadas.
- En la Parte 6, preparó EAS Build y las primeras APK de Android; diagnosticó mediante ADB el fallo de arranque y corrigió la configuración ProGuard/AndroidX.
- En la Parte 7, implementó el nombre e ícono oficiales, corrigió el recorte del ícono adaptable, generó la APK definitiva y verificó el tag móvil `v1.0.0` contra el commit de compilación.
- Evidencias: [publicación Web](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ec4/PARTE4_WEB_RENDER.md), [APK Parte 6](docs/ec4/PARTE6_APK_ANDROID.md), [APK definitiva](docs/ec4/PARTE7_APK_DEFINITIVA_HEIDY.md), [PR #17](https://github.com/heycamQC/petpass-movil/pull/17), [PR #18](https://github.com/heycamQC/petpass-movil/pull/18) y [PR #19](https://github.com/heycamQC/petpass-movil/pull/19).

**Soledad — backend, integración y QA:**
- En la Parte 2, preparó Express para Render y verificó rutas y respuestas de error en el backend.
- En la Parte 5, adaptó la aplicación móvil para consultar la API y los perfiles públicos de PetPass Web en Render, incluyendo los enlaces QR.
- En la Parte 7, documentó una regresión preliminar en Expo Go de 26 casos (24 PASA y dos limitaciones) y una regresión sobre la APK definitiva de 20 casos PASA reportados.
- Evidencias: [backend preparado](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ec4/PARTE2_BACKEND_RENDER.md), [integración Mobile](docs/ec4/PARTE5_MOVIL_SERVICIOS_PUBLICOS.md), [QA final](docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md), [PR #15](https://github.com/heycamQC/petpass-movil/pull/15), [PR #16](https://github.com/heycamQC/petpass-movil/pull/16) y [PR #20](https://github.com/heycamQC/petpass-movil/pull/20).

**Daniel — API publicada y pruebas públicas:**
- En la Parte 3, desplegó y verificó la API Express en Render, incluida `/api/health`, las rutas principales y el manejo de respuestas HTTP de error.
- En la Parte 7, verificó los servicios publicados, el flujo Web/API y la integración APK → API → Web con datos ficticios; consolidó los doce casos oficiales, sus resultados esperados y obtenidos en `PRUEBAS.md` y documentó el versionado Web/API `v1.0.1`.
- Evidencias: [API Render](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ec4/PARTE3_API_RENDER.md), [cierre Web/API](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ec4/PARTE7_CIERRE_WEB_API_DANIEL.md) y [pruebas oficiales](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md).

**Distribución EC4:** Parte 1, Heidy; Parte 2, Soledad; Parte 3, Daniel; Parte 4, Heidy; Parte 5, Soledad; Parte 6, Heidy; Parte 7, trabajo coordinado de Heidy (APK e identidad visual), Soledad (QA móvil) y Daniel (pruebas públicas y versión Web/API). El presente ajuste documental de cierre corresponde a Heidy.

**Alcance de la evidencia:** las pruebas y los resultados se atribuyen a quien los documentó. El informe final de Soledad registra los casos como PASA, pero no acredita una llamada telefónica real desde el perfil público web; la base SQLite del servicio gratuito no tiene persistencia permanente garantizada.

La rúbrica EC4 también valora los **commits propios en `main` desde el 24/11/2026**. La tabla describe responsabilidades y entregables, pero la autoría individual se verifica en el historial Git y en los Pull Requests de ambos repositorios.

Para consultar los autores registrados en este repositorio:

```powershell
git shortlog -sne main
git log main --format="%h | %an | %ae | %s"
```

No cambies la autoría histórica de los commits ni fuerces el historial. Si las contribuciones fueron integradas mediante PR, conserva sus enlaces como evidencia.

## Preparación Android / APK — evolución de EC3 a EC4

- `app.json` define el nombre **PetPass La Paz**, los íconos, los permisos y `android.package` (`com.petpasslapaz.movil`).
- `eas.json` contiene el perfil `preview` para APK y un perfil `production` para AAB.
- **Antecedente EC3:** el desarrollo se comprobaba principalmente mediante Expo Go, Express y Vite en red local; EC3 no exigía una APK independiente.
- **Entrega EC4:** la APK definitiva utiliza las URLs públicas HTTPS de Render mediante las variables del entorno EAS `preview`; no depende de la IPv4 del laboratorio, de Metro ni de mantener encendida la computadora.
- **QR del carnet:** en la APK de EC4 dirige al perfil público de PetPass Web publicada; en el entorno local de EC3 puede configurarse para usar Vite desde la red del laboratorio.

## Limitaciones conocidas y seguridad

- Login/Registro Tutor/Recuperación/Cuenta: **demostración local**, no autenticación real.
- La foto de mascota se almacena comprimida como `data:image/jpeg;base64,...` en SQLite; no hay sistema de archivos remoto para fotos.
- El GPS obtiene la ubicación del **celular**, no rastrea mascotas ni guarda posición en SQLite.
- El mapa de OpenStreetMap/Leaflet necesita internet; los lugares sin coordenadas verificadas no reciben marcador geográfico inventado.
- Llamar al tutor abre el marcador (`tel:`) solo si existe un contacto válido asociado a una alerta de pérdida activa.
- Los QR de la APK definitiva apuntan a PetPass Web publicada en Render. Solo en el modo de desarrollo local de EC3 se requiere que Express y Vite estén activos y accesibles desde la misma red.
- No publiques `.env.local`, una base `petpass.db`, datos de usuarios, fotografías privadas ni credenciales.

## Solución de problemas frecuentes en desarrollo local (EC3)

> Los diagnósticos de IPv4, puertos 3000/5173 y Metro se aplican al modo local. **Para la APK definitiva EC4** comprueba primero las URLs públicas indicadas al inicio, la conectividad del teléfono y el posible arranque en frío de Render; no es necesario encender Express o Vite en una computadora.

| Problema | Qué comprobar |
|---|---|
| La app abre, pero GET muestra error | `EXPO_PUBLIC_API_URL`, IPv4 Wi-Fi, backend en puerto 3000, firewall, Wi-Fi compartida |
| El celular no abre `/api/health` | Verificar primero URL desde PC y luego teléfono; evitar `localhost` en el móvil |
| El QR no abre el perfil | Vite encendido y accesible por `EXPO_PUBLIC_WEB_URL`, ID real y puerto 5173 |
| El mapa sale sin marcadores | API actualizada, SQLite con coordenadas verificadas, internet para Leaflet/teselas |
| Expo muestra cambios viejos | Guardar `.env.local` correctamente, reiniciar `npx expo start --clear` |
| Una foto no aparece | Comprobar conexión y que el POST guardó el campo `photo`; probar consulta GET |
| La API se apagó | Encender Express y volver a cargar la pantalla; debe existir manejo de error |
| La IP cambia al llegar al laboratorio | Ejecutar `ipconfig`, editar `.env.local`, reiniciar Expo y probar los puertos |

---

**Estado EC3 (antecedente):** flujo mínimo y funcionalidades especiales implementados, QA documentado y repositorio móvil separado del repositorio Web/API. La demostración de EC3 admitía Expo Go o APK. Para EC4 se utiliza la APK definitiva con servicios públicos.

## EC4 — Integración con servicios públicos

PetPass Móvil utiliza los servicios públicos de demostración desplegados en Render:

- **API Express:** https://petpass-la-paz-api.onrender.com
- **PetPass Web:** https://petpass-la-paz-web.onrender.com

### Configuración de Expo Go

Crear `.env.local` a partir de `.env.example` con estas variables:

```dotenv
EXPO_PUBLIC_API_URL=https://petpass-la-paz-api.onrender.com
EXPO_PUBLIC_WEB_URL=https://petpass-la-paz-web.onrender.com
```

Instalar dependencias y ejecutar:

```powershell
npm ci
npx expo start --clear
```

La aplicación podrá consultar mascotas, historial médico, alertas y lugares mediante la API pública.

El carnet digital construye su enlace QR utilizando la URL de PetPass Web.

### Consideraciones

- Render Free puede tardar en iniciar después de un periodo de inactividad.
- SQLite es una base de demostración sin persistencia garantizada.
- La API no cuenta con autenticación real. Solo deben utilizarse datos ficticios.
- El modo local de EC3 continúa disponible mediante las direcciones IPv4 de Express y Vite.
- Expo Go requiere Metro para ejecutar la aplicación durante el desarrollo.
- La creación del APK corresponde a EC4 Parte 6.

### Documentación y pruebas

Responsable: Soledad Vásquez.

Fecha de integración: diciembre de 2026.

Evidencias: `docs/ec4/PARTE5_MOVIL_SERVICIOS_PUBLICOS.md`

Estado: integración de la Parte 5 completada e incorporada a `main`.
La verificación preliminar se realizó en Expo Go. Posteriormente,
la regresión sobre la APK definitiva se documentó en
[EC4 Parte 7 — Informe final de QA móvil](docs/ec4/PARTE7_QA_MOVIL_SOLEDAD.md).


## EC4 — Parte 6: Generación y validación del APK Android

Responsable: Heidy.

Fecha de validación: 1 de diciembre de 2026.

### Compilación mediante EAS Build

PetPass La Paz dispone de una compilación Android instalable, generada mediante Expo Application Services (EAS Build).

- Proyecto Expo: `@heycam/petpass-movil`
- SDK: Expo 58
- Perfil EAS: `preview`
- Distribución: `internal`
- Formato Android: APK
- Paquete: `com.petpasslapaz.movil`
- Versión: `1.0.0`
- Version code: `1`

Para solicitar una compilación desde el proyecto:

```powershell
eas build --platform android --profile preview
```

La compilación utiliza las variables `EXPO_PUBLIC_API_URL` y `EXPO_PUBLIC_WEB_URL` configuradas en el entorno `preview` de EAS, apuntando a los servicios públicos de Render.

### APK funcional de la Parte 6 — antecedente histórico

La segunda compilación de la Parte 6 terminó correctamente y fue instalada y probada en un dispositivo Android real. **No es la APK definitiva de entrega.** Para evaluación EC4 debe utilizarse la compilación `4d17b998-27ee-4466-bf6c-feb1e1137ee4` indicada al inicio de este README.

- Build ID: `0d3b4085-a892-41a2-a32f-b61dcb0a4f84`
- Commit: `1eb4e87`
- Estado EAS: `finished`

Enlace de instalación y registros:

https://expo.dev/accounts/heycam/projects/petpass-movil/builds/0d3b4085-a892-41a2-a32f-b61dcb0a4f84

### Corrección del inicio de Android

La primera compilación terminó correctamente en EAS, pero la aplicación se cerraba al iniciar.

El diagnóstico mediante ADB identificó un fallo de inicialización de AndroidX WorkManager relacionado con `WorkDatabase.canonicalName`.

Se incorporaron reglas ProGuard mediante `expo-build-properties` para conservar los constructores requeridos por Room y WorkManager.

Después de esta corrección, el segundo APK abrió correctamente en Android.

### Pruebas realizadas

Se verificaron satisfactoriamente desde el APK instalado:

- Inicio independiente de Expo Go y Metro.
- Conexión con la API pública de Render.
- Consulta y visualización de mascotas.
- Carnet digital y generación del QR.
- Apertura del perfil público en PetPass Web.
- Escaneo de dos códigos QR y redirección a sus perfiles web.
- Mapa interactivo y ubicación GPS.
- Apertura de destinos en Google Maps.
- Selección de fotografías desde galería y cámara.

Estas pruebas específicas de la Parte 6 se realizaron sin registrar ni modificar datos de mascotas en la API pública. Posteriormente, durante la Parte 7 y las pruebas públicas EC4, se documentó la comprobación de escritura e integración APK → API → Web con datos ficticios.

### Observaciones de la Parte 6 y estado actual

**Corrección completada en EC4 Parte 7:**

- **Ícono Android — RESUELTO:** La APK de la Parte 6 utilizaba
  recursos visuales predeterminados de Expo. Esta limitación
  se corrigió mediante los PR #17 y #18. La APK definitiva,
  Build ID `4d17b998-27ee-4466-bf6c-feb1e1137ee4`,
  utiliza los recursos gráficos oficiales de PetPass.

**Limitaciones conocidas que permanecen:**

- La función telefónica nativa está implementada en
  `PublicPetProfileScreen.js`, pero no se verificó desde
  el flujo actual del APK.
- El perfil público web presenta una interfaz de llamada
  simulada; no se comprobó apertura del marcador real
  desde esa interfaz.
- Los servicios gratuitos de Render pueden presentar
  una demora inicial al reactivarse.
- La persistencia de SQLite en el alojamiento gratuito
  no está garantizada.

### Documentación técnica

El informe de compilaciones, diagnóstico, pruebas y observaciones se encuentra en:

`docs/ec4/PARTE6_APK_ANDROID.md`

El APK corresponde a una versión de demostración y no implica publicación en Google Play.
