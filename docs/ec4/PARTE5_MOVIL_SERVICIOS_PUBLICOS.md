# PETPASS LA PAZ
## EC4 — Parte 5: Integración móvil con servicios públicos

**Responsable:** Soledad Vásquez  
**Proyecto:** PetPass La Paz  
**Materia:** Taller de Proyectos Interactivos — IMU-324  
**Fecha de registro:** 1 de diciembre de 2026  
**Repositorio:** heycamQC/petpass-movil  
**Rama:** `feat/ec4-parte5-mobile-public-services`  
**Estado:** INTEGRACIÓN FUNCIONAL EN EXPO GO — PENDIENTE DE PR

### Compatibilidad de dependencias

El comando `npx expo install --check` identificó versiones
recomendadas diferentes para expo, expo-image y expo-location.

No se actualizaron las dependencias durante esta parte para
evitar introducir cambios adicionales en una integración que
ya funciona en Expo Go.

Se recomienda revisar estas versiones con el equipo antes
de generar el APK de EC4 Parte 6.

---

## 1. Objetivo

Integrar la aplicación PetPass Móvil, desarrollada en React Native y Expo, con los servicios públicos de API y web publicados en Render durante las fases anteriores de EC4.

La integración permite consultar mascotas, historiales médicos, alertas y lugares por internet, así como abrir el perfil público de cada mascota mediante el enlace de su carnet digital.

Se conserva la navegación desarrollada en EC3, sin reconstruir las pantallas ni modificar la base de datos o las rutas del backend.

## 2. Arquitectura

**API pública:**

`https://petpass-la-paz-api.onrender.com`

**Web pública:**

`https://petpass-la-paz-web.onrender.com`

La aplicación utiliza dos variables:

- `EXPO_PUBLIC_API_URL`: origen de las peticiones a Express.
- `EXPO_PUBLIC_WEB_URL`: origen del perfil público utilizado por el carnet QR.

El flujo general es:

PetPass Móvil → API Express en Render → SQLite de demostración.

Para los carnets:

PetPass Móvil → enlace QR → PetPass Web en Render → perfil público de la mascota.

## 3. Configuración realizada

Se actualizó `.env.local` para conectar Expo Go con las direcciones HTTPS públicas.

Se actualizó `.env.example` para proporcionar una configuración compartida sin claves privadas.

La configuración anterior basada en una dirección IPv4 local quedó como alternativa para pruebas de desarrollo.

El archivo `.env.local` no debe incluirse en Git.

## 4. Archivos del trabajo

| Archivo | Responsabilidad |
|---|---|
| `.env.example` | Documentar las URLs públicas |
| `src/config.js` | Leer la variable de API, conservar compatibilidad local |
| `src/utils/publicProfileUrl.js` | Construir URL pública correcta para el carnet |
| `src/hooks/useApi.js` | Gestionar GET, cancelación y timeout |
| `src/screens/DigitalCardScreen.js` | Abrir el enlace del perfil y mostrar errores útiles |
| `README.md` | Explicar cómo ejecutar el móvil con Render |
| `docs/ec4/PARTE5_MOVIL_SERVICIOS_PUBLICOS.md` | Registrar pruebas y limitaciones |

**Nota:** la lista definitiva de archivos modificados se confirmará con `git diff` antes del commit.

## 5. Pruebas ejecutadas

