# Portfolios de Pedro Converso y Pedro González

Sitio web hecho con Next.js y React, basado en los diseños finales de Figma.

- `/` — portada con los dos portfolios.
- `/converso/` — portfolio de Pedro Converso.
- `/gonzalez/` — portfolio de Pedro González.

## Ver el sitio en tu computadora

Requiere Node.js 20.9 o superior.

```bash
npm ci
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). En Windows, si PowerShell bloquea `npm.ps1`, usá `npm.cmd ci` y `npm.cmd run dev`.

## Compilar y publicar

Ejecutá `npm run build` para generar el sitio estático en `out/`. Para publicarlo en Vercel, importá el repositorio con el preset de Next.js y usá la configuración incluida en `vercel.json`.

## Pendientes de contenido

- Completar las direcciones de correo en los enlaces `mailto:` de ambas páginas.
- Incorporar una captura real de LegalMind si se consigue una para reemplazar la maqueta conceptual.

Las imágenes originales están en `public/assets/`.
