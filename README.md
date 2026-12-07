# Cedres – Proyectos & Obras (frontend)

Sitio web de Cedres hecho con **React + Vite + Tailwind CSS v4**. Todo el contenido es estático y vive en la carpeta `content/`: no hay base de datos ni CMS.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Cómo editar el contenido

| Qué | Dónde |
| --- | --- |
| Datos de la empresa, textos de inicio, estadísticas, valores, contacto, redes | `content/site.json` |
| Servicios | `content/services.json` |
| Proyectos / obras | `content/proyectos/*.md` (un archivo por obra) |
| Novedades / blog | `content/novedades/*.md` (un archivo por publicación) |
| Imágenes | `public/images/` (se referencian como `/images/archivo.jpg`) |

### Nueva publicación

Crear `content/novedades/2026-12-01-titulo-corto.md`. El nombre del archivo (sin `.md`) es la URL: `/novedades/2026-12-01-titulo-corto`.

```md
---
title: Título de la publicación
date: 2026-12-01
author: Equipo Cedres
tags: [obras, silos]
cover: /images/mi-foto.jpg   # opcional; sin foto se dibuja una ilustración
excerpt: Resumen corto que aparece en las tarjetas.
---

Texto en **Markdown**: títulos (`##`), listas, enlaces, imágenes, etc.
```

### Nuevo proyecto

Crear `content/proyectos/nombre-de-la-obra.md`:

```md
---
title: Planta de acopio de granos
client: Nombre del cliente        # opcional
location: Dolores
department: Soriano
category: Plantas de acopio       # define los filtros de /proyectos
year: 2024
featured: true                    # true = aparece en la portada
cover: /images/planta-dolores.jpg # opcional
excerpt: Resumen corto.
---

Descripción en Markdown.
```

Después de agregar o editar archivos: commit + push. Vercel vuelve a construir y publicar solo.

## Formulario de contacto

El sitio es 100% estático: el formulario abre el cliente de correo con la consulta ya armada (`mailto:`). Para recibir los envíos directo por email sin backend propio, conectar un servicio como Formspree o Web3Forms en `src/pages/Contacto.tsx`.

## Deploy

`vercel.json` ya está configurado (build `npm run build`, salida `dist/`, rewrite SPA para que las URLs internas funcionen al recargar).

## Contenido de ejemplo

Los textos, teléfonos, estadísticas, proyectos y novedades actuales son **de ejemplo**: reemplazarlos por los datos reales antes de publicar.