Los siguientes estados proceden de las comprobaciones realizadas en PowerShell y las siete pruebas funcionales reportadas desde Expo Go.
| ID | Prueba | Resultado observado | Estado |
|---|---|---|---|
| M5-01 | GET /api/health público | Respuesta status: ok | PASA |
| M5-02 | GET /api/mascotas público | Se recibieron 6 mascotas | PASA |
| M5-03 | Mis mascotas en Expo Go | Lista cargada desde Render | PASA |
| M5-04 | Carnet de mascota por ID | Muestra la mascota seleccionada | PASA |
| M5-05 | Historial médico | Carga correctamente | PASA |
| M5-06 | Alertas comunitarias | Funcionan | PASA |
| M5-07 | Mapa | Funciona | PASA |
| M5-08 | Enlace QR a perfil web | Abre el perfil correcto en Render | PASA |
| M5-09 | Escáner QR interno | Reconoce un QR válido de PetPass | PASA |
| M5-10 | Rechazo de QR ajeno | Rechaza correctamente un QR externo | PASA |
| M5-11 | Arranque frío de Render | No se observó en prueba controlada | NO EJECUTADA |
| M5-12 | Sin internet | Muestra un error y permite recuperarse | PASA |
| M5-13 | GPS y Google Maps | Ubicación y apertura externa comprobadas | PASA |
| M5-14 | POST/PUT/DELETE | No se ejecutó sobre la API pública compartida | NO EJECUTADA |
| M5-15 | Regresión local EC3 | No se repitió la prueba local | NO EJECUTADA |
| M5-16 | Integridad de configuración y Git | Sintaxis, diferencias y exclusión de .env.local verificadas | PASA |

### Evidencias

Las pruebas funcionales M5-03 a M5-08 fueron confirmadas mediante uso manual de PetPass en Expo Go.

No se han adjuntado capturas a este documento. Deben agregarse únicamente evidencias reales, si están disponibles.

La consulta pública inicial mostró también 13 lugares.

## 6. Limitaciones

### Render Free

La API puede tardar en reactivarse después de un período de inactividad. Por este motivo se propone un timeout GET de 90 segundos, conservando la posibilidad de cancelar solicitudes y volver a intentar manualmente.

### SQLite

La base de datos del servicio público es de demostración y puede perder sus cambios después de reinicios o nuevos despliegues.

### Seguridad

La API académica no dispone de autenticación real ni control de propiedad de los registros. Solo se deben utilizar datos ficticios.

No se realizaron escrituras destructivas sobre el servicio compartido.

### Expo Go

El uso de la API pública no requiere ejecutar el backend local. Sin embargo, Expo Go sigue utilizando Metro para cargar la aplicación durante el desarrollo.

La comprobación de un APK independiente corresponde a EC4 Parte 6.

## 7. Navegación conservada

Se comprobó que:

- Inicio muestra las mascotas.
- Se puede seleccionar una mascota.
- El carnet corresponde al ID elegido.
- Es posible regresar a Mis mascotas conservando la selección.
- El historial médico funciona.
- Las alertas y el mapa continúan funcionando.

La navegación corregida anteriormente se conserva dentro de esta integración.

## 8. Control de versiones

**Rama de trabajo:** `feat/ec4-parte5-mobile-public-services`

**Commit de Parte 5:** PENDIENTE  
**Pull Request:** PENDIENTE  
**Merge a main:** PENDIENTE

El trabajo se realiza en una rama independiente. No se incluyen archivos `.env.local`, bases de datos ni datos privados.

## 9. Pendientes antes de cerrar

- Confirmar lectura de QR válido.
- Confirmar rechazo de QR ajeno.
- Verificar configuración y sintaxis de los archivos.
- Registrar resultado de pruebas de conectividad y GPS.
- Actualizar README.
- Revisar `git diff --check`.
- Crear commit y Pull Request.
- Solicitar revisión del equipo.
- Fusionar a `main` solamente después de las verificaciones.

## 10. Traspaso a EC4 Parte 6

Para construir el APK, será necesario configurar las dos variables `EXPO_PUBLIC_API_URL` y `EXPO_PUBLIC_WEB_URL` dentro del entorno `preview` de EAS.

Las variables locales de Expo Go no deben suponerse disponibles automáticamente durante una compilación en la nube.

La Parte 6 debe comprobar el APK instalado sin Metro, utilizando datos móviles y los servicios públicos de Render.

---

**Conclusión provisional**

La integración de lectura entre PetPass Móvil y los servicios públicos de Render funciona en las pantallas principales y el enlace del carnet abre el perfil web correspondiente. Falta completar las pruebas adicionales, verificaciones técnicas y el Pull Request antes de considerar cerrada la Parte 5.