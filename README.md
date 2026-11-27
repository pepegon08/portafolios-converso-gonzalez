# Portfolios de Pedro Converso y Pedro González

Sitio web estático basado en los diseños finales de Figma. Incluye tres rutas:

- `/` — portada con los dos portfolios.
- `/converso/` — portfolio de Pedro Converso.
- `/gonzalez/` — portfolio de Pedro González.

## Ejecutar localmente

Requiere Node.js 18 o superior (para el build) y Python 3 para el servidor opcional.

```bash
npm run build
python3 -m http.server 3000 --directory dist
```

Abrí `http://localhost:3000`.

## Publicar en Vercel

1. Descomprimí el ZIP y creá un repositorio de GitHub con el contenido de esta carpeta.
2. En https://vercel.com/new elegí **Import Git Repository** y seleccioná el repositorio.
3. Vercel usará `npm run build` y publicará la carpeta `dist` (ambas opciones están declaradas en `vercel.json`).
4. Hacé clic en **Deploy**. Las rutas estarán en `/converso/` y `/gonzalez/` de tu dominio.

## Pendientes

- Reemplazar los enlaces de contacto de ambas páginas por emails reales (buscá `mailto:?subject=` en los dos archivos `index.html`).
- Si se consigue una captura real del proyecto LegalMind, se puede incorporar en el lugar de las maquetas conceptuales.

Todas las imágenes del directorio `assets/` son copias locales de los archivos proporcionados para el portfolio. No se cargan desde Figma en tiempo de ejecución.
