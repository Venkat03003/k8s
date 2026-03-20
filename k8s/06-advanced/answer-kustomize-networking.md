# The "Magic" of Relative Paths

You asked: *How to ensure dynamic connection? Why `fetch('http://192.168.49.2:30081/...')` is bad?*

## The Problem
If you hardcode an IP in `App.jsx`, it is baked into the JavaScript file.
-   If Minikube IP changes -> **Broken**.
-   If you deploy to Cloud -> **Broken**.
-   If you use a Domain -> **Broken**.

## The Solution: Nginx "Sidecar" Proxy
We already set this up in Phase 3! (Check `frontend/nginx.conf`).
We configured the Frontend Container (Nginx) to say:
*"If anyone asks for `/api/...`, I will send it to `http://backend:5000/...`"*

### How it works cleanly:
1.  **Code**: You write `fetch('/api/health')` (No IP! Just a path).
2.  **Browser**: Visits `http://192.168.49.2:30080` (The Frontend).
3.  **Request**: Browser sees `/api/health` relative to current page, so it requests `http://192.168.49.2:30080/api/health`.
4.  **Nginx (Frontend Pod)**: Receives request. Sees `/api`. Forwards to `http://backend:5000` (Internal K8s DNS).
5.  **Success**: It works dynamically, everywhere.

## Action Plan
1.  We will **CHANGE** `App.jsx` back to `fetch('/api/health')`.
2.  We will **REBUILD** the frontend image.
3.  We will use **Kustomize** to deploy this.
