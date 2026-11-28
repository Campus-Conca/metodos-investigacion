# Métodos de investigación · sitio del estudiante

Esta carpeta NO se edita a mano: sale de `herramientas/armar-sitio/armar.py` del proyecto del curso
(`~/proyectos/metodos-curso`, que no se publica). Para actualizar: correr `armar.py`, copiar
`sitio/publico/` aquí con `rsync --delete` (conservando `.git`, `wrangler.jsonc`, `.assetsignore` y este
archivo) y subir a los dos remotos:

- `origin` → `pas-web/metodos-investigacion` (GitHub Pages)
- `conca` → `Campus-Conca/metodos-investigacion` (Cloudflare Workers, cuenta campusconcauaq)
