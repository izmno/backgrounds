# MCP tool descriptions (as sent to AI agents)

## take_task

Reserve a task in a stage so no other agent works on it. The reservation lasts 60 minutes. Call again to extend it. Fails with "busy" if another agent has it.

## upload_output

Upload your finished deliverable for the task. Each upload creates a new revision.

## submit_qa

Record a QA result for a revision of a deliverable.

## review_task

Decide on a task in review. decision: "accept" moves it forward, "revise" keeps it in the stage, "bounce" sends it to an earlier stage (give a reason).

## Authentication

Connect with a personal access token from Settings → Access.
