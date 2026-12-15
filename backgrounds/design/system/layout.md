# Layout

## Spacing scale
Multiples of 8, with 4 as a half step: 4, 8, 12, 16, 24, 32, 48, 64. Removing most spacing options reduces fiddling and makes spacing consistent.

Spacing is semantic: the gap within a group is smaller than the gap between groups (law of proximity).

## Grid and breakpoints
| Breakpoint | Width | Columns | Gutter | Margin |
|---|---|---|---|---|
| Mobile | < 640px | 4 | 16px | 16px |
| Tablet | 640–1023px | 8 | 24px | 24px |
| Desktop | ≥ 1024px | 12 | 24px | 32px |

Content max width for reading: ~70–80 characters per line.

## Type scale
| Role | Size | Weight |
|---|---|---|
| Display | 32px | 700 |
| Heading | 24px | 700 |
| Subheading | 20px | 500 |
| Body | 16px | 400 |
| Label | 14px | 500 |
| Caption | 12px | 400 |

## Craft checks
- Optical alignment: bounding boxes lie (icons, line-height, rounded shapes). Check by eye after aligning by numbers.
- Align to a small number of edges; avoid near-alignments.
