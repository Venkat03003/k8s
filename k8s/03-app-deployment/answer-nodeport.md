# Question: Does changing Backend to NodePort work?
**YES.** It absolutely works and is great for debugging!

### Why?
By default, `ClusterIP` keeps your backend private—only other pods (like Frontend) can talk to it.
By changing it to `NodePort` (30081), you are punching a hole in the cluster firewall.

### The Effect
1.  **Before (ClusterIP)**: Only `frontend-pod` -> `backend:5000` worked. Your browser could NOT hit `localhost:5000`.
2.  **After (NodePort)**: You can now open `http://<minikube-ip>:30081/api/health` directly in your browser!

### Trade-off
-   **Pros**: Easy to test API directly (Postman, Browser).
-   **Cons**: In production, you usually want backends hidden (private) for security. But for learning? It's perfect.

### Verification
I have applied your change. Try running:
```bash
minikube service backend
```
This will open the backend API directly in your browser.
