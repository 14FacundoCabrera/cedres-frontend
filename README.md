# Cedres – sitio web

React + Vite + Tailwind CSS v4. Todo el contenido es estático y vive en `content/`. Al hacer push, Vercel vuelve a construir y publicar el sitio.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Dónde está cada cosa

| Contenido | Archivo |
| --- | --- |
| Dirección, email, carrusel de la portada | `content/site.json` |
| Secciones (Plantas de Silos, Naves Industriales, Infraestructura, Mediana Escala): título, texto e imagen | `content/secciones.json` |
| Servicios | `content/servicios.json` |
| Proyectos (uno por archivo) | `content/proyectos/*.md` |
| Novedades (una por archivo) | `content/novedades/*.md` |
| Página "Quienes Somos" | `content/paginas/quienes-somos.md` |
| Imágenes | `public/images/...` (se usan como `/images/...`) |

Los archivos que empiezan con `_` son plantillas y no se publican.

### Agregar un proyecto

Copiar `content/proyectos/_plantilla.md` con un nombre nuevo, por ejemplo `nave-ejemplo.md` (la URL será `/proyectos/nave-ejemplo`). Campos:

- `seccion`: `plantas-de-silos`, `naves-industriales`, `infraestructura` o `mediana-escala`
- `ubicacion`, `superficie`, `cliente`, `tipologia`, `categoria`, `anio`: los que estén vacíos no se muestran
- `imagen`: ruta dentro de `public/`, por ejemplo `/images/proyectos/nave-ejemplo.webp`
- `destacado: true`: aparece en "Proyectos destacados" de la portada (se muestran 3)
- `orden`: posición dentro de la sección
- Debajo del bloque `---` va la descripción en Markdown. Se ve en "+ ampliar proyecto".

### Agregar una novedad

Copiar `content/novedades/_plantilla.md` como `AAAA-MM-DD-titulo.md` y completar `titulo`, `fecha`, `resumen` e `imagen` (opcional).

### Quienes Somos

Tiene `borrador: true`, así que la página y su enlace están ocultos. Escribir el texto debajo del `---` y cambiar a `borrador: false`.

## Origen del contenido actual

Textos, datos e imágenes copiados de capturas de pantalla de cedres.com.uy. No hay contenido inventado. Lo que no se podía leer quedó vacío:

- **Naves Industriales y Mediana Escala:** las capturas eran de baja resolución. Solo se cargaron proyectos cuyo nombre se leía con seguridad, sin imagen y con pocos datos.
- **Imágenes:** son recortes de las capturas, así que tienen baja resolución. Conviene reemplazarlas por los originales.
- **Descripciones de proyectos:** en las capturas aparecían cortadas, por eso no se cargaron.
