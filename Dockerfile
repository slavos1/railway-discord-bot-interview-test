FROM docker.io/debian:13

RUN apt update && apt install -y curl bash
RUN curl -fsSL https://mise.run | sh
RUN ~/.local/bin/mise self-update -y --no-plugins

RUN mkdir /app
WORKDIR /app
COPY .mise/ ./.mise/
COPY be/ ./be/
COPY fe/ ./fe/
COPY railway/ ./railway/
COPY mise.lock mise.prod.toml mise.toml install.sh .
# RUN find -maxdepth 4 -type f -ls
RUN chmod +x install.sh && ./install.sh
