# Principles

Trade-off principles ("X over Y"). Each costs something.

## 1. Simplicity over flexibility
Don't build for hypothetical needs. Prefer the simplest design that meets today's drivers, with seams for change.
*Worked decision:* a modular monolith instead of microservices while one team owns the product.

## 2. Explicit trade-offs over implicit ones
Every significant decision names what it gives up.
*Worked decision:* choosing eventual consistency for the read model, and documenting the staleness users may see.

## 3. Loose coupling over premature distribution
Decouple modules first; distribute only when independent deployment, scaling or ownership requires it.
*Worked decision:* separate packages with clear interfaces inside one deployable.

## 4. Operability over elegance
A design that cannot be observed, deployed and recovered safely is not done.
*Worked decision:* pick the less elegant queue that has dead-letter handling and metrics the team already knows.

## 5. Defer irreversible decisions over deciding early
Keep options open for decisions that are expensive to reverse; decide early only when delay is costlier ("last responsible moment").
*Worked decision:* hide a vendor SDK behind a small interface while the vendor choice is still open.

## 6. Data ownership over convenience
Each piece of data has one owner; others read through its API or events.
*Worked decision:* the reporting service consumes events instead of querying the orders database.
