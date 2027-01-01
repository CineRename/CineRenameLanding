---
description: "Notas de la versión e historial de cambios de CineRename: nuevas funciones, correcciones en Windows/macOS/Linux y mejoras para NAS y CLI."
---

# Notas de la versión

Esta página enumera las versiones de CineRename de la más reciente a la más antigua. Las descargas están disponibles desde la página principal.

<!-- CINERENAME_RELEASE_HISTORY_START -->

## CineRename v0.5.26

Publicado el 2027-01-01.

### Cambios destacados

- Se añade un catálogo local persistente con escaneo incremental para procesar solo los archivos nuevos o modificados.
- Reutilización de identificaciones validadas y mayor velocidad en Studio y Auditoría para bibliotecas grandes y NAS.
- Nuevos ajustes y estadísticas del catálogo local en Ajustes → Avanzado.

## CineRename v0.5.25

Publicado el 2027-01-01.

### Cambios destacados

- Actualización más rápida a CineRename Pro directamente desde el aviso de mejora.
- Diseño adaptable mejorado en la pantalla de Licencia para ventanas más estrechas.
- Mejoras generales de estabilidad y fiabilidad.

## CineRename v0.5.24

Publicado el 2027-01-01.

### Cambios destacados

- Renovación visual de la interfaz con paletas oscuras y claras más sobrias, bordes refinados y alineación uniforme en todas las pantallas (Studio, Historial, Subtítulos, Duplicados, Auditoría, Ajustes y Licencia).
- Mayor legibilidad y accesibilidad: contrastes mejorados (incluidos los colores de acento personalizados), tamaños de texto más claros y navegación completa por teclado.
- Presentación más coherente en listas, tablas, cuadros de diálogo e iconos, con etiquetas simplificadas.
- Mejor tipografía y puntuación para la interfaz en chino.

## CineRename v0.5.23

Publicado el 2026-12-31.

### Cambios destacados

- Se añadió la selección de orden de episodios (emisión, DVD, absoluto, alternativo), plantillas de carpetas, perfiles Emby e Infuse y detección MediaInfo integrada.
- Se añadieron edición en línea y herramientas por lotes en Studio, clonado reflink, metadatos xattr, limpieza automática de residuos y carpetas vacías y envío de duplicados a la papelera.
- Se mejoró la Auditoría (episodios faltantes en línea y limpieza rápida) y Subtítulos (conversión de FPS, pistas integradas, descarga por lotes, Podnapisi y SubDL).
- Se añadieron editor NFO avanzado, arte de Fanart.tv, actualización de Emby y Kodi, nuevos hooks (Telegram, ntfy, Gotify y scripts locales) y soporte para SABnzbd, NZBGet, Deluge y rTorrent.
- Se añadió exportación e importación JSON de ajustes sin secretos y un asistente de IA opcional para plantillas (Ollama local o endpoints HTTPS compatibles con OpenAI).

## CineRename v0.5.22

Publicado el 2026-12-29.

### Cambios destacados

- Mejoras de estabilidad en Windows para discos externos, carpetas de red y actualizaciones.
- Mejoras de diseño adaptable en Configuración y en toda la interfaz.

## CineRename v0.5.21

Publicado el 2026-12-28.

### Cambios destacados

- Se añadieron opciones de recuperación en el Historial y en Studio para reintentar o desbloquear lotes interrumpidos.
- Mejoras de estabilidad y rendimiento en lotes grandes de Windows, en la interfaz web remota y en la CLI.

## CineRename v0.5.20

Publicado el 2026-12-27.

### Cambios destacados

- Mejora en la presentación de los planes y precios dentro de la aplicación.
- Mejora en la gestión de errores de renombrado en macOS.

## CineRename v0.5.19

Publicado el 2026-12-26.

### Cambios destacados

- Mejor reconocimiento al importar películas y series con nombres simples y carpetas internacionales.
- Mejor compatibilidad con títulos en alfabetos no latinos y ripeos de discos.
- Mayor estabilidad al renombrar en macOS y correcciones generales.

## CineRename v0.5.18

Publicado el 2026-12-18.

### Cambios destacados

