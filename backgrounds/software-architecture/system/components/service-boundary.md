# Service / module boundary

**Purpose:** defines what a service or module owns and how others use it.

## Describe for each boundary
- **Responsibility:** one sentence on what it owns.
- **Owned data:** the data it is the source of truth for.
- **API:** synchronous endpoints or commands, with contracts and versioning.
- **Events:** what it publishes and consumes, with schemas.
- **Dependencies:** what it calls, and what happens when they fail.
- **Quality targets:** SLOs it must meet.
- **Owner:** team responsible.

## Checks
- Can it be deployed without coordinating with others?
- Does any other component read its database?
- Is the interface smaller than the implementation?
