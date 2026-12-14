# Mr. Camarón Bogotá — memoria del proyecto

Página web del restaurante de comida de mar **Mr. Camarón** (Barrio Modelia, Bogotá).
El usuario habla español: responde siempre en español, claro y sin tecnicismos.

## Reglas del dueño
- **No eliminar funcionalidades ni cambiar el diseño** salvo que lo pidan expresamente.
- **No exponer claves API ni credenciales** (nada de secretos en el repo ni en `vercel.json`).
- Antes de cambios grandes de diseño, preguntar.

## Dónde vive
- Repo que publica Vercel: **`ESTEBANMUNX/mrcamaronbgta`** (rama `main`). Cada push a `main` se publica solo en
  **https://mrcamaronbgta.vercel.app/** (tarda ~1 min).
- `ESTEBANMUNX/MRcamaron` es una copia antigua (no la usa Vercel). Si existe en la sesión, mantenerla igual.
- Aún no hay dominio propio. Cuando lo haya: conectarlo en Vercel → Settings → Domains y cambiar
  `mrcamaronbgta.vercel.app` por el dominio en `index.html` (canonical, og:url, og:image), `sitemap.xml` y `robots.txt`.

## Tecnología
- Sitio estático: un solo `index.html` con CSS y JS dentro. Sin build, sin npm, sin dependencias.
- Fuentes propias en `fonts/` (Anton para títulos, Inter variable para texto), precargadas.
- Imágenes WebP en `img/`: `h-ceviche-hoy.webp`, `h-sorbo.webp`, `h-papas.webp` (piezas de Instagram flotando en el inicio, esquinas redondeadas, formato vertical; clases `.p1/.p2/.p3`), `f-*.webp` (favoritos, 640×800),
  `g/00–19.webp` (galería, 880×1100; `g/02` = fachada, también en "Visítanos"), `logo-round.webp` (original 320 px), `logo-nav.webp` (128 px, el que usa la barra), `og.jpg`.
- `vercel.json`: cabeceras de seguridad (CSP solo `self`), caché de imágenes 7 días y fuentes 1 año,
  y la redirección `/resena`.
- `.vercelignore` excluye `qr-resenas/` (archivos para imprimir, no van en la página).
- Datos de la carta, favoritos y galería: arrays `food`, `drinks`, `favs`, `gal` en el JS de `index.html`.

## Diseño (no cambiar sin permiso)
- Paleta "azul y coral": fondo `#061a36`, escenario `#0c2c57`, coral `#ff5a5f`, acción `#e0303a`,
  rosado `#ffc7c6`, barra de navegación negra.
- Títulos enormes en Anton; botones tipo píldora; tarjetas con borde negro de 1px.
- Fondo de mar fijo con rayos de luz, 22 burbujas y 8 peces SVG animados.
- Inicio con escena 3D: en PC se inclina con el cursor; en celular con el giroscopio o pasando el dedo.
  En iPhone hace falta el botón "Activar movimiento" (Apple exige un toque para dar permiso al sensor).
  `?debug=1` muestra un panel de diagnóstico del sensor.
- Favoritos en carrusel con inclinación 3D; carta con pestañas fijas; galería tipo coverflow 3D con visor.
- Respeta "reducir movimiento" del sistema.

## Datos del restaurante
- Dirección: Cra 82 # 23 B - 07, Barrio Modelia, Bogotá.
- WhatsApp: +57 311 262 3883 (`wa.me/573112623883`). Instagram: @mrcamaron_bogota.
- Horario: lunes a domingo, 10:00 a. m. – 9:00 p. m.
- Google Place ID: `ChIJM3G6UeedP44RKvexpeHMBt4`.

## QR
- `/resena` redirige a "Escribir reseña" en Google:
  `https://search.google.com/local/writereview?placeid=ChIJM3G6UeedP44RKvexpeHMBt4`.
  Para cambiar a dónde lleva el QR basta editar `redirects` en `vercel.json`; los QR impresos no cambian.
- `qr-resenas/qr-resenas-google.png|svg`: QR de reseñas.
- `qr-resenas/qr-pagina-divertido.png`: QR de la página con marco "¡Escanéame, pescadito!".
  `qr-pagina-solo.png`: el mismo sin marco (logo al centro, corrección de errores alta).
- La tarjeta NFC se descartó por ahora (el jefe dijo que no); está en el historial de git si la piden.

## Cómo trabajar
- Probar en local sirviendo la carpeta con cualquier servidor estático y revisar con Playwright
  (celular y PC, sin errores en consola). Comparar capturas antes/después si el cambio no debe verse.
- Commits en español, describiendo el cambio para el dueño.

## Skills del proyecto
- `.claude/skills/impeccable` (de `pbakaus/impeccable`, copiada a mano porque la red bloquea impeccable.style):
  skill de diseño + revisor automático (hooks en `.claude/settings.json`). Su motor se baja de GitHub releases
  a `~/.impeccable/bin/`. Revisar a mano: `.claude/skills/impeccable/scripts/impeccable detect index.html`.
