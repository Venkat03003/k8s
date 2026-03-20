# How Kubernetes "Knows" where to put Pods

You asked: *In the YAML, we didn't mention 2 nodes. How does it know to add one pod in the 2nd cluster?*

## The Magic Component: `kube-scheduler`
You don't tell Kubernetes **"Put Pod A on Node 1"** (that's the old VM way).
You tell Kubernetes **"I need 3 replicas, and each needs 100m CPU"**.

### The Process
1.  **Filtering**: The Scheduler looks at all nodes.
    -   *Node 1*: Has 2GB RAM free? Yes.
    -   *Node 2*: Has 2GB RAM free? Yes.
2.  **Scoring**: The Scheduler ranks them.
    -   *Strategy*: **"Least Requested"** (Spread them out) vs **"Most Requested"** (Pack them tight).
    -   *Factor*: **"Image Locality"** (Does Node 1 already have the docker image? Use it to save download time).
    -   *Factor*: **"Anti-Affinity"** (Is there already a backend pod on Node 1? If yes, prefer Node 2 to increase safety).
3.  **Binding**: It assigns the Pod to the winner.

### Automatic Spreading
By default, Kubernetes tries to be SAFE.
If you have 2 Nodes and 2 Replicas, it will almost ALWAYs put one on each. Why? Because if Node 1 crashes, you don't want both pods to die. **You get High Availability for free.**