- Se corrigió la búsqueda automática de metadatos al importar archivos cuando ni el preset activo ni los ajustes globales especifican un proveedor (usa automáticamente una fuente compatible configurada como TheTVDB o TVmaze respetando las elecciones explícitas).
- Se mejoró el análisis de años en títulos de películas que contienen un año (por ejemplo `Blade Runner 2049`, `1917`, `2001`), el manejo de apóstrofos en TheTVDB y se corrigieron años en el índice integrado (`The Dark Knight`, `The Dark Knight Rises`).
- Se serializó la carga de pósteres en segundo plano con colas asíncronas acotadas para evitar errores en lotes grandes.
- Se corrigió la alineación de los interruptores en Ajustes y el contraste del botón Eliminar en los presets.

## CineRename v0.5.17

Publicado el 2026-12-08.

### Cambios destacados

- Cambios en las funciones del plan gratuito.

## CineRename v0.5.16

Publicado el 2026-11-18.

### Cambios destacados

- Rediseño de los temas claro y oscuro con mayor contraste, adaptación a ventanas compactas, navegación completa con teclado, selección múltiple con `Mayús+Clic` y arrastrar y soltar más preciso en Studio.
- Correcciones clave en Subtítulos (conservación de desfases negativos e importación directa sin destello hacia Studio), Duplicados, Historial (búsqueda por nombre dentro de lotes contraídos y contadores precisos) y Auditoría (conservación de elementos ignorados al exportar informes CSV/JSON).
- Renovación completa de la interfaz web headless con explorador de carpetas del servidor, tablas estructuradas para vista previa, historial y auditoría, verificación previa del token y selector de tema claro/oscuro.
- Mayor rendimiento en lotes grandes mediante virtualización del Studio, observadores compartidos, búsquedas indexadas de subtítulos y episodios y agrupación de escrituras SQLite.
- Mantiene montados los recursos SMB tras una cancelación tardía, protege los secretos guardados frente a exposiciones en la interfaz o registros y refuerza la extracción de archivos, las defensas SSRF y los límites de peticiones WebUI.

## CineRename v0.5.15

Publicado el 2026-11-06.

### Cambios destacados

- En macOS, CineRename puede conectarse automáticamente a un recurso SMB configurado antes de transferir archivos al NAS y, si lo deseas, desconectarlo cuando el lote termine correctamente.

## CineRename v0.5.14

Publicado el 2026-11-04.

### Cambios destacados

- Avisa cuando un archivo o el mismo contenido ya existe en el destino, con una opción explícita para conservar otra versión.
- Corrige los archivos ya trasladados que aparecían como ausentes al actualizar un lote parcial.
- Mejora la presentación de Studio y de los informes de actividad en ventanas pequeñas y en los distintos idiomas.
- Añade comandos a los menús de macOS para importar archivos, navegar por la aplicación y acceder a la ayuda.

## CineRename v0.5.13

Publicado el 2026-10-28.

### Cambios destacados

- Mejora la cancelación y el reinicio de lotes, con una restauración de archivos más fiable y mensajes de recuperación más claros.
- Los informes de actividad de Studio se pueden ocultar durante el procesamiento y volver a abrir desde la barra de estado.

## CineRename v0.5.12

Publicado el 2026-10-28.

### Cambios destacados

- Corrige un fallo al iniciar en Mac al eliminar la dependencia de una biblioteca externa de Homebrew.
- Mejora la fiabilidad del reinicio después de una actualización en macOS.
- Mejora la conservación del texto copiado al portapapeles en Linux.

## CineRename v0.5.11

Publicado el 2026-10-28.

### Cambios destacados

- Corrige los bloqueos al iniciar en macOS Apple Silicon (chips de la serie M) debidos al Hardened Runtime con firmas ad-hoc.
- Elimina las solicitudes repetidas de contraseña del llavero de macOS al iniciar y al acceder a credenciales.
- Restaura la copia nativa instantánea en el portapapeles para registros, configuraciones y diagnósticos en la pestaña Soporte.

## CineRename v0.5.10

Publicado el 2026-10-27.

### Cambios destacados

- Studio sigue accesible durante el procesamiento automático y conserva un resumen al terminar el lote.
- La restauración de las preferencias visuales y el reinicio después de una actualización son más fiables.
- La recuperación tras interrupciones al mover archivos o deshacer operaciones es más robusta.
- Las importaciones grandes responden mejor, incluidos los archivos comprimidos con muchos ficheros.

