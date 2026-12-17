# carlos.dev — Portfolio

Portfolio personal de **Carlos Sánchez Hernández**, desarrollador web frontend y full stack en Costa Rica.

Hecho con Next.js, React, TypeScript y Tailwind CSS.

## Correr en local

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

## Editar el contenido

Todos los textos (proyectos, experiencia, redes, habilidades) están en [`src/lib/data.ts`](src/lib/data.ts), cada uno en inglés (`en`, idioma principal) y español (`es`). El botón EN / ES del header cambia el idioma y el navegador lo recuerda.
Las imágenes de los proyectos están en `public/projects` y `public/zyphen`.

## Despliegue

- **CI:** cada push y pull request corre lint, revisión de tipos y build en GitHub Actions (`.github/workflows/ci.yml`).
- **CD:** Vercel está conectado al repositorio: cada push a `main` publica a producción y cada pull request genera una vista previa.
