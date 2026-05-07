# Brava Coffee & Brunch — Web

Web one-page de la cafetería **Brava Coffee & Brunch** (C. Mayor 71, La Ñora, Murcia).

Esta documentación explica **cómo está hecha la web y cómo modificarla** sin necesidad de tener experiencia avanzada en desarrollo. Si solo quieres cambiar texto o fotos, salta directamente a la sección [Tareas comunes](#tareas-comunes).

---

## Índice

1. [Stack y filosofía](#stack-y-filosofía)
2. [Estructura de archivos](#estructura-de-archivos)
3. [Cómo abrir y previsualizar la web](#cómo-abrir-y-previsualizar-la-web)
4. [Tareas comunes](#tareas-comunes)
   - Cambiar la foto del hero
   - Cambiar la foto de "Nosotros"
   - Cambiar fotos de la galería
   - Editar la carta (precios, platos, etiquetas)
   - Cambiar el horario
   - Cambiar el teléfono / dirección / Instagram
   - Cambiar los textos de las reseñas
5. [Personalización visual](#personalización-visual)
   - Paleta de colores
   - Tipografías
6. [Cómo está organizada la web por secciones](#cómo-está-organizada-la-web-por-secciones)
7. [JavaScript — qué hace cada bloque](#javascript--qué-hace-cada-bloque)
8. [SEO y rendimiento](#seo-y-rendimiento)
9. [Compatibilidad y accesibilidad](#compatibilidad-y-accesibilidad)
10. [Subir la web a internet](#subir-la-web-a-internet)
11. [Solución de problemas](#solución-de-problemas)

---

## Stack y filosofía

- **HTML, CSS y JavaScript puros** (vanilla). Sin frameworks, sin Bootstrap, sin jQuery, sin npm.
- **Una sola página** (`index.html`) con secciones que se navegan por ancla (`#carta`, `#galeria`, etc.).
- **Sin dependencias externas** salvo Google Fonts (Cormorant Garamond + Jost).
- Diseñada para que cualquier persona con conocimientos básicos pueda **abrir un archivo y editar texto**.

---

## Estructura de archivos

```
brava-coffee/
├── index.html         ← La web entera (estructura + contenido)
├── README.md          ← Este archivo
├── css/
│   └── style.css      ← Todos los estilos (colores, espacios, animaciones)
├── js/
│   └── main.js        ← Toda la interactividad (tabs, lazy load, scroll, etc.)
└── img/
    ├── README.txt     ← Notas sobre las fotos
    ├── hero.jpg       ← Foto principal (aparece arriba del todo)
    ├── gallery-1.jpg  ← Foto de la sección "Nosotros"
    ├── gallery-2.jpg  → gallery-10.jpg  ← 9 fotos de la galería
    └── brava-XX.jpg   ← Originales sin renombrar (quedan como respaldo)
```

---

## Cómo abrir y previsualizar la web

**Opción 1 — Doble clic en `index.html`**

El navegador la abre directamente. Funciona pero algunas cosas (carga de imágenes lazy, `fetch`) pueden comportarse raro porque se sirve con protocolo `file://`.

**Opción 2 (recomendada) — Servidor local de un comando**

Si tienes Python instalado, abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Python 3
python -m http.server 8000
```

Luego abre `http://localhost:8000` en el navegador. Con esto la web se sirve como si estuviera en internet.

**Si usas VS Code:** instala la extensión **Live Server** y haz clic derecho sobre `index.html` → *"Open with Live Server"*. Es lo más cómodo: cada vez que guardes un archivo, el navegador se recarga solo.

---

## Tareas comunes

### Cambiar la foto del hero

1. Sube tu foto a la carpeta `img/` con el nombre **`hero.jpg`** (sustituirá la actual).
2. Recarga la web. Listo.

Si quieres usar **otro nombre** (por ejemplo `img/hero-verano.jpg`), edita en `index.html` esta línea:

```html
<section class="hero" id="inicio" data-hero-src="img/hero.jpg">
```

Cambia el `data-hero-src` por la ruta nueva. El JavaScript se encarga del resto (la carga con prioridad alta para que se vea cuanto antes).

**Recomendaciones para la foto del hero:**
- Mínimo 1800px de ancho.
- Mejor si la parte importante (cartel, persona, etc.) está bien definida.
- Si la foto es vertical, en pantallas anchas se recortará. Por defecto se ancla **arriba al centro** (`object-position: center top` en `css/style.css`). Si tu foto necesita otro encuadre, busca este bloque en `style.css`:

```css
.hero-bg img {
  object-position: center top;  /* cambia esto */
}
```

Valores típicos: `center center`, `center bottom`, `25% center`, `75% top`...

---

### Cambiar la foto de "Nosotros"

1. Sustituye el archivo `img/gallery-1.jpg` por tu foto nueva (mismo nombre).
2. Edita el `alt` en `index.html` para que describa la nueva foto:

```html
<img class="lazy-img"
     data-src="img/gallery-1.jpg"
     alt="Equipo de Brava Coffee & Brunch en la barra del local"
     loading="lazy"
     decoding="async" />
```

El `alt` es importante para accesibilidad y SEO.

---

### Cambiar fotos de la galería

La galería tiene **9 espacios** (slots). Cada uno usa un archivo con nombre fijo:

| Posición | Archivo |
|----------|---------|
| 1 | `img/gallery-2.jpg` |
| 2 | `img/gallery-3.jpg` |
| 3 | `img/gallery-4.jpg` |
| ... | ... |
| 9 | `img/gallery-10.jpg` |

Para cambiar una foto: simplemente **sustituye el archivo** por uno con el mismo nombre.

Cada slot tiene una **caption** (texto que aparece al pasar el ratón por encima) y un **alt text**. Edita ambos en `index.html` dentro del bloque `<div class="masonry">`. Ejemplo:

```html
<figure class="m-item reveal">
  <picture>
    <img class="lazy-img" data-src="img/gallery-2.jpg"
         alt="Bagel de semillas con salmón ahumado, aguacate y queso crema"
         loading="lazy" decoding="async" />
  </picture>
  <figcaption>Bagel de salmón</figcaption>
</figure>
```

**Tamaños de algunos slots son más grandes** (slots 1, 3, 5 y 8 ocupan dos filas de alto). Si quieres cambiar el patrón, edita en `style.css`:

```css
.m-item:nth-child(1) { grid-row: span 2; }   /* alto */
.m-item:nth-child(2) { grid-row: span 1; }   /* normal */
/* ...etc */
```

---

### Editar la carta (precios, platos, etiquetas)

La carta está en `index.html` dentro de `<section class="menu" id="carta">`. Hay 4 paneles (uno por cada tab): **Desayunos, Cafés, Brunch, Meriendas**.

Cada plato es un `<article class="dish">`. Estructura tipo:

```html
<article class="dish reveal">
  <div class="dish-top">
    <h3>Tostada Brava</h3>
    <span class="dish-sep" aria-hidden="true"></span>
    <span class="price">3,80 €</span>
  </div>
  <p>Aguacate, queso fresco, semillas y un toque especial. La nuestra de toda la vida.</p>
  <span class="dish-tag">La de la casa</span>
</article>
```

- **Cambiar nombre, precio, descripción**: edita el texto dentro de las etiquetas.
- **Añadir un plato**: copia un `<article>` entero y pégalo donde quieras dentro del mismo panel. Modifica el contenido.
- **Quitar un plato**: borra el `<article>` entero.
- **Etiqueta especial (badge)**: añade `<span class="dish-tag">Mi etiqueta</span>` antes del cierre `</article>`. La hay también en versión "vegana": `<span class="dish-tag dish-tag--vegan">Vegano</span>`.

> **Nota:** las clases `reveal d1`, `reveal d2`... que ves en algunas cards solo controlan el **stagger** de la animación de entrada (cada una entra 100ms más tarde). Puedes ignorarlas o copiarlas tal cual.

**Cambiar el nombre de los tabs**: edita el texto entre los `<button class="menu-tab">`.

---

### Cambiar el horario

Hay **dos lugares** donde está el horario y deben coincidir:

**1) En la tabla visible al usuario** (`index.html`, sección `#contacto`):

```html
<dl class="hours" id="hoursList">
  <div data-day="1"><dt>Lunes</dt><dd>8:00 — 20:30</dd></div>
  <div data-day="2"><dt>Martes</dt><dd>8:00 — 20:30</dd></div>
  ...
</dl>
```

Edita los `<dd>` con el horario nuevo. **No cambies los `data-day`** (1=Lunes, 2=Martes, ..., 0=Domingo) porque eso es lo que usa el JavaScript para resaltar el día actual.

**2) En el JavaScript** (`js/main.js`), busca el bloque `schedule`:

```js
const schedule = {
  0: [9, 0, 15, 0],     // Domingo: abre 9:00, cierra 15:00
  1: [8, 0, 20, 30],    // Lunes:   abre 8:00, cierra 20:30
  2: [8, 0, 20, 30],    // Martes
  ...
};
```

Formato: `[hora_apertura, minuto_apertura, hora_cierre, minuto_cierre]` en formato 24h.

Esto es lo que detecta automáticamente si el local está **abierto o cerrado** y muestra el badge verde "ABIERTO AHORA" o el badge terracota "CERRADO".

**3) También conviene actualizar el JSON-LD** (en el `<head>` de `index.html`) — esto es para que Google muestre el horario correcto en los resultados de búsqueda:

```json
"openingHoursSpecification": [
  { "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "08:00", "closes": "20:30" },
  { "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Saturday",
    "opens": "09:00", "closes": "20:30" },
  { "@type": "OpeningHoursSpecification",
    "dayOfWeek": "Sunday",
    "opens": "09:00", "closes": "15:00" }
]
```

---

### Cambiar el teléfono / dirección / Instagram

El teléfono **`692 93 11 74`** aparece en varios sitios — para no olvidar ninguno, abre `index.html` y haz **buscar y reemplazar** (`Ctrl+H`):

- Buscar: `+34692931174` → reemplazar por el nuevo (en formato internacional, sin espacios, dentro de `tel:` y JSON-LD).
- Buscar: `692 93 11 74` → reemplazar por el visible (con espacios, para mostrar al usuario).

Lo mismo para Instagram (`@hellobravaes` y `https://www.instagram.com/hellobravaes`) y la dirección (`C. Mayor, 71`, `30830`, `La Ñora`).

Y para el enlace de Google Maps, busca `Brava+Coffee+and+Brunch+C.+Mayor+71+La+Ñora+Murcia` y reemplázalo si cambias de dirección.

---

### Cambiar los textos de las reseñas

En `index.html`, sección `<section class="reviews">`. Cada reseña es un `<article class="review">`:

```html
<article class="review reveal d1">
  <div class="stars" data-stars="5" aria-label="5 de 5 estrellas"></div>
  <blockquote>El mejor desayuno de La Ñora sin duda...</blockquote>
  <div class="who">
    <span class="avatar">M</span>
    <div>
      <b>María G.</b>
      <span>Hace 2 semanas</span>
    </div>
  </div>
</article>
```

- **Estrellas**: cambia `data-stars="5"` por el número que quieras (1-5).
- **Texto**: edita el contenido del `<blockquote>`.
- **Nombre y fecha**: el `<b>` y el `<span>` de abajo.
- **Avatar**: la **inicial** dentro del `<span class="avatar">`. El fondo es terracota claro automáticamente.

Para cambiar la valoración media (el "4.1" grande), edita en el HTML:

```html
<div class="rating-num">4.1</div>
<div class="rating-meta">
  <div class="stars" id="ratingStars" aria-label="4.1 de 5 estrellas"></div>
  <span>9 reseñas en Google</span>
</div>
```

Si cambias de 4.1 a otro valor, también ajusta el JavaScript (`js/main.js`, busca "Rating agregado") para que el número de estrellas llenas/medias cuadre.

---

## Personalización visual

### Paleta de colores

Todos los colores están centralizados en `css/style.css`, al principio, en el bloque `:root`. Para cambiar un color, **edítalo aquí una sola vez** y se actualiza en toda la web:

```css
:root {
  --cream: #FAF6EF;            /* fondo principal */
  --cream-deep: #F3EDE3;       /* fondo de la carta */
  --cream-warm: #EDE5D8;       /* fondo de reseñas */
  --espresso: #1E110A;         /* texto principal */
  --espresso-deep: #1C1007;    /* placeholder hero */
  --terracotta: #C4622D;       /* color de marca */
  --terracotta-soft: #F5DDCB;  /* fondos suaves, badges, today */
  --terracotta-dark: #8A431D;  /* texto sobre fondo terracota suave */
  --green-open: #4A7C59;       /* badge "abierto ahora" */
  --gold: #C9903A;             /* acentos dorados */
  --gold-bright: #C9A84C;      /* estrellas de reseñas */
  /* ... */
}
```

### Tipografías

Se cargan desde Google Fonts en el `<head>`:

- **Cormorant Garamond** (serif elegante) → títulos, precios, citas.
- **Jost** (sans-serif limpia) → texto del cuerpo.

Si quieres cambiarlas:
1. Busca el font que quieras en [fonts.google.com](https://fonts.google.com/) y copia el `<link>`.
2. Reemplaza el `<link>` actual en `index.html`.
3. Actualiza los nombres en `css/style.css`:

```css
:root {
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Jost', -apple-system, system-ui, sans-serif;
}
```

---

## Cómo está organizada la web por secciones

Mirando `index.html` de arriba a abajo:

1. **`<head>`** — meta tags (SEO, Open Graph, Twitter Card), canonical, Schema.org JSON-LD, fuentes.
2. **`<header class="nav">`** — barra de navegación + menú móvil.
3. **`<section class="hero" id="inicio">`** — pantalla inicial con foto y título grande.
4. **`<section class="about" id="nosotros">`** — texto + foto del equipo + cita destacada + estadísticas.
5. **`<section class="menu" id="carta">`** — tabs con desayunos, cafés, brunch, meriendas.
6. **`<section class="gallery" id="galeria">`** — grid de 9 fotos + CTA Instagram.
7. **`<section class="reviews">`** — valoración media + 3 reseñas + CTA "Déjanos tu reseña".
8. **`<section class="contact" id="contacto">`** — info de contacto, horario, badge abierto/cerrado, mapa de Google.
9. **`<footer>`** — logo, columnas (Navegación, Contacto), redes sociales, copyright.

Cada sección está marcada con un comentario `<!-- ============ NOMBRE ============ -->` para encontrarla rápido.

---

## JavaScript — qué hace cada bloque

`js/main.js` está dividido en **11 bloques numerados y comentados**:

1. **Hero loader** — carga la foto del hero con prioridad alta (`fetchpriority="high"`) y fade-in suave.
2. **Lazy loader real** — todas las imágenes con `class="lazy-img"` se cargan solo cuando están a punto de aparecer en pantalla (200px de margen). Ahorra ancho de banda.
3. **Sticky nav** — la barra de navegación cambia de fondo cuando haces scroll.
4. **Menú móvil** — abre/cierra el menú hamburguesa y bloquea el scroll del body.
5. **Smooth scroll** — al hacer clic en un enlace `#carta`, baja con animación suave (respeta `prefers-reduced-motion`).
6. **Reveal on scroll** — cada elemento con `class="reveal"` aparece con fade + desplazamiento cuando entra en pantalla.
7. **Nav active state** — marca con color terracota el link de la sección que se está viendo.
8. **Tabs de la carta** — cambia entre Desayunos / Cafés / Brunch / Meriendas.
9. **Estrellas SVG** — pinta las estrellas de las reseñas en color dorado.
10. **Today highlight + Open/Closed** — resalta el día actual en el horario y muestra el badge verde "abierto" o terracota "cerrado".
11. **Año dinámico del footer** — pone automáticamente el año actual en el copyright.

---

## SEO y rendimiento

### SEO ya configurado

- ✅ `<title>` y `<meta name="description">` optimizados para "cafetería especialidad La Ñora Murcia".
- ✅ **Open Graph** completo (`og:title`, `og:description`, `og:image`, `og:url`, dimensiones).
- ✅ **Twitter Card** (`summary_large_image`).
- ✅ **`<link rel="canonical">`** apuntando a `https://bravacoffee.es/`.
  > ⚠️ **Cuando publiques** la web en otro dominio, actualiza esta URL — y también las que aparecen en los `og:url` y `og:image`.
- ✅ **Schema.org JSON-LD** tipo `CafeOrCoffeeShop` con dirección, teléfono, horario, geo, redes sociales y rating. Esto es lo que hace que Google muestre la ficha del local en los resultados.
- ✅ Atributos `alt` descriptivos en todas las imágenes.

### Rendimiento ya configurado

- ✅ **Hero con `fetchpriority="high"`** — la foto principal carga cuanto antes (mejora el LCP).
- ✅ **Resto de imágenes con `loading="lazy"`** — solo se cargan cuando se van a ver.
- ✅ **`<picture>` + lazy loader real con IntersectionObserver** — incluso más eficiente que el lazy nativo.
- ✅ **Scripts con `defer`** — no bloquean el renderizado.
- ✅ **Fuentes con `display=swap`** — el texto se ve enseguida con la fuente del sistema mientras carga la fuente bonita (evita FOIT).
- ✅ **`preconnect`** a Google Fonts — ahorra el handshake DNS/TLS.

### Para optimizar más (opcional)

- Comprime las imágenes con [squoosh.app](https://squoosh.app/) o [tinypng.com](https://tinypng.com/). El hero de 700KB se puede reducir a ~200KB sin pérdida visible.
- Convierte a **WebP** y usa `<source>` dentro de `<picture>`:

  ```html
  <picture>
    <source srcset="img/hero.webp" type="image/webp" />
    <img class="lazy-img" data-src="img/hero.jpg" ... />
  </picture>
  ```

---

## Compatibilidad y accesibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (últimas 2 versiones). En navegadores muy antiguos sin `IntersectionObserver`, los elementos se muestran sin animación pero todo funciona.
- **Móvil**: responsive desde 320px. Hay 3 breakpoints en `style.css`: `1024px`, `768px`, `480px`.
- **Accesibilidad**:
  - Toda la imaginería tiene `alt`.
  - Los iconos decorativos llevan `aria-hidden="true"`.
  - Los enlaces de teléfono/Maps tienen `aria-label`.
  - Las tabs de la carta tienen `role="tab"` + `aria-selected`.
  - La web respeta `prefers-reduced-motion` (si el usuario tiene activado "menos movimiento" en su sistema, las animaciones se desactivan).

---

## Subir la web a internet

Como es 100% estática, puedes alojarla **gratis** en muchos sitios:

| Opción | Cómo |
|---|---|
| **Netlify Drop** | Arrastra la carpeta entera a [netlify.com/drop](https://app.netlify.com/drop). Sale online en 30 segundos. |
| **Vercel** | `npm i -g vercel` → `vercel` desde la carpeta del proyecto. |
| **GitHub Pages** | Sube los archivos a un repo y activa Pages en *Settings → Pages*. |
| **Cloudflare Pages** | Conecta un repo de GitHub y deploy automático. |
| **Tu propio hosting** (Hostinger, Webempresa, etc.) | Sube los 3 archivos + carpeta `img/` por FTP. |

Cuando publiques, **actualiza el dominio** en estos sitios:
- `<link rel="canonical" href="https://bravacoffee.es/">` — pon tu dominio real.
- `<meta property="og:url" content="...">` — idem.
- `<meta property="og:image" content="https://bravacoffee.es/img/hero.jpg">` — idem.
- En el JSON-LD: `"url"`, `"@id"`, `"image"`.

---

## Solución de problemas

### "Las imágenes no se ven"

- Comprueba que los archivos existen en `img/` con los nombres exactos (`hero.jpg`, `gallery-1.jpg`, etc.).
- Comprueba mayúsculas/minúsculas: en Windows da igual, en internet **NO** (`Hero.jpg` ≠ `hero.jpg`).
- Si solo falla una, en su lugar verás el **placeholder oscuro**. La web no se rompe, solo no muestra esa imagen.

### "Aparece el placeholder oscuro pero ya he subido la foto"

- Limpia caché del navegador (`Ctrl+F5` o `Cmd+Shift+R`).
- Comprueba la consola del navegador (`F12` → pestaña Network) y mira si la imagen está dando 404.

### "El badge ABIERTO AHORA / CERRADO no es correcto"

- Comprueba la hora del sistema del usuario (el JS usa `new Date()`, que es la hora local del navegador).
- Comprueba que el horario en `js/main.js` (objeto `schedule`) coincide con el del HTML.

### "El día actual no se resalta"

- Comprueba que las filas del horario tienen `data-day="1"` ... `data-day="0"` (Domingo es 0, no 7).

### "Los enlaces del menú no llevan a la sección correcta"

- Los enlaces son `#inicio`, `#carta`, `#galeria`, `#nosotros`, `#contacto`. Las secciones tienen el `id` correspondiente. Si renombras una, hazlo en ambos sitios.

### "El menú móvil (hamburguesa) no abre"

- Verifica que `js/main.js` está cargado (`F12` → Console — no debería haber errores).
- En móvil real, recarga sin caché.

---

## Créditos

- Diseño y desarrollo: vanilla HTML/CSS/JS, sin frameworks.
- Tipografías: Cormorant Garamond + Jost (Google Fonts).
- Iconos: SVGs inline (sin librerías).
