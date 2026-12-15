# Anti-patterns

"Never do this" rules. Human rejections land here.

| Rule | Why | Example | Date | Decided by |
|---|---|---|---|---|
| Never use raw colour, spacing or type values | Breaks the system and light/dark theming | `#5B5BD6` instead of `color.action.primary` | 2026-12-13 | v0 default |
| Never convey meaning by colour alone | Excludes colour-blind users | Red border as the only error indicator | 2026-12-13 | v0 default |
| Never design only the happy path | Empty, loading, error, partial and overflow states are where products fail | A list screen with no empty state | 2026-12-13 | v0 default |
| Never use placeholder text as the only label | Disappears on input; fails recall and accessibility | Input with placeholder "Email" and no label | 2026-12-13 | v0 default |
| Never give more than one primary action per view | Destroys hierarchy | Three filled buttons side by side | 2026-12-13 | v0 default |
| Never use vague action labels | Users cannot predict the outcome | "Submit", "OK", "Click here" | 2026-12-13 | v0 default |
| Never default to generic AI aesthetics | Produces interchangeable work | Inter, purple gradient on white, three equal cards | 2026-12-13 | v0 default |
| Never invent a component when one exists | Fragments the system | A custom dropdown next to the system Select | 2026-12-13 | v0 default |
| Never remove focus indicators | Keyboard users lose their place | `outline: none` without replacement | 2026-12-13 | v0 default |
| Never use lorem ipsum or fake short data | Hides overflow and content problems | "Lorem ipsum" in a review screen | 2026-12-13 | v0 default |
