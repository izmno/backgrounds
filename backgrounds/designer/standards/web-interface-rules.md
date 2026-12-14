# Web interface rules

Summary of widely used web UI rules (inspired by Vercel's Web Interface Guidelines, https://vercel.com/design/guidelines). Not a pinned copy; pin one if needed.

- Interactive elements have hover, focus-visible and active states; never remove focus outlines without a replacement.
- Hit targets are large enough; on mobile aim for 44px.
- Loading buttons keep their original label and show a spinner.
- Inputs have labels, correct `type` and `autocomplete`; don't block paste.
- Use real ellipsis character "…" for loading or truncation; use typographic quotes.
- Numbers use tabular figures in tables; dates and numbers are localised.
- Empty states point to the first action.
- Destructive actions need confirmation or undo.
- Animations are interruptible and respect `prefers-reduced-motion`.
- Deep-link state: filters, tabs and pagination are reflected in the URL.
- Optimistic updates roll back with a message on failure.
