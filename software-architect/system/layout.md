# Structure: styles, layers and boundaries

## Architecture styles
| Style | Fits when | Costs |
|---|---|---|
| Modular monolith | One or few teams, unclear boundaries, fast change | Scaling and deployment are coupled |
| Layered | Simple CRUD-ish systems | Can become a "big ball of mud" without discipline |
| Microservices | Independent deployment/scaling, multiple autonomous teams | Distributed failure modes, ops complexity, data consistency |
| Event-driven | Async workflows, decoupling producers/consumers, fan-out | Harder tracing, eventual consistency, ordering |
| Serverless | Spiky or low-volume workloads, small ops team | Cold starts, vendor limits, local testing |
| CQRS / event sourcing | Complex domains, audit needs, different read/write shapes | Complexity; only for the parts that need it |

## Boundaries
- Draw boundaries around business capabilities and things that change together, not technical layers alone.
- Dependencies point inward: domain does not depend on frameworks, databases or transport.
- A module exposes a small, explicit interface; internals are hidden.
- High cohesion inside, low coupling between.

## Diagrams
C4 model: system context → containers → components. One level per diagram, labelled arrows.
