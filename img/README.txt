IMÁGENES — BRAVA COFFEE & BRUNCH
================================

Coloca aquí las fotos del local. Mientras no existan, la web muestra
placeholders oscuros con la paleta cálida de la marca (no se ven errores).

ARCHIVOS QUE LA WEB ESPERA
--------------------------

  hero.jpg        → Imagen principal del hero. Se carga con prioridad alta
                    (fetchpriority="high") porque es el LCP de la página.
                    Recomendado: horizontal, mínimo 1800px, espacio limpio
                    en la parte izquierda para que respire el texto.

  gallery-1.jpg   → Imagen de la sección "Nosotros" (vertical 4:5,
                    rincón cálido o detalle del local).

  gallery-2.jpg
  gallery-3.jpg
  gallery-4.jpg
  gallery-5.jpg
  gallery-6.jpg
  gallery-7.jpg
  gallery-8.jpg
  gallery-9.jpg
  gallery-10.jpg  → Fotos para la galería en grid (9 slots con tamaños
                    variables). Se cargan en lazy real (solo cuando entran
                    en pantalla).

CÓMO CAMBIAR LAS RUTAS
----------------------

Si quieres usar otros nombres o subcarpetas:

  - Hero:    edita el atributo data-hero-src en <section class="hero">
             dentro de index.html
  - Nosotros: edita data-src en el <img> de .about-img
  - Galería: edita data-src en cada <img class="lazy-img"> de .masonry

RECOMENDACIONES
---------------

- Formato JPG, calidad 80–85%
- Hero: 1800x1200 px aprox. (~250 KB)
- Galería: 800–1200 px de ancho (~120 KB)
- Paleta cálida, luz natural de mañana siempre que se pueda
- Si tienes WebP, mejor: cámbialos por <source type="image/webp"> dentro
  del <picture> existente
