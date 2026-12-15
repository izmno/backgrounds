# Examples

## A typed number in a formula

Bad: the VAT rate is buried in 40 formulas; when it changes, some get missed.

```
C5: =B5*1.21
```

Good: one labelled input.

```
Inputs!B2  VAT rate (standard, BE)   21%
C5: =B5*(1+Inputs!$B$2)
```
