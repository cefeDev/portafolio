# Arquitectura

## Estado

Primera versión de un sitio estático de una página construido con React, TypeScript, Tailwind CSS y vinext sobre el starter compatible con Cloudflare.

## Capas

1. `app/`: interfaz, layout, metadata y estilos.
2. `docs/portfolio-content.md`: fuente editorial humana.
3. `docs/knowledge/`: conocimiento estructurado para agentes y futuro RAG.
4. `.agents/skills/`: procedimientos reutilizables para mantener contenido.

La UI no consulta directamente un índice vectorial. Esto mantiene la primera versión pública simple y evita mezclar contenido no validado con la presentación.

## Decisiones

- Una única ruta pública para reducir fricción.
- Estado de idioma local en cliente: español por defecto, inglés alternativo.
- CSS propio sobre Tailwind para conservar una identidad visual compacta.
- Sin base de datos, autenticación, chat ni proveedor de IA en v1.
- Los proyectos se muestran como áreas de trabajo editables hasta que existan casos de estudio aprobados.
- La foto de perfil usa un JPEG estático ya optimizado y `unoptimized` en `next/image`; así evita depender del binding Cloudflare Images durante desarrollo local y conserva una carga inicial pequeña.
