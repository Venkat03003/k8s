# Phase 1: Foundations - Containers & Docker

## 1. Containers vs VMs
**Concept**: 
- **Virtual Machines (VMs)**: Virtualize hardware. Each VM has its own full OS (Kernel). Heavy, slow boot.
- **Containers**: Virtualize the OS. Share the Host Kernel. Lightweight, fast boot (milliseconds).

**Analogy**:
- **VM**: A separate house. Has its own plumbing, heating, security. Expensive to build.
- **Container**: An apartment in a building. Shares plumbing/heating (Kernel) with the building, but has its own walls (Process Isolation).

## 2. Docker Architecture
- **Docker Client**: The CLI you type commands into (`docker build`).
- **Docker Daemon (dockerd)**: The background process that does the work.
- **Registry**: Where images are stored (like Docker Hub).
- **Images**: The blueprints (Read-only).
- **Containers**: The running instances of images (Read-write layer on top).

## 3. Hands-on: Building Our Apps
We use **Multi-stage builds** to keep images small.
- **Backend**: We install ALL deps to build, but only copy `node_modules` (prod deps) to the final image.
- **Frontend**: We build the React app (node), but the final image is just Nginx serving static files. No Node.js in production!

### Commands to Run:
```bash
# 1. Build Backend
cd backend
docker build -t k8s-backend:v1 .

# 2. Build Frontend
cd ../frontend
docker build -t k8s-frontend:v1 .

# 3. Verify Images
docker images | grep k8s-
```

## 4. Docker Networking & Volumes
**Concept**:
- **Networking**: By default, containers are isolated. We create a "Bridge network" to let them talk.
- **Volumes**: Data in containers is ephemeral (lost when container dies). Volumes persist data on the host.

### Hands-on: Running & Connecting
```bash
# Create a network
docker network create k8s-net

# Run Backend (Background mode -d)
docker run -d --name backend --network k8s-net -e PORT=5000 -p 5000:5000 k8s-backend:v1

# Run Frontend
docker run -d --name frontend --network k8s-net -p 8080:80 k8s-frontend:v1
```

## 5. Common Mistakes
1.  **"It works on my machine"**: Docker fixes this, but only if you copy ALL files. Watch out for `.dockerignore`.
2.  **Running as Root**: Default is root. Bad for security. Use `USER node` (we did this!).
3.  **Fat Images**: Not using multi-stage builds. Sending `node_modules` to build context (use `.dockerignore`).

### Production vs Local
- **Local**: We often mount source code (`-v $(pwd):/app`) for hot-reload.
- **Production**: We COPY code into the image. Immutable.
