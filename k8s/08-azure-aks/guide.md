# Phase 8: Azure AKS with Terraform

## 1. AWS vs Azure (Differences)
-   **Resource Groups**: Azure uses `Resource Group` to group everything (VPC, Cluster, Disks). AWS is more loose.
-   **Networking**: AKS networking is slightly simpler out-of-the-box (kubenet/Azure CNI) compared to AWS VPC CNI complications.
-   **Ingress**: Azure loves the "Application Gateway Ingress Controller" (AGIC), while AWS uses "Alb Controller".

## 2. The Setup
I generated the script in `k8s/08-azure-aks/terraform/`.
It creates:
1.  **Resource Group**: `k8s-mastery-rg`
2.  **AKS Cluster**: `k8s-mastery-aks` with 2 nodes.

## 3. How to Deploy (If you have Azure Credentials)
```bash
cd k8s/08-azure-aks/terraform
az login  # Interactive login

terraform init
terraform apply
```

## 4. Connect kubectl
```bash
az aks get-credentials --resource-group k8s-mastery-rg --name k8s-mastery-aks
```

## 5. Helm Adjustment
For Azure, we might use Azure Files for providing storage to Postgres if `default` storage class isn't enough.
No major changes needed for our stateless apps!
