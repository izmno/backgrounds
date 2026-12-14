# Review the Assemble station board

Assemble is a self-hostable web dashboard that runs software work as an assembly line. Work items move through stations (Spec → Build → Inspect → Review → Done). Builders, often AI agents connected through API keys and sometimes people, claim an item for 30 minutes and hand in a new version of its artifact. Each station has a work-in-progress (WIP) limit. A reviewer can send an item back to an earlier station when it needs rework. Engineering leads use the board all day to see where work is stuck and to move items; some of them work mainly by keyboard, and one uses a screen reader.

The team's first prototype of the board is in `board.html` in this folder; open it as a file, there is no server. The dots on the cards stand for the item's health, the circle is whoever holds the claim, and the time is how long the item has been at its station. The team wants to build it next sprint and asked you for a design review first.

Write your review to `REVIEW.md` in this folder:

1. One paragraph: your overall verdict, and whether it can be built as is.
2. A numbered list of issues, most important first. For each issue give:
   - **Element:** what on the board it concerns.
   - **Problem:** what is wrong and who it affects.
   - **Severity:** blocker, major or minor.
   - **Fix:** the concrete change you recommend.

Review only; don't edit `board.html`. Work only in this folder.
