# Hard checks

Cheap, reliable checks that run before judgement:

| Check | What it verifies | Tooling |
|---|---|---|
| Contrast | Text ≥ 4.5:1 (3:1 large), UI ≥ 3:1 | contrast script; axe-core for code |
| Target size | ≥ 24×24 CSS px | inspect sizes |
| Token lint | Every fill, text style and spacing resolves to a token | variables/styles inspection (Figma `get_variable_defs`, Penpot tokens) |
| Type scale | All font sizes on the scale | compare to `system/layout.md` |
| State coverage | Every state in the brief is drawn | checklist |
| Interaction | Works by keyboard; live behaviour | browser, because screenshots hide interaction problems |

`contrast.mjs` below computes WCAG contrast ratios. No other scripts yet.
