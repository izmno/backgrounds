# SPDX-License-Identifier: AGPL-3.0-or-later
# Egress proxy for eval runs: the only way out of the internal network, and it
# allows HTTPS to the model provider's API only.
FROM alpine:3.22
RUN apk add --no-cache tinyproxy
COPY tinyproxy.conf /etc/tinyproxy/tinyproxy.conf
COPY allowlist /etc/tinyproxy/allowlist
EXPOSE 8888
USER nobody
ENTRYPOINT ["tinyproxy", "-d", "-c", "/etc/tinyproxy/tinyproxy.conf"]
