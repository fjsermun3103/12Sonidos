# 🎶 Los 12 sonidos de Granada

Web de una programación didáctica de **Música para 1.º de ESO** (Andalucía · LOMLOE) que usa Granada como eje temático: doce unidades, cada una con su propio audio, y la situación de aprendizaje completa de la Unidad 11, *Granada suena en el siglo XXI*.

**🔗 Web publicada:** https://fjsermun3103.github.io/12Sonidos/

![Portada de la web: paisaje ilustrado de Sierra Nevada, la Alhambra y el Albaicín](img/captura-portada.png)

## Contexto

Es un proyecto real con un cliente real. Un grupo del Máster de Profesorado de Música de la Universidad de Granada necesitaba presentar su situación de aprendizaje en formato web. Su referencia era una web de Webnode, y querían algo más moderno, con identidad granadina y gratis de publicar.

El contenido didáctico (unidades, situación de aprendizaje, textos del equipo y del centro) es del grupo del máster. **El diseño, las ilustraciones y el desarrollo de la web son míos.**

## Qué incluye

- **11 páginas**: inicio, equipo, contexto del centro, la programación con las 12 unidades y 7 subpáginas de la situación de aprendizaje (concreción curricular, secuenciación de 8 sesiones, metodología, ODS, atención a la diversidad y evaluación con rúbrica).
- **Reproductor de audio** para cada una de las 12 unidades, con barra de progreso en la que se puede pulsar para saltar a otro momento.
- **Ilustraciones SVG propias** (Sierra Nevada, la Alhambra, el Albaicín) y un patrón de azulejo generado con CSS.
- **Galería de fotos** del centro con visor ampliado.
- **Documentos descargables**: la situación de aprendizaje (versión extendida y reducida) y el Plan del Centro.
- **Diseño adaptable** a móvil, tableta y escritorio.

## Tecnología

HTML, CSS y JavaScript **sin frameworks ni paso de compilación**, publicado en **GitHub Pages**.

Es una web de contenido estático, así que React o un generador de sitios solo añadirían dependencias y un proceso de build que mantener. Basta con abrir el repositorio y editar.

## Decisiones técnicas

| Problema | Solución |
|---|---|
| La cabecera, el pie y la navegación se repiten en 11 páginas | `js/layout.js` los genera a partir del atributo `data-page` del `<body>`: un solo sitio que editar, sin herramientas de plantillas |
| 12 audios que no deben ralentizar la carga de la página | Un único objeto `Audio` compartido con `preload="none"`: no se descarga nada hasta que se pulsa *Escuchar*, y al reproducir una unidad se para la anterior |
| Animaciones al hacer scroll sin penalizar el rendimiento | `IntersectionObserver` en lugar de escuchar el evento `scroll`, y se respeta `prefers-reduced-motion` |
| Visor de fotos accesible | Elemento nativo `<dialog>` con `showModal()`: el foco, la tecla Esc y el fondo vienen incluidos sin librerías |
| Que funcione tanto en `/12Sonidos/` como en un dominio propio | Todas las rutas son relativas |
| Paleta coherente en toda la web | Variables CSS inspiradas en Granada: azul nazarí, granate, oro, terracota y verde arrayán |

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: eje temático y acceso a la situación de aprendizaje |
| `equipo.html` | El equipo del máster |
| `contexto.html` | El centro educativo, galería de fotos y Plan del Centro |
| `programacion.html` | Las 12 unidades («los 12 sonidos»), cada una con su audio |
| `sda-*.html` | Las 7 subpáginas de la situación de aprendizaje |
| `css/styles.css` | Estilos y paleta (variables al principio) |
| `js/layout.js` | Menú, pie y navegación «anterior / siguiente» compartidos |
| `js/sonidos.js` | Datos de las 12 unidades y reproductor de audio |
| `js/galeria.js` | Visor de fotos ampliadas |
| `audio/` | Un audio por unidad |
| `img/` | Fotos, favicon y captura de la portada |
| `docs/` | PDF descargables |

## Verla en local

Hace falta un servidor local, porque los audios y los PDF no cargan bien abriendo el archivo directamente:

```powershell
python -m http.server 8123
```

y abrir http://localhost:8123
