# Erika Teresa Ortega Estrada

Portafolio de copywriting, UX writing, comunicación y cartón editorial. Reúne trayectoria profesional, notas periodísticas, contenidos SEO y campañas de agencia.

[Ver el sitio en GitHub Pages](https://ricardoruizz.github.io/erika-ortega-portafolio/)

## Desarrollo local

Abre `index.html` o ejecuta `python -m http.server 8000 --bind 127.0.0.1` desde la raíz y visita http://127.0.0.1:8000/. El sitio es estático y se publica desde la raíz sin compilación.

## Dónde editar

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Texto, navegación, enlaces, metadatos y ejemplos de agencia |
| `assets/css/style.css` | Diseño, animaciones y reglas adaptables por sección |
| `assets/js/main.js` | Inicialización y comportamiento de los componentes |
| `assets/img/` | Retrato, marca, cartones, campañas y vista previa social |

Para agregar un cartón, guarda el WebP en `assets/img/` y añade una entrada con ruta y texto alternativo al arreglo `cartones` de `initGallery`. La galería genera sus indicadores a partir de esa lista. Conserva las rutas relativas para que funcionen en el subdirectorio de GitHub Pages.

## Antes de publicar

1. Ejecuta `node --check assets/js/main.js` si tienes Node.js.
2. Comprueba el menú móvil, los filtros de notas y trayectoria y el acordeón de escritorio.
3. Abre un cartón, navega con las flechas, cierra con Escape y verifica el foco.
4. Comprueba el botón de copiar correo y la consola del navegador.

## Commits

Usa `tipo(área): verbo en presente + cambio concreto`. Separa los cambios de contenido de los de comportamiento cuando tengan objetivos distintos.

- `content(oem): destaca la entrevista a Olivares`
- `fix(galería): conserva el foco al cerrar un cartón`
- `refactor(js): separa los filtros del menú móvil`
