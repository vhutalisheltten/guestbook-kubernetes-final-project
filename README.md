# Kubernetes Guestbook Final Project

This project contains the Guestbook v1/v2 application, Dockerfile, Kubernetes
Deployment and Service, Horizontal Pod Autoscaler, and an automated Kind workflow
for demonstrating autoscaling, rolling updates, rollout history, and rollback.

## Build and push to IBM Cloud Container Registry

Replace `REGION` and `YOUR_NAMESPACE`.

```sh
cp versions/index-v1.html index.html
docker build -t guestbook:v1 .
ibmcloud cr login
docker tag guestbook:v1 REGION.icr.io/YOUR_NAMESPACE/guestbook:v1
docker push REGION.icr.io/YOUR_NAMESPACE/guestbook:v1
ibmcloud cr images
```

Build and push v2 after restoring the v2 `index.html` from Git:

```sh
docker build -t guestbook:v2 .
docker tag guestbook:v2 REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
docker push REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
```

## Kubernetes

```sh
kubectl apply -f kubernetes/deployment.yml
kubectl apply -f kubernetes/hpa.yml
kubectl get hpa
kubectl rollout history deployment/guestbook
kubectl rollout undo deployment/guestbook
kubectl get rs
```

The GitHub Actions workflow performs these operations in a temporary Kind cluster
and uploads real terminal evidence.
