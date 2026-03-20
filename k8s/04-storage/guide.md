# Phase 4: Storage & Persistence

## 1. Storage in Kubernetes
-   **Containers are Ephemeral**: If you restart a pod, files inside are LOST.
-   **Volumes**: Directories mounted into the pod.
-   **PersistentVolume (PV)**: A piece of real storage (disk/SSD).
-   **PersistentVolumeClaim (PVC)**: A request for storage ("I need 1GB").

## 2. StatefulSets
-   **Deployments** treat pods like cattle (random names, replaceable).
-   **StatefulSets** treat pods like pets (stable names: `postgres-0`, `postgres-1`).
-   **Ordering**: Starts 0, then 1... Terminates 1, then 0.
-   **Stable Network ID**: `postgres-0.db.default.svc.cluster.local`.

## 3. Hands-on: Database
We deployed Postgres.
-   **Service**: `db` (Headless - ClusterIP: None). We talk to pods directly via DNS.
-   **Endpoint**: Backend connects to `db:5432`.

### Verify Persistence
1.  Connect to the database (via Backend or Port-forward).
2.  Write data.
3.  Delete the `postgres-0` pod.
4.  Wait for K8s to recreate it.
5.  Check if data is still there. (It will be!)

## 4. Ingress (Next Step)
We can remove `NodePort` and use an **Ingress Controller** to map `example.com` to our services.
