---
title: Installation
description: Requirements, installation across macOS, Linux, Windows, and source, first-time setup, and troubleshooting.
eyebrow: Guide
order: 1
---

Install KDM globally via npm or run it directly with `npx`.

## Quick Install

```bash
npm install -g kdm-cli
```

Verify the installation:

```bash
kdm --version
kdm --help
```

Or run KDM without global installation:

```bash
npx kdm-cli
```

---

## Requirements

- **Node.js**: `>= 20`
- **Package manager**: `npm` or another compatible Node package manager
- **Docker**: Docker Desktop or Docker Engine (for Docker container features)
- **Kubernetes**: Cluster access via `~/.kube/config` (for Kubernetes pod and analyzer features)
- **Optional**: Python 3 + Ollama (`ollama>=0.4.0`) for local `--multi-agent` council execution
- **Optional**: Minikube for local Kubernetes profile status checks

Verify prerequisites:

```bash
node --version
npm --version
docker version && docker ps
kubectl config current-context
kubectl get pods --all-namespaces
```

---

## Install on macOS

1. **Install Node.js** (recommended via Homebrew):

   ```bash
   brew install node
   ```

   Or download from `https://nodejs.org`.

2. **Install Docker Desktop**: Download from `https://www.docker.com/products/docker-desktop/`, launch Docker Desktop, and verify with `docker ps`.

3. **Install Kubernetes tooling** (for local Minikube testing):

   ```bash
   brew install kubectl minikube
   minikube start
   kubectl get pods --all-namespaces
   ```

4. **Install and run KDM**:

   ```bash
   npm install -g kdm-cli
   kdm
   ```

---

## Install on Linux

1. **Install Node.js (`>= 20`)**:

   On Ubuntu/Debian (`apt` packages may trail LTS; prefer NodeSource or `nvm`):

   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
   nvm install 20
   nvm use 20
   ```

2. **Install Docker Engine**:

   ```bash
   sudo apt update
   sudo apt install -y docker.io
   sudo systemctl enable --now docker
   sudo usermod -aG docker "$USER"
   ```

   Log out and log back in, then verify with `docker ps`.

3. **Install Kubernetes tooling** (`kubectl` and optional Minikube):

   ```bash
   curl -LO https://storage.googleapis.com/minikube/releases/latest/minikube-linux-amd64
   sudo install minikube-linux-amd64 /usr/local/bin/minikube
   minikube start
   kubectl get pods --all-namespaces
   ```

4. **Install and run KDM**:

   ```bash
   npm install -g kdm-cli
   kdm
   ```

   > If global npm installs require elevated permissions, configure npm's user global prefix or use `nvm`.

---

## Install on Windows

1. **Install Node.js**: Download the LTS installer (`>= 20`) from `https://nodejs.org` and verify in PowerShell:

   ```powershell
   node --version
   npm --version
   ```

2. **Install Docker Desktop**: Download from `https://www.docker.com/products/docker-desktop/`, enable WSL 2 integration if using WSL-based workflows, and verify with `docker ps`.

3. **Install Kubernetes tooling** (via Docker Desktop Kubernetes settings or `winget`):

   ```powershell
   winget install Kubernetes.minikube
   winget install Kubernetes.kubectl
   minikube start
   kubectl get pods --all-namespaces
   ```

4. **Install and run KDM**:

   ```powershell
   npm install -g kdm-cli
   kdm
   ```

   If PowerShell cannot find `kdm`, restart your terminal and ensure npm's global bin directory is in `PATH`.

---

## Install from Source

Use this workflow when contributing to KDM or testing local changes:

```bash
git clone https://github.com/KDM-cli/kdm-cli.git
cd kdm-cli
npm install
npm run build
npm test
```

Run the local CLI or start development watch mode:

```bash
node bin/kdm.js --help
npm run dev
```

---

## First-Time Setup

Run `kdm` to check local runtimes and view the welcome dashboard:

```bash
kdm
```

Configure notifications interactively when needed:

```bash
kdm config setup
```

For email SMTP alerts, provide the password via the `KDM_SMTP_PASSWORD` environment variable rather than storing credentials in config:

```bash
# macOS / Linux
export KDM_SMTP_PASSWORD="your-smtp-password"
```

```powershell
# Windows PowerShell
$env:KDM_SMTP_PASSWORD="your-smtp-password"
```

Inspect your active configuration:

```bash
kdm config list
```

---

## Common Troubleshooting

### `kdm: command not found`

The npm global binary directory may not be on your `PATH`. Check `npm bin -g` (or `npm prefix -g`) and add the global bin directory to your shell profile, or manage Node with `nvm`.

### Docker Shows Disconnected

Confirm Docker is running with `docker ps`. On Linux, ensure your user belongs to the `docker` group (`sudo usermod -aG docker "$USER"`) and start a new login session.

### Kubernetes Shows Disconnected

Verify your kubeconfig context and cluster reachability:

```bash
kubectl config current-context
kubectl get pods --all-namespaces
```

If using Minikube, run `minikube status` and `minikube start`.

### Email Alerts Do Not Send

Verify your SMTP host, port, user, recipient email, `KDM_SMTP_PASSWORD` environment variable, and provider-specific app password settings (for example, Gmail accounts with 2FA typically require an app password).

### Discord Alerts Do Not Send

Ensure the webhook URL starts with `https://discord.com/api/webhooks/`, the webhook still exists, and the target Discord channel permits webhook posts.
