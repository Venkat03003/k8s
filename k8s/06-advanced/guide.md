# Phase 6: Helm (Commonly Asked)

## What is Helm?
Helm is a **Package Manager** for Kubernetes. (Like `npm` for Node or `apt` for Linux).

### Why do we need it?
1.  **Templating**: In raw YAML, we hardcoded `replicaCount: 2` and `image: v2`. With Helm, we use variables `{{ .Values.backend.replicaCount }}`.
2.  **Versioning**: You can install `my-chart:1.0.0`, then upgrade to `1.0.1`, then rollback if it breaks.
3.  **Sharing**: You can define a chart once and install it 100 times (Dev, QA, Prod) just by changing `values.yaml`.

## Hands-on: Deployment
We created a chart at `k8s/06-advanced/my-chart`.

### 1. Clean up old stuff (Important!)
Before installing the chart, we should delete the raw YAML resources to avoid conflicts.
```bash
kubectl delete -f k8s/05-scaling/backend-hpa.yaml
kubectl delete -f k8s/03-app-deployment/backend-deployment.yaml
kubectl delete -f k8s/03-app-deployment/backend-configmap.yaml
kubectl delete -f k8s/03-app-deployment/backend-secret.yaml
kubectl delete -f k8s/02-core/backend-service.yaml
kubectl delete -f k8s/02-core/frontend-deployment.yaml
kubectl delete -f k8s/02-core/frontend-service.yaml
# We can keep Postgres for now or delete it too if you want a clean slate
kubectl delete -f k8s/04-storage/postgres.yaml
kubectl delete pvc postgres-data-postgres-0 # Warning: This deletes DATA!
```

### 2. Install with Helm
```bash
# Syntax: helm install [RELEASE_NAME] [CHART_PATH]
helm install my-release k8s/06-advanced/my-chart
```

### 3. Verification
```bash
helm list
kubectl get all
```

### 4. Upgrade
Change `replicaCount` in `values.yaml` to 3, then run:
```bash
helm upgrade my-release k8s/06-advanced/my-chart
```
