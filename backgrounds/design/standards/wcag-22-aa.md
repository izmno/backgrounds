# WCAG 2.2 AA: criteria we test

| Criterion | Requirement | Threshold |
|---|---|---|
| 1.1.1 Non-text content | Images have text alternatives | Present and meaningful |
| 1.3.1 Info and relationships | Structure is programmatic (headings, labels, lists) | Correct semantics |
| 1.4.1 Use of colour | Colour is not the only means of conveying information | Never colour alone |
| 1.4.3 Contrast (minimum) | Text contrast | ≥ 4.5:1; large text ≥ 3:1 |
| 1.4.4 Resize text | Text resizable to 200% without loss | Pass |
| 1.4.10 Reflow | No horizontal scrolling at 320 CSS px width | Pass |
| 1.4.11 Non-text contrast | UI components and meaningful graphics | ≥ 3:1 |
| 1.4.12 Text spacing | No loss when user overrides spacing | Pass |
| 2.1.1 Keyboard | All functionality via keyboard | Pass |
| 2.4.3 Focus order | Logical order | Pass |
| 2.4.7 Focus visible | Focus indicator visible | Pass |
| 2.4.11 Focus not obscured (min) | Focused element not fully hidden | Pass |
| 2.5.8 Target size (minimum) | Pointer targets | ≥ 24×24 CSS px (with spacing exceptions) |
| 3.2.6 Consistent help | Help in consistent place | Pass |
| 3.3.1 / 3.3.3 Errors | Errors identified and suggestions given | Pass |
| 3.3.7 Redundant entry | Don't ask for the same info twice in a process | Pass |
| 3.3.8 Accessible authentication (min) | No cognitive function test without alternative | Pass |
| 4.1.2 Name, role, value | Components expose name, role, value | Pass |

Keyboard interaction patterns: W3C ARIA Authoring Practices Guide (APG). Automated checks (axe-core) catch only part of the issues; keyboard and screen-reader passes are still needed.
