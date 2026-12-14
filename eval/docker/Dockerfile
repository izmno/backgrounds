# SPDX-License-Identifier: AGPL-3.0-or-later
# Eval image: a plain Hermes agent with nothing of its own (no skills, memory,
# SOUL.md or MCP servers). The background, if any, is mounted per run.
#
# Base image: the official Hermes Dockerfile, built at a pinned tag:
#   docker build --build-arg BUILDKIT_SYNTAX=docker/dockerfile:1 \
#     -t hermes-agent:v1.0.3 https://github.com/NousResearch/hermes-agent.git#v1.0.3
ARG HERMES_IMAGE=hermes-agent:v1.0.3
FROM ${HERMES_IMAGE}

USER root
# Node for the background's check scripts (shipped inside the Hermes image).
RUN ln -sf "$(ls -d /opt/hermes/tools/node-*/bin | head -1)/node" /usr/local/bin/node \
 && mkdir -p /opt/eval/empty-skills /work /out \
 && chown hermes:hermes /work /out

COPY config.yaml /opt/eval/config.yaml
COPY entrypoint.sh /opt/eval/entrypoint.sh
COPY export_session.py /opt/eval/export_session.py
RUN chmod 0755 /opt/eval/entrypoint.sh

# No bundled or optional skills get synced into the fresh Hermes home.
ENV HERMES_WRITE_SAFE_ROOT=/work \
    HERMES_BUNDLED_SKILLS=/opt/eval/empty-skills \
    HERMES_OPTIONAL_SKILLS=/opt/eval/empty-skills \
    HERMES_HOME=/tmp/hermes-home

USER hermes
WORKDIR /work
# Bypass the image's s6 init: no gateway, no seeded SOUL.md, no profiles.
ENTRYPOINT ["/opt/eval/entrypoint.sh"]
