# AM · Portfolio

Portafolio personal bilingüe para mostrar productos digitales, experiencia y forma de trabajo. Está construido con React, TypeScript, Tailwind CSS y vinext, con una base documental preparada para un futuro pipeline RAG.

## Desarrollo

Requiere Node.js `>=22.13.0`.

```bash
npm install
npm run dev
npm run build
npm test
npm run lint
```

## Publicación

El sitio se publica automáticamente en GitHub Pages cuando hay cambios en `master`:

`https://cefeDev.github.io/portafolio/`

El workflow usa `npm run build:pages`, genera una salida estática compatible con la ruta del repositorio y despliega el contenido de `dist/client`.

## Contenido y conocimiento

- `docs/portfolio-content.md` es la fuente editorial del sitio.
- `docs/knowledge/` contiene documentos estructurados para agentes y RAG.
- Los documentos con `status: draft` no deben aparecer en la web pública.
- Usa `.agents/skills/portfolio-content/SKILL.md` para agregar proyectos.
- Usa `.agents/skills/rag-maintenance/SKILL.md` para mantener metadatos e indexación.

## Evolución hacia RAG

La arquitectura separa UI, contenido visible y conocimiento estructurado. La siguiente etapa puede leer los Markdown de `docs/knowledge/`, fragmentarlos, generar embeddings y guardarlos en un índice vectorial. Esta versión no contiene un asistente, una base vectorial ni credenciales de IA.

## Fuente externa

Perfil de GitHub: [amceferino](https://github.com/amceferino).
