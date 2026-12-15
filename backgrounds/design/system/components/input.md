# Text input

**Purpose:** lets the user enter a short value.

## Anatomy
Visible label, input field, optional help text, optional error message, optional prefix/suffix.

## Variants
Text, email, password (with show/hide), number, search, textarea.

## States
Default, hover, focus, filled, disabled, read-only, error, success (only when confirmation helps).

## Do / don't
- Do always show a visible label above the field.
- Do put error messages next to the field, saying what is wrong and how to fix it.
- Do use the right input type and `autocomplete` so keyboards and autofill help.
- Don't use placeholder text as the only label.
- Don't validate on every keystroke before the user has finished.
- Don't clear the user's input when validation fails.

## Accessibility
- Label programmatically associated with the input.
- Error text associated with the field and announced.
- Border contrast at least 3:1 against the background.
