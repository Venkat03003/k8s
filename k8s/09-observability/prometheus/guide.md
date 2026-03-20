# Observability: Prometheus & Grafana

We will use the **Community Standard** Helm chart: `kube-prometheus-stack`.
It installs:
-   Prometheus (Metrics Database)
-   Grafana (Dashboard UI)
-   AlertManager (Notifications)
-   NodeExporters (Get metrics from Linux Host)
-   KubeStateMetrics (Get metrics from K8s API)

## 1. Install via Helm

```bash
# 1. Add Repo
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# 2. Install (This creates A LOT of resources!)
# we use a separate namespace 'monitoring' to keep things clean.
helm install main-monitoring prometheus-community/kube-prometheus-stack --create-namespace --namespace monitoring
```

## 2. Access Grafana
Grafana service is ClusterIP by default (for security). To access it:

```bash
# Port forward (Easy way)
kubectl port-forward svc/main-monitoring-grafana 3000:80 -n monitoring
```
Then go to: http://localhost:3000
-   **User**: `admin`
-   **Password**: `prom-operator`

## 3. Hands-on
Go to "Dashboards" -> "Browse".
You will see pre-made dashboards like "Kubernetes / Compute Resources / Namespace (Pods)".
Check your `default` namespace to see CPU/RAM usage of your Backend app!
