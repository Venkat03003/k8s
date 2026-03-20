# Observability: ELK Stack (Logs)

We will use the official Elastic Helm charts.
**Components**:
-   **Elasticsearch**: The Database (StatefulSet).
-   **Filebeat**: The Agent (DaemonSet) that tails logs from every container.
-   **Kibana**: The UI.

## 1. Install via Helm

```bash
# 1. Add Repo
helm repo add elastic https://helm.elastic.co
helm repo update

# 2. Install Elasticsearch (3 nodes default, we force 1 for Minikube)
helm install elasticsearch elastic/elasticsearch \
  --version 7.17.3 \
  --set replicas=1 \
  --set minimumMasterNodes=1 \
  --namespace logging --create-namespace

# 3. Install Kibana
helm install kibana elastic/kibana \
  --version 7.17.3 \
  --namespace logging

# 4. Install Filebeat
helm install filebeat elastic/filebeat \
  --version 7.17.3 \
  --namespace logging
```

## 2. Access Kibana
```bash
kubectl port-forward svc/kibana-kibana 5601:5601 -n logging
```
Open http://localhost:5601.

## 3. Hands-on: Seeing Logs
1.  Go to Kibana -> Discover.
2.  Create an "Index Pattern" (`filebeat-*`).
3.  Search for "backend" or "error".
4.  You will see logs from your Node.js app!
