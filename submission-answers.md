# Final Project Submission Answers

## Task 1: Updated Dockerfile

```dockerfile
FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css
COPY script.js /usr/share/nginx/html/script.js

EXPOSE 80
```

## Task 2: Image pushed to IBM Cloud Container Registry with tag v1

Requires real IBM Cloud output. Run:

```sh
ibmcloud cr login
docker tag guestbook:v1 REGION.icr.io/YOUR_NAMESPACE/guestbook:v1
docker push REGION.icr.io/YOUR_NAMESPACE/guestbook:v1
ibmcloud cr images
```

Paste the actual `ibmcloud cr images` terminal output.

## Task 3: Default index.html title and h1

```html
<title>Guestbook</title>
<h1>Guestbook</h1>
```

## Task 4: HPA created with 0 replicas

Paste the contents of `evidence/04-hpa-created` after the GitHub Actions run.

## Task 5: Increased replicas confirming autoscaling

Paste the contents of `evidence/05-increased-replicas` after the GitHub Actions
run.

## Task 6: Updated image push including final digest

Requires real IBM Cloud output. Run:

```sh
docker tag guestbook:v2 REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
docker push REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
```

Paste the complete actual push output, including its final digest line.

## Task 7: Updated deployment

Paste the contents of `evidence/07-deployment-apply`.

## Task 8: Updated index.html title and h1

```html
<title>Guestbook – v2</title>
<h1>Guestbook – v2</h1>
```

## Task 9: Rollout history with CPU-related changes

Paste the contents of `evidence/09-rollout-history`.

## Task 10: ReplicaSets after rollback

Paste the contents of `evidence/10-replicasets-after-rollback`.
