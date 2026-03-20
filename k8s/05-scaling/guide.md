# Phase 5: Scaling & Reliability

## 1. The "Contract" (Resources)
Kubernetes needs to know how much CPU/RAM your app needs.
-   **Requests**: "I guarantee you get this much." (Used for Scheduling).
-   **Limits**: "You cannot use more than this." (Used for OOM Kill / Throttling).

**Why Important?**
-   Without requests, the HPA cannot calculate percentage usage (X% of what?).

## 2. The "Pulse" (Probes)
-   **Liveness**: Checks if the app is Deadlocked.
    -   *If fails*: K8s restarts the container.
-   **Readiness**: Checks if the app is ready to serve traffic.
    -   *If fails*: K8s stops sending traffic (removes IP from Service Endpoints).

## 3. Horizontal Pod Autoscaler (HPA)
Automatically adds/removes pods based on metrics.
-   **Algorithm**: `TargetReplicas = CurrentReplicas * (CurrentMetric / TargetMetric)`

### Hands-on: Load Test
To see HPA in action, we need to generate LOAD.
1.  Open a new terminal.
2.  Run a loop to hit your API:
    ```bash
    while true; do curl -s "http://192.168.49.2:30081/api/db" > /dev/null; done
    ```
3.  Watch the HPA:
    ```bash
    kubectl get hpa -w
    ```
    (You will see `TARGETS` go from `1%/50%` to `100%/50%` and `REPLICAS` increase).
