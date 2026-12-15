# Button

**Purpose:** triggers an action. Navigation is a link, not a button.

## Anatomy
Container, label (verb), optional leading/trailing icon, optional loading indicator.

## Variants
- **Primary:** the one main action per view.
- **Secondary:** alternative actions.
- **Tertiary / ghost:** low-emphasis actions.
- **Danger:** destructive actions.

## States
Default, hover, focus (visible ring), active, disabled, loading (keeps its label and width), error (if the action failed, show the error near the button).

## Do / don't
- Do label with a specific verb matching the outcome: "Save changes", "Publish".
- Do keep button width stable while loading.
- Don't use "Submit" or "OK".
- Don't place two primary buttons together.
- Don't disable a button without explaining why, if the reason is not obvious.

## Accessibility
- Accessible name equals the visible label (or describes the icon-only action).
- Target size at least 24×24 CSS px (WCAG 2.2 AA); aim for 44px on touch.
- Operable with Enter and Space; visible focus.
