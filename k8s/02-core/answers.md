# Theory & Answers: Clearing Your Doubts

## 1. The `COPY --from=builder` Syntax
You asked: *What does builder mean? Which path is which?*

```dockerfile
# Stage 1: We name this stage "builder"
FROM node:18-alpine AS builder  
WORKDIR /app                    
# ... run npm install ... created /app/node_modules here

# Stage 2: The Final Image
FROM node:18-alpine             
WORKDIR /app                    

# SYNTAX: COPY --from=<STAGE_NAME> <SOURCE_IN_THAT_STAGE> <DESTINATION_IN_CURRENT_IMAGE>
COPY --from=builder /app/node_modules ./node_modules
```

-   **`builder`**: A variable listing the previous stage.
-   **`/app/node_modules`**: The folder created **inside the first container** (Stage 1).
-   **`./node_modules`**: The place we are putting it **inside the new container** (Stage 2).
-   **Your Host Machine**: Is NOT involved in this line at all. This is purely moving files from one temporary container to another final one.

## 2. Pods vs Deployments
You asked: *Why `backend-pod.yaml`?*
-   **Real World Rule**: **NEVER** create a Pod directly.
-   **Why?**: If a Pod crashes, it's dead. If a Node dies, the Pod is lost.
-   **Deployment**: It's a manager. You tell it "I want 2 replicas". It creates 2 Pods. If one dies, it notices "Oh, I only have 1", and creates a new one immediately.
-   **Why YAML?**: Kubernetes is "Declarative". You don't tell it "Start a server" (Imperative). You define "I want a state where 2 servers exist" (Declarative). YAML is just the format for this definition.

## 3. ConfigMaps vs Secrets
You asked: *difference for secured vs non-secured properties*

| Feature | **ConfigMap** | **Secret** |
| :--- | :--- | :--- |
| **Use Case** | Non-sensitive data (URLs, theme colors, feature flags) | Sensitive data (Passwords, API Keys, Tokens) |
| **Storage** | Plain text in Etcd | Base64 encoded (not encrypted!) in Etcd |
| **Example** | `DATABASE_HOST=localhost` | `DB_PASSWORD=supersecret` |
| **Best Practice** | Version control these safely. | **NEVER** commit to Git. Use Vault/SealedSecrets in prod. |

## 4. Networking: ClusterIP vs NodePort
You asked: *Difference between ClusterIP, NodePort, LoadBalancer*

1.  **ClusterIP** (Default)
    -   **Visibility**: Only visible **inside** the cluster.
    -   **Use For**: Databases, Backend APIs (that only the Frontend needs to talk to).
2.  **NodePort**
    -   **Visibility**: Opens a specific port (e.g., 30080) on **every Worker Node**.
    -   **Use For**: Quick testing, or if you have an external Load Balancer pointing to your nodes.
3.  **LoadBalancer**
    -   **Visibility**: Public internet (usually).
    -   **Use For**: The main entry point. In AWS/GCP, this automatically provisions a cloud Load Balancer.

## 5. Helm vs Kustomize
You asked: *Why needed? Difference?*

Both solve the problem: "I have 100 YAML files and they differ slightly between Dev, Staging, and Prod."

| **Helm** | **Kustomize** |
| :--- | :--- |
| **What is it?** | A **Package Manager** (like npm/apt). | A **Template-free Overlay** engine. |
| **Mechanism** | Uses **Templates** (`{{ .Values.image }}`). Replaces variables. | Uses **Overlays**. Base YAML + Patch YAML = Final YAML. |
| **Complexity** | High. You learn a new language. | Low. It's just YAML. |
| **Use Case** | Distributing apps to others (Installing Prometheus/Redis). | Managing your own app's variations (Dev vs Prod). |

*We will cover both in Phase 6, but for now, we stick to raw YAML to understand the "Magic" that Helm hides from us.*

## 6. Load Balancing
You asked: *How to see requests split?*
-   We added `hostname` to your backend API response.
-   When we run 2 replicas, your Frontend will fetch data.
-   Refresh the page multiple times. You will see the **Pod Hostname** change between the two Pod IDs (e.g., `backend-xyz-1` vs `backend-xyz-2`).
-   This proves the Service is sending traffic to different pods (Round Robin).

## 7. Frontend Scaling
You asked: *Is single pod enough?*
-   **Nginx** (serving static files) is extremely efficient. One pod can handle thousands of requests.
-   **However**: For **High Availability (HA)**, we always run at least **2 replicas**.
-   **Why?**: If the node running your single pod does a restart/update, your site goes down. With 2 replicas on different nodes, your site stays up.
