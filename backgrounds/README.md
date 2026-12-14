# Backgrounds catalogue

One folder per background. Every background follows the structure described in the [top-level README](../README.md#structure), and its test assignments live in `assignments/<slug>/`, outside this folder, so an agent loaded with a background never sees how it will be graded.

| Slug | Family | Background | Status |
|---|---|---|---|
| [`designer`](designer/README.md) | Design | All-round product designer: brand, intent, UX, UI, systems, accessibility | v0 |
| [`software-architect`](software-architect/README.md) | Engineering | Software architect: boundaries, trade-offs, data, reliability, security, evolution | v0 |

## Adding a background

1. Pick a slug: lowercase, hyphenated, the role a person would be hired as (`technical-writer`, `security-engineer`). Not a seniority (`senior-designer`) and not a product.
2. Copy the folder structure of an existing background into `backgrounds/<slug>/` and replace the content. Keep the file names so the eval tooling and the loading table work unchanged.
3. Add its assignments under `assignments/<slug>/`.
4. Add a row to the table above, with its family.

## Families

Families group related backgrounds in this catalogue (for example Design, Engineering, Product, Data, Operations). They are a column here, not a folder level: slugs stay flat so paths, skill names and assignment folders never change when a background is regrouped. If the catalogue grows past what one table can show, split it into one table per family.
