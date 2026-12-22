# Portafolio de Erika Teresa Ortega Estrada

Sitio estático de una sola página: perfil profesional, experiencia laboral,
carrusel de cartones, formación y contacto. Sin servicios ni precios.

## Publicar en GitHub Pages

1. En el repositorio, entra a **Settings → Pages**.
2. En **Build and deployment**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
4. La dirección quedará como
   `https://ricardoruizz.github.io/erika-ortega-portafolio/`.

## Imágenes por agregar

Coloca los archivos en `assets/img/` con estos nombres exactos:

- `erika-perfil.webp` — foto o autorretrato cuadrado.
- `carton-01.webp` a `carton-05.webp` — cartones del carrusel.

Recomendación: exportar en WebP, máximo 1600 px de ancho para cartones y
800 px para el retrato. Mientras un archivo no exista, el sitio muestra un
bloque de respaldo con el título correspondiente.

Para cambiar títulos o contextos del carrusel, edita el arreglo `cartones`
al inicio del `<script>` en `index.html`.
