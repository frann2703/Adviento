# Nuestro pequeño diciembre — guía rápida

## Estructura
```
index.html        estructura (no hace falta tocarlo)
css/style.css     colores y tipografías (variables al inicio)
js/content.js     ✏️ TODO tu contenido va acá
js/app.js         lógica y animaciones
assets/img        tus fotos      assets/music  tus canciones
```

## Cómo editar
Abrí `js/content.js`. Arriba están los textos generales (`CONFIG`); abajo la lista `DAYS`, un bloque por día.
Para **probar** todo abierto: agregá `?preview` al final de la URL (ej. `index.html?preview`), o poné `unlockAll: true`.

## Tipos de sorpresa (copiá el bloque y cambiá `day`)
| type | campos |
|---|---|
| `letter` | `title`, `text` (lista de párrafos), `signature` |
| `gallery` | `title`, `images:[{src, caption}]` |
| `music` | `title`, `song`, `artist`, `src` (mp3) **o** `embed` (link embed de Spotify/YouTube), `note` |
| `video` | `title`, `youtube` (solo el ID) **o** `src` (mp4), `note` |
| `memory` | `title`, `date`, `text`, `images:["ruta"]` (opcional) |
| `quote` | `title`, `text`, `author` |
| `list` | `title`, `items:[...]` |
| `challenge` | `title`, `text`, `steps:[...]` |
| `message` | `title`, `button`, `text` (aparece difuminado hasta que toque) |

Podés usar HTML simple en los textos (`<em>`, `<br>`, `<a href="...">enlace</a>`).
El día 24 muestra además la pantalla final (`CONFIG.finale`) con lluvia de luces.

## Fotos y videos
Guardá las fotos en `assets/img` (mejor menos de 400 KB cada una, formato .jpg) y referencialas como `assets/img/nombre.jpg`. Evitá espacios y tildes en los nombres.

## Publicar gratis (GitHub Pages)
1. Creá una cuenta en github.com y un repositorio nuevo (público), por ejemplo `adviento`.
2. Subí **el contenido** de esta carpeta (botón *Add file → Upload files*), con `index.html` en la raíz.
3. En *Settings → Pages* elegí *Deploy from a branch → main → / (root) → Save*.
4. En 1–2 minutos tu enlace será `https://TU-USUARIO.github.io/adviento/`. Mandáselo a ella.

Alternativa: en vercel.com → *Add New Project* → importá el repositorio → *Deploy*.

## Consejos
- Los días futuros se bloquean solos según la fecha real del dispositivo.
- Lo que ella abrió se guarda en su navegador (aparece iluminado).
- Los navegadores bloquean el audio automático: la música ambiental arranca cuando toca el botón ♪.
- Colores: cambiá las variables al inicio de `css/style.css`.
