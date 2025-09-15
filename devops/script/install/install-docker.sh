#!/bin/bash
set -euo pipefail

### --- Functions --- ###

check_curl_installed() {
    if ! command -v curl &>/dev/null; then
        echo "curl is not installed. Installing curl..."
        sudo apt update
        sudo apt install -y curl
    fi
}

install_docker_get_script() {
    echo "Trying to install Docker using get.docker.com..."
    if curl -fsSL https://get.docker.com -o /tmp/install-docker.sh; then
        sudo bash /tmp/install-docker.sh
        return 0
    else
        echo "Failed to fetch get.docker.com script."
        return 1
    fi
}

install_docker_manual() {
    echo "Attempting manual Docker installation using APT..."

    sudo apt update
    sudo apt install -y ca-certificates curl gnupg lsb-release

    sudo install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \
        sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg

    echo \
      "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
      https://download.docker.com/linux/ubuntu \
      $(lsb_release -cs) stable" | \
      sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

    sudo apt update
    sudo apt install -y docker-ce docker-ce-cli containerd.io
}

ensure_docker_installed() {
    if ! command -v docker &>/dev/null; then
        echo "Docker is not installed. Proceeding with installation..."
        if ! install_docker_get_script; then
            echo "Fallback: installing Docker manually."
            install_docker_manual
        fi
    else
        echo "Docker is already installed."
    fi
}

install_docker_compose() {
    if ! command -v docker-compose &>/dev/null; then
        echo "Installing Docker Compose..."
        sudo curl -SL https://github.com/docker/compose/releases/download/v2.24.0/docker-compose-linux-x86_64 \
            -o /usr/local/bin/docker-compose
        sudo chmod +x /usr/local/bin/docker-compose
    else
        echo "Docker Compose is already installed."
    fi
}

create_traefik_network() {
    if ! docker network ls --format '{{.Name}}' | grep -q '^TraefikGlobalProxy$'; then
        echo "Creating TraefikGlobalProxy Docker network..."
        sudo docker network create --driver bridge TraefikGlobalProxy
    else
        echo "TraefikGlobalProxy network already exists."
    fi
}

### --- Main Script Execution --- ###

echo "=== Docker Setup Script ==="
check_curl_installed
ensure_docker_installed
install_docker_compose
create_traefik_network
echo "✅ Setup complete."
