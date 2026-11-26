# Los 12 sonidos de Granada

Web estática de la programación de Música (1.º ESO) con Granada como eje temático y la
situación de aprendizaje de la Unidad 11, *Granada suena en el siglo XXI*.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: eje temático y acceso a la SdA |
| `programacion.html` | Las 12 unidades («los 12 sonidos»), con sonido |
| `sda-*.html` | Las 7 subpáginas de la situación de aprendizaje |
| `css/styles.css` | Estilos y paleta (variables al principio) |
| `js/layout.js` | Menú, pie y navegación «anterior / siguiente» compartidos |
| `js/sonidos.js` | Datos de las 12 unidades y audio (Web Audio API) |
| `docs/situacion-de-aprendizaje.pdf` | PDF original para descargar |

## Verla en local

```powershell
python -m http.server 8123
```

y abrir http://localhost:8123

## Publicarla gratis (GitHub Pages)

1. Crear un repositorio nuevo en GitHub y subir el contenido de esta carpeta.
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
3. En un par de minutos estará en `https://<usuario>.github.io/<repositorio>/`.
