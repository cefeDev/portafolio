# AGENTS.md

## Propósito

Este repositorio contiene el portafolio profesional de AM y su base de conocimiento preparada para RAG.

## Reglas del proyecto

- Lee `docs/architecture.md`, `docs/current-task.md` y `docs/content-model.md` antes de modificar la aplicación.
- Mantén la interfaz sencilla, profesional, accesible y responsive.
- No inventes experiencia, métricas, clientes o tecnologías. Usa `TODO` o `draft` cuando falte información.
- No publiques documentos con `status: draft`.
- Mantén separadas la información pública, la memoria estructurada y las instrucciones de agentes.
- No añadas dependencias sin justificarlo en `docs/architecture.md`.
- No añadas credenciales ni archivos `.env` al repositorio.
- Ejecuta `npm run build`, `npm test` y `npm run lint` después de cambios relevantes.

## Fuentes de contenido

- Sitio público: `app/page.tsx`.
- Fuente editorial: `docs/portfolio-content.md`.
- Conocimiento para agentes: `docs/knowledge/`.
- Perfil externo: `https://github.com/amceferino`.

## Flujo de cambios

1. Actualiza primero el documento de conocimiento correspondiente.
2. Revisa idioma, estado y fuente.
3. Refleja solo contenido aprobado en la UI.
4. Verifica build, tests y lint.