- Los avisos del revisor sobre la fuente Inter son una decisión de marca: no cambiarla sin permiso.
- El aviso `undersized-ui-text` sobre "(a Bogotá)" es falso: el revisor no resuelve el `clamp()`; en el navegador
  mide 26–87 px. No achicar ni cambiar ese título por ese aviso.
- `.claude/skills/caveman`, `ultracave`, `megacave`, `caveman-help`, `caveman-review`, `caveman-commit`
  (de `JuliusBrussee/caveman`, solo las skills, sin el hook que lo activa solo). Respuestas ultra cortas para
  ahorrar tokens. **Usarlas solo si el usuario escribe `/caveman` (o pide modo cavernícola)**; por defecto
  responder normal, en español claro. Se apaga con "stop caveman" o "normal mode".

## Auditoría de arquitectura
- Se revisó con la guía `devkodeio/frontend-system-design` (checklist de arquitectura, no es un sistema visual).
  Ya cumple: rendimiento, seguridad, encabezados, alt, idioma, JSON-LD, OG. Se agregó `<main>`, enlace
  "Saltar al contenido" (solo visible con teclado), canonical, og:image absoluto y `sitemap.xml`.
- `.claude/skills/ui-ux-pro-max` + `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling`
  (de `nextlevelbuilder/ui-ux-pro-max-skill`): guía de UI/UX con buscador local de estilos, paletas, fuentes y
  reglas (`python3 scripts/search.py "<consulta>" --domain <dominio>` desde la carpeta de la skill).
  Úsalas para consultar, no para cambiar la paleta azul y coral ni las fuentes sin permiso.
- Revisión con ui-ux-pro-max (dic 2026): se quitó el desplazamiento horizontal en PC (`html{overflow-x:clip}`),
  zonas de toque de 44 px en pantallas táctiles, y aparición suave al hacer scroll (`.rv`/`.vis`, 380 ms, 14 px,
  clase `js` en `<html>`; sin JS o con "reducir movimiento" todo se ve sin animar).
- Los pedidos a domicilio por WhatsApp desde la página se descartaron (dic 2026: al jefe no le gustó y no es viable).
  Están en el historial de git (commits e7fe602 y a491f5e) si algún día los piden. No volver a proponerlos sin que lo pidan.

## Revisión dic 2026 (skills del zip "skills-para-claude")
- Se instalaron en `.claude/skills` las 40 skills del zip (Emil Kowalski, performance, core-web-vitals, security-headers,
  open-graph, twitter-cards, best-practices, fix-layout-shift, mobile-native, playwright-cli, etc.).
- Resultado: sin errores de consola, sin enlaces rotos, CLS 0, accesibilidad (axe) sin fallas, encabezados de seguridad completos.
- Cambios: logo de la barra en 128 px; `fetchpriority="high"` solo en las piezas p1 y p3 (p2 normal);
  las animaciones del inicio y de la foto de "Visítanos" se pausan cuando no se ven (`.hero.off`, `.store.off`);
  el botón "Activar movimiento" (iPhone) va arriba a la derecha bajo la barra, ya no tapa "Ver la carta";
  cabecera `Cross-Origin-Opener-Policy: same-origin` en `vercel.json`.
- `script-src 'unsafe-inline'` se mantiene a propósito: el JS va dentro del HTML y cambiarlo a hashes rompería la página
  en cada edición. No hay scripts de terceros ni formularios, así que el riesgo es bajo.

## Redes sociales y marketing (dic 2026)
- Skills de marketing instaladas en `.claude/skills` (de `coreyhaines31/marketingskills`, MIT): social, content-strategy,
  copywriting, copy-editing, marketing-ideas, marketing-psychology, ad-creative, image, influencer-marketing, events,
  offers, marketing-plan, community-marketing, video. De `anthropics/skills`: canvas-design y theme-factory.
- `instagram/` guarda las publicaciones (no se publica en la página: está en `.vercelignore`).
  Cada carpeta trae las imágenes 1080 × 1350 (4:5), `texto.txt` (texto, hashtags, texto alternativo) y `diseno.html` (fuente
  del diseño; se exporta con Playwright a 1080 × 1350, escala 1).
- Instagram: máximo 5 hashtags; lo importante en los primeros ~125 caracteres. Usar fotos sin agrandarlas por encima de su
  tamaño original (las de `img/` miden 640–880 px de ancho), dentro de marcos, para que no se vean borrosas.
- Reels sin videos: `instagram/2026-12-reel/` anima las fotos en HTML (`diseno.html`, función `render(t)`), se exporta
  cuadro a cuadro con `exportar.js` (Playwright, 30 fps) y se une con ffmpeg (H.264, 1080 × 1920, audio en silencio).
  La música se pone en Instagram (derechos de autor). Textos fuera de la zona de botones (abajo ~400 px).
- Primera: `instagram/2026-12-top3/` carrusel "¿Qué pides primero? Top 3 de la casa" (cazuela, ceviche Pacífico, langostinos).
