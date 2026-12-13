# DESIGN.md (one-file wrapper)

For agents that read a single file. Summarises the system; the source of truth is the token JSON and the files in this folder.

- **Tokens:** three layers, primitives → semantic → component (DTCG 2025.10). Components reference component or semantic tokens only.
- **Spacing:** 4/8-point scale (4, 8, 12, 16, 24, 32, 48, 64). Spacing encodes grouping: related items closer, sections further apart.
- **Type:** roles display / heading / body / label / code; sizes 12, 14, 16, 20, 24, 32; body 16px; line length under ~80 characters.
- **Colour:** semantic pairs (surface/text, action/on-action, feedback). Text contrast ≥ 4.5:1 (3:1 large text); UI and meaningful graphics ≥ 3:1.
- **Hierarchy:** one focal point per view, created with weight, colour and contrast rather than size alone.
- **Components:** reuse before creating; every interactive component has default, hover, focus, active, disabled, loading and error states.
- **States per screen:** empty, loading, error, partial, overflow, success.
- **Why:** see `../brand/visual-identity.md` for how these choices express the brand, and `layout.md` for grid and breakpoints.
