# Multi-Node Kubernetes

You asked: *What changes if we have multiple nodes? Can we test it?*

## 1. Do I need to change my YAMLs?
**Mostly NO.** This is the magic of Kubernetes.
-   **Deployments**: K8s automatically spreads pods across available nodes.
-   **Services (ClusterIP)**: K8s networking (CNI) ensures Pod A on Node 1 can talk to Pod B on Node 2 seamlessly.
-   **NodePort**: K8s opens the port (e.g., 30080) on **EVERY** node. You can hit `Node1_IP:30080` or `Node2_IP:30080`, and both work.

## 2. What DOES change? (The Tricky Parts)
1.  **Storage (PV/PVC)**:
    -   If you use `hostPath` (like standard Minikube), data is stuck on Node 1's disk.
    -   If Pod moves to Node 2, it sees an empty disk!
    -   *Solution*: Use Network Storage (NFS, AWS EBS, Longhorn). In Minikube Multi-node, we have to be careful.
2.  **Affinity**:
    -   You might want `frontend` ONLY on "fast nodes" and `backend` on "cheap nodes". We use `nodeSelector` or `affinity` for this.

## 3. Hands-on: Multi-Node Minikube
We can add a node to your running cluster!

```bash
# 1. Add a second node (simulating a new server)
minikube node add

# 2. Check nodes
kubectl get nodes

# 3. Scale up to force spreading
kubectl scale deployment/my-release-backend --replicas=3

# 4. See where they are running
kubectl get pods -o wide
# You will see some on 'minikube' and some on 'minikube-m02'
```
