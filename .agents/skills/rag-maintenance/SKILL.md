---
name: rag-maintenance
description: Maintain the portfolio knowledge base for future retrieval-augmented generation.
---

# RAG maintenance

- Treat `docs/knowledge/` as the canonical agent knowledge source.
- Validate every Markdown file's frontmatter before indexing.
- Index only `status: published` documents.
- Preserve `id`, language, tags and source URL in every chunk's metadata.
- Split by headings and semantic units; do not split a claim away from its context.
- Exclude secrets, private client information and unapproved personal data.
- Reindex when content or `updated_at` changes.
- Keep generated indexes and credentials out of Git unless a future architecture explicitly requires them.
