# Modelo de contenido

Cada documento de `docs/knowledge/` comienza con este frontmatter:

```yaml
id: unique-slug
type: profile | experience | skill | project | case-study
title: Human readable title
language: es | en
tags: [tag-one, tag-two]
status: draft | published | archived
updated_at: YYYY-MM-DD
source_url: https://...
```

## Reglas

- `id` es estable y no cambia al traducir.
- `language` identifica el idioma del documento, no el idioma de la interfaz.
- `published` significa que el contenido puede entrar en la UI y en el futuro índice RAG.
- `draft` sirve para información incompleta o pendiente de revisar.
- `source_url` puede ser una URL de GitHub, documentación o `null` cuando el contenido es propio.
- Las métricas deben incluir contexto y fecha; si no están verificadas, no deben publicarse.
