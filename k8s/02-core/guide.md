# Phase 2: Kubernetes Core

## 1. Architecture
- **Control Plane**: The Brain.
  - *API Server*: The gatekeeper. Only component we talk to.
  - *etcd*: The memory (database). Stores cluster state.
  - *Scheduler*: The planner. Decides where pods go.
  - *Controller Manager*: The worker. Fixes things when they break.
- **Worker Node**: The Muscle.
  - *Kubelet*: The captain. Talks to API Server.
  - *Kube Proxy*: The networking guy. Handles IP rules.
  - *Container Runtime*: The engine (mostly containerd/CRI-O, rarely Docker now).

## 2. Pods
**Concept**: The smallest unit. A logical host.
- One or more containers sharing Storage (Volumes) and Network (Localhost).
- **Ephemeral**: They die. K8s does NOT resurrect them (Controllers do).

## 3. Deployment & ReplicaSet
**Concept**:
- **ReplicaSet**: Ensures X copies of a pod are running.
- **Deployment**: Manages ReplicaSets. Allows Rolling Updates and Rollbacks. **ALWAYS use Deployments**, never Pods/ReplicaSets directly.

## 4. Services
**Concept**: Stable networking for ephemeral Pods.
- **ClusterIP**: Internal only. Default.
- **NodePort**: Opens a port on every Node. Good for local access.
- **LoadBalancer**: Asks Cloud Provider for a LoadBalancer.

## 5. Hands-on: Deploying Backend
We will deploy the backend using a Deployment and Service.

### Commands
```bash
# 1. Apply Manifests
kubectl apply -f k8s/02-core/backend-deployment.yaml
kubectl apply -f k8s/02-core/backend-service.yaml

# 2. Check connections
kubectl get pods
kubectl get svc

# 3. Port Forward (to test locally without NodePort)
kubectl port-forward svc/backend 5000:5000
```
