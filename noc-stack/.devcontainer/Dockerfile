FROM mcr.microsoft.com/devcontainers/base:ubuntu

# Install additional tools if needed
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get -y install --no-install-recommends \
    build-essential \
    curl \
    && apt-get clean -y && rm -rf /var/lib/apt/lists/*
