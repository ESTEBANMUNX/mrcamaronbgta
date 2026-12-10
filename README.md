# Mr. Camarón · Sitio web

Sitio estático del restaurante Mr. Camarón (comida de mar, Modelia, Bogotá).
HTML, CSS y JavaScript sin dependencias: no necesita `npm install` ni paso de build.

## Estructura

```
index.html            Página principal (carta, favoritos, galería 3D, visítanos)
404.html              Página de error
vercel.json           Configuración de Vercel (URLs limpias, seguridad, caché)
site.webmanifest      Íconos para móviles
robots.txt            Permite indexar el sitio
favicon.ico, favicon-32.png, apple-touch-icon.png, icon-512.png
img/                  Fotos en WebP, logo e imagen para redes (og.jpg)
img/g/                Fotos de la galería
```

## Probar en tu computador

```bash
npx serve .
```

Luego abre http://localhost:3000

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com: Add New → Project → importa el repositorio.
3. Framework Preset: **Other**. Build Command: vacío. Output Directory: vacío (raíz).
4. Deploy. Cada `git push` a la rama principal publica de nuevo.

## Editar contenido

- Carta y precios: arreglos `food` y `drinks` dentro del `<script>` de `index.html`.
- Favoritos: arreglo `favs`. Galería: arreglo `gal` (imágenes en `img/g/`).
- Contacto: sección `#visitanos` y el pie de página. Si cambian, actualiza también el bloque `application/ld+json` del `<head>`.

## Después de conectar el dominio

En el `<head>` de `index.html`:
- Cambia `content="/img/og.jpg"` por `https://TU-DOMINIO/img/og.jpg`.
- Agrega `<link rel="canonical" href="https://TU-DOMINIO/">`.

Este sitio no usa claves API ni variables de entorno. Si en el futuro agregas alguna, configúrala en Vercel → Settings → Environment Variables, nunca en el código.
