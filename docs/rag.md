# Preparación para RAG

## Objetivo

Permitir que un futuro asistente responda preguntas sobre experiencia, proyectos y forma de trabajo usando solo conocimiento aprobado.

## Fuente

La fuente canónica será `docs/knowledge/`. Solo se indexarán archivos Markdown con `status: published`. La UI seguirá teniendo su propio modelo editorial para evitar que un documento en edición se publique accidentalmente.

## Pipeline futuro

1. Descubrir archivos Markdown y validar frontmatter.
2. Excluir `draft` y `archived`.
3. Separar por encabezados y unidades semánticas, conservando `id`, `type`, `language` y `tags`.
4. Generar embeddings con un proveedor configurable.
5. Guardar vectores y metadatos en un índice externo.
6. Recuperar contexto filtrado por estado e idioma.
7. Generar respuestas con citas a los documentos recuperados.

## Límites

- No indexar secretos, datos personales sensibles o información de clientes sin autorización.
- No convertir sugerencias del modelo en hechos.
- No mostrar drafts en respuestas públicas.
- Reindexar cuando cambie el contenido o `updated_at`.
