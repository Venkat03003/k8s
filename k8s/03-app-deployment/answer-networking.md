# Why we use Relative Paths (`/api`) instead of Hardcoded IPs

You asked: *Should I put `http://192.168.49.2:30081/` in App.jsx?*

**ANSWER: NO.**

## The Problem with Hardcoding
1.  **Dynamic IPs**: As you guessed, `192.168.49.2` changes if you restart Minikube.
2.  **CORS Errors**: Browsers block requests from `Domain A` to `Domain B` unless specific headers are set.

## Our Solution: The "Ambassador" Pattern (Nginx Proxy)
We configured Nginx in the frontend container to act as a middleman.

**The Flow:**
1.  **Browser** opens `http://<minikube-ip>:30080` (Frontend).
2.  **React App** calls `fetch('/api/health')`.
3.  **Browser** sends request to `http://<minikube-ip>:30080/api/health` (Same domain! No CORS issue).
4.  **Nginx (Frontend Pod)** receives it.
5.  **Nginx Config** says: "Forward `/api` to `http://backend:5000`".
6.  **Kubernetes DNS** resolves `backend` to the internal ClusterIP.
7.  **Backend** receives it.

## Why this is better
-   **Stable**: `backend` (service name) NEVER changes, even if IPs change.
-   **Portable**: Works on Minikube, AWS, Google Cloud without changing a single line of React code.

## 🚀 Moving Forward (Phase 4)
We will now implement **Storage**.
-   We will add **PostgreSQL**.
-   We will use **StatefulSet** (not Deployment) because Databases need a stable identity.
-   We will use **PVC** so data survives restarts.