## CineRename v0.5.9

Publicado el 2026-10-26.

### Cambios destacados

- Los archivos de los ZIP se muestran antes de que termine la importación, con un progreso más preciso de la extracción y la verificación de la caché.
- Studio utiliza la fuente y el preajuste guardados para buscar coincidencias, conservando tus elecciones al añadir archivos o actualizar las coincidencias.
- El guardado de ajustes y el acceso al llavero de macOS son más fiables, con menos solicitudes repetidas de contraseña.

## CineRename v0.5.8

Publicado el 2026-10-23.

### Cambios destacados

- Jikan / MyAnimeList se incorpora a las fuentes de anime y episodios, sin cuenta ni clave API personal. AniList, Kitsu o Jikan pueden elegirse como fuente de anime predeterminada.
- Al volver a abrir la aplicación, las carpetas vigiladas recuperan los archivos añadidos mientras estaba cerrada, con mayor fiabilidad y menos duplicados.
- El progreso de las transferencias refleja la cantidad de datos transferidos y la barra de estado muestra el nuevo nombre del archivo.
- Diversas correcciones en Studio, la navegación, la apariencia al iniciar, el guardado de ajustes y las traducciones de la interfaz.

## CineRename v0.5.7

Publicado el 2026-10-18.

### Cambios destacados

- Elija un destino guardado para los archivos seleccionados directamente en Studio, con una vista previa de la ruta y sin cambiar sus ajustes de automatización.
- Consulte las novedades traducidas sin conexión haciendo clic en la versión instalada.
- Los ajustes siguen disponibles mientras se inicializa el índice local al arrancar.

## CineRename v0.5.6

Publicado el 2026-10-16.

### Cambios destacados

- Preajustes con destinos separados para películas, series y anime.
- Progreso más preciso y mejor cancelación de transferencias de archivos grandes.
- Mejoras en la integridad de los instaladores de macOS.
- Notificaciones de actualización más claras y discretas.

## CineRename v0.5.5

Publicado el 2026-10-15.

### Cambios destacados

- **Compatibilidad NAS / SMB en macOS**: añade una alternativa cuando el volumen de red no admite el renombrado exclusivo, durante la preparación, la finalización, la recuperación y la acción de deshacer.
- **Copias a volúmenes de red**: la copia puede continuar si el destino no admite explícitamente conservar los permisos POSIX; los errores reales de acceso y de entrada/salida siguen deteniendo la operación.
- **Plantillas de nombres**: admite espacios dentro de etiquetas como `{ title }` y conserva el texto parecido a etiquetas que forma parte de los títulos.
- **Información técnica**: corrige la detección de profundidad de bits de vídeo en formatos como NV12 y en archivos que indican una profundidad bruta desconocida.
- **Sincronización de subtítulos**: corrige un desbordamiento con desplazamientos grandes y mejora la precisión de la corrección de deriva en duraciones largas.
- **Caché de archivos comprimidos**: evita fallos durante la limpieza cuando los marcadores contienen fechas fuera de rango.
- **Seguridad**: actualiza las dependencias TLS y de la interfaz y bloquea las redirecciones automáticas de los hooks y las solicitudes de actualización de Plex/Jellyfin para proteger los datos de autenticación. Configure directamente la URL final del servicio.
- **Rendimiento**: reduce las asignaciones de memoria al ordenar rutas de forma natural y generar nombres desde plantillas.
- **Estadísticas de uso**: restaura la atribución entre el sitio web y la aplicación y añade eventos de navegación entre pantallas y ajustes.

## CineRename v0.5.4

Publicado el 2026-09-13.

### Cambios destacados

- Localización completa en español y chino simplificado: traducción integral de la aplicación, detección automática del idioma del sistema y búsqueda de subtítulos dedicada.
- Compatibilidad con NAS Synology y Docker: soluciona el inicio del servidor WebUI (puerto 8787) y elimina los reinicios en bucle en kernels de Linux sin soporte Landlock.
- Recursos de red de Windows (UNC): resuelve el falso aviso «el archivo ya no está disponible en el disco» al renombrar en carpetas compartidas (\\servidor\recurso).
- Rutas largas y soporte en la nube: compatibilidad nativa con rutas de más de 260 caracteres en Windows y mayor estabilidad con carpetas sincronizadas (OneDrive, Dropbox).

