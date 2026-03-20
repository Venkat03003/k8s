# Phase 3: App Deployment & Configuration

## 1. Environment Variables in Kubernetes
We shouldn't hardcode values like ports or passwords.
- **ConfigMap**: For plain text (URLs, Layouts).
- **Secret**: For confidential data (passwords, keys). **Note**: Base64 is encoding, NOT encryption.

### Hands-on:
```bash
# 1. Apply Conf
kubectl apply -f k8s/03-app-deployment/backend-configmap.yaml
kubectl apply -f k8s/03-app-deployment/backend-secret.yaml

# 2. Update Deployment
kubectl apply -f k8s/03-app-deployment/backend-deployment.yaml
# Frontend and Services remain the same as Phase 2, but we good practice to re-apply:
kubectl apply -f k8s/02-core/backend-service.yaml
kubectl apply -f k8s/02-core/frontend-deployment.yaml
kubectl apply -f k8s/02-core/frontend-service.yaml
```

## 2. Internal Communication (Service Discovery)
- **Problem**: How does Frontend find Backend? IP addresses change!
- **Solution**: DNS.
- Kubernetes has an internal DNS (CoreDNS).
- A Service named `backend` in namespace `default` gets the DNS name: `backend.default.svc.cluster.local`.
- Shorthand: `backend` (if in the same namespace).

**Wait!** Our frontend is running in the USER'S browser, not inside the cluster yet (in loopback logic).
To test internal communication effectively, we need to make sure the Frontend POD calls the Backend SERVICE.
Currently, our React App code `fetch('http://localhost:5000/api/health')` will FAIL inside the cluster because `localhost` in the frontend pod is ITSELF, not the backend.

**Fixing the communication**:
1.  **Ingress (Phase 4)** is the real solution.
2.  For now (Phase 3), we will use **NodePort** or **Port-Forwarding** to let YOUR browser hit the API.
3.  But properly, the Frontend Pod (running Nginx) should proxy requests to the Backend Service.
    -   *We will implement Nginx Proxy in the next step to fix this properly.*
