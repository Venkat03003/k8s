# Phase 7: AWS EKS with Terraform

## 1. Why Terraform?
We used **Helm** to manage the *inside* of Kubernetes (Pods, Services).
We use **Terraform** to manage the *outside* (The Cluster itself, VPCs, Firewalls).
Think of Terraform as the "Construction crew" building the house, and Helm as the "Interior Decorator".

## 2. The Setup
I have generated the Terraform scripts in `k8s/07-aws-eks/terraform/`.
It uses the official AWS Modules (Best Practice) to create:
1.  **VPC**: A private network.
2.  **EKS Control Plane**: Managed Master Nodes.
3.  **worker Nodes**: EC2 instances (t3.medium) managed by a Auto Scaling Group.

## 3. How to Deploy (If you have AWS Credentials)
```bash
cd k8s/07-aws-eks/terraform

# 1. Initialize (Downloads modules)
terraform init

# 2. Review Plan
terraform plan

# 3. Apply (Costs $$!)
terraform apply
```

## 4. Connecting kubectl to EKS
After Terraform finishes:
```bash
aws eks update-kubeconfig --region us-east-1 --name k8s-mastery-cluster
```
Now `kubectl get pods` talks to AWS, not Minikube!

## 5. Deploying our App (Phase 6 Chart)
We can use the SAME Helm chart!
```bash
# Important! EKS needs a LoadBalancer, not NodePort usually
helm upgrade --install my-release k8s/06-advanced/my-chart \
  --set frontend.service.type=LoadBalancer
```