## CineRename v0.5.3

Publicado el 2026-09-12.

### Cambios destacados

- Habilita los tokens de MediaInfo (`{resolution}`, `{source}`, `{video_codec}`, `{audio_codec}`, `{audio_language}`, `{dynamic_range}`, `{bit_depth}`) de forma nativa y permanente en todos los sistemas operativos, solucionando las limitaciones previas en Windows.
- Optimiza el editor de plantillas con acceso directo a todos los tokens técnicos, previsualización en tiempo real y unos ajustes avanzados más claros y simplificados.
- Incorpora un sistema persistente de alertas de actualización con banner superior, widget en la barra lateral e indicadores directos en la barra de estado.
- Armoniza la tipografía y coherencia lingüística en francés e inglés (espacios de no separación, apóstrofos y terminología técnica).
- Actualiza la documentación completa para la CLI portátil, el servidor headless y las instalaciones en NAS y Docker.

## CineRename v0.5.2

Publicado el 2026-09-03.

### Cambios destacados

- Hace que las carpetas vigiladas sean totalmente resistentes: los discos desconectados o rutas inaccesibles ya no bloquean la vigilancia ni la gestión de carpetas.
- Elimina definitivamente los bucles infinitos de reimportación de subtítulos en descargas manuales, Modo Automático y renombrado de archivos adjuntos.
- Mejora la ergonomía en segundo plano: la detección de nuevos archivos ya no cambia de pantalla ni cierra diálogos de revisión abiertos.
- Resuelve la carga infinita y el bloqueo de cierre en el visor de subtítulos.
- Optimiza la barra de herramientas del Studio con contadores de estado detallados y alineación perfecta de acciones por fila.
- Corrige el posicionamiento y desbordamiento de los menús desplegables de selección.
- Reduce el consumo de CPU en reposo en el coordinador de estabilidad de archivos.
- Enriquece la pestaña de carpetas vigiladas con apertura directa en el gestor de archivos nativo y edición de etiquetas personalizadas.

## CineRename v0.5.1

Publicado el 2026-09-02.

### Cambios destacados

- Hace más seguros los renombrados al mejorar la recuperación y la reversión cuando se interrumpe un movimiento, una copia o un renombrado.
- Hace más fiable el historial, para revisar acciones completadas y deshacer cambios con más tranquilidad.
- Mejora el actualizador integrado con comprobaciones de firma más estrictas y un reinicio más seguro después de instalar una actualización.
- Importante en macOS: los usuarios en 0.5.0 deben instalar 0.5.1 manualmente desde el DMG o PKG; Windows y Linux pueden seguir usando el actualizador integrado.
- Mantiene un comportamiento de renombrado coherente entre la aplicación de escritorio, la CLI, los builds NAS y los archivos Docker.
- Mejora la estabilidad diaria de la interfaz.
- Añade descargas más claras y archivos de verificación para elegir el instalador correcto y comprobarlo si hace falta.

## CineRename v0.5.0

Publicado el 2026-07-09.

### Cambios destacados

- Renombra y organiza peliculas, series y anime con una vista previa segura antes de tocar los archivos.
- Perfiles Plex, Jellyfin y Kodi listos para usar, con carpetas multimedia y formatos capaces de incluir IDs.
- Soporte de anime con numeracion absoluta, busqueda AniList/Kitsu y titulos de episodios localizados mediante TheTVDB cuando estan disponibles.
- Exportaciones dry-run, historial de renombrado y undo/rollback para trabajar bibliotecas grandes con mas confianza.
- Busqueda de subtitulos con OpenSubtitles, seleccion de idioma, vista previa, conversion y herramientas de ajuste de tiempo.
- Auditoria de biblioteca, generacion NFO, descarga de poster/fanart y archivos de metadatos para servidores multimedia.
- Carpetas vigiladas, pipeline automatico prudente, integraciones qBittorrent / Transmission / JDownloader y flujos Pre-Arr.
- CLI headless, WebUI, TUI, scheduler, archivos NAS y Docker para uso en servidores.

<!-- CINERENAME_RELEASE_HISTORY_END -->
