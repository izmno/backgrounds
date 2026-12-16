# Competencies

What each background and proficiency must be able to do, written down so assignments and grades can be tied to it. A background holds the knowledge; a competency map says which abilities that knowledge must produce, how to recognise each one in the work, and how much each one matters.

Competency maps live here, outside the backgrounds, for the same reason assignments do: an agent loaded with a background should learn the discipline, not the exam.

There is one map per background and per proficiency: `competencies/<slug>.md`, with the same slug as the unit. Roles have no map of their own: a role is judged by the maps of its backgrounds and proficiencies. Most maps are stubs until their unit is built; the [catalogue](../backgrounds/README.md#catalogue) shows each unit's status. The design and software architecture maps use their own model company (below); every other map uses the shared one unless it says otherwise.

## Model company

Assignments need a realistic setting so grades say something about real work rather than trivia. The shared model company for the catalogue is fictional; any resemblance to a real company is a coincidence.

**Groenling BV** builds a consumer app for planning meals and shopping lists, on iOS, Android and the web. It is based in Flanders, Belgium, sells in Belgium and the Netherlands, and has its app in Dutch, French and English. It has about 25 people (Series A) and does everything in-house: engineering, product, design, marketing, support, data, finance, legal and people.

- **Revenue:** a freemium subscription (Premium, monthly or yearly) sold through the App Store, Google Play and a web checkout; plus sponsored recipe placements sold to food brands and retailers on B2B invoices.
- **Users:** households, a few hundred thousand monthly active users, most of them free.
- **Rules it lives under:** EU law (GDPR, the Digital Services Act, consumer protection, EU VAT), Belgian law (company and accounting law, Belgian GAAP, the VAT Code with Peppol e-invoicing, employment law) and Flemish rules (Dutch for employment and company documents).

The design and software architecture maps were written earlier for **Assemble**, a developer tool, and keep it: their assignments depend on it.

## Shape of a map

Every map has the same parts:

1. **Model company.** The realistic setting the map is written for. Assignments use it as their scenario, so grades say something about real work rather than trivia.
2. **Goals.** Why someone hires this practitioner, in two or three outcomes. Every competency serves at least one goal.
3. **Competencies.** 10–15 areas, each with an id (`D1`, `A1`, ...), a weight (the weights of a map add up to 100), what good looks like, and the public frameworks it maps to.
4. **Levels.** Observable anchors per competency at five levels (below).
5. **Coverage.** Which assignments test which competencies, and the gaps still to fill.

## Levels

Levels describe judgement, not knowledge. They are cumulative: L3 includes L1 and L2.

| Level | Name | What a grader can see in the work |
|---|---|---|
| L1 | Applies | Uses the practice correctly when the brief points at it or a template exists. |
| L2 | Notices | Applies it unprompted, and spots when it is missing or broken in someone else's work. |
| L3 | Weighs | Two good options or rules conflict; picks one, says why, and names what it costs. |
| L4 | Adapts | The situation is outside the usual rules (agents as users, a topology nobody planned for); reasons from first principles and states the uncertainty. |
| L5 | Teaches | Sets the standard others follow: writes the guide, the check or the review that raises everyone's bar. |

Rough expectations, from SFIA 9 and the UK DDaT capability framework: a mid-level practitioner works at L2–L3, a senior at L3–L4 on the heavily weighted competencies, a lead or staff practitioner at L4–L5. A background aims at senior: **L3 everywhere and L4 on every competency with weight 9 or more.**

### Levels for proficiencies

Proficiency maps are shorter (5-8 competencies) and use the same five levels, reworded for a medium:

| Level | Name | What a grader can see |
|---|---|---|
| L1 | Produces | The artifact is valid: it renders, opens, balances, recalculates or runs without errors. |
| L2 | Verifies | The agent checks its own output with the tool before handing in, and fixes what it finds. Visible in the transcript. |
| L3 | Chooses | Picks the representation and tool that fit the job and audience, and says why. |
| L4 | Adapts | Uses an unfamiliar tool or version from its docs alone, or works around a tool's limit without breaking the artifact. |
| L5 | Teaches | Writes the check, template or pitfall entry that makes others' work better. |

## Assignment metadata

Each assignment has a `meta.yaml` next to its `assignment.md` that ties it to this map:

```yaml
competencies: [D1, D7]   # primary first
level: L3                # the level a strong answer demonstrates
archetype: create        # review | create | conflict | push-back | ambiguity | iterate | fix | explain | novel | critique
split: train             # train | validation | test | retired
```

The eval tooling ignores `meta.yaml` for now; it is there so coverage can be counted and, later, so the training loop can pick assignments per competency.

## Changing a map

A map changes only with the maintainer's approval. Adding or removing a competency, or changing a weight, is a pull request with the reason. Level anchors may be sharpened when graders disagree about an assignment; record why in the pull request.
