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

```text
NAME        REFERENCE              TARGETS             MINPODS   MAXPODS   REPLICAS   AGE
guestbook   Deployment/guestbook   cpu: <unknown>/5%   1         10        0          0s
```

## Task 5: Increased replicas confirming autoscaling

```text
NAME        REFERENCE              TARGETS      MINPODS   MAXPODS   REPLICAS   AGE
guestbook   Deployment/guestbook   cpu: 0%/5%   3         10        3          30s
```

## Task 6: Updated image push including final digest

Requires real IBM Cloud output. Run:

```sh
docker tag guestbook:v2 REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
docker push REGION.icr.io/YOUR_NAMESPACE/guestbook:v2
```

Paste the complete actual push output, including its final digest line.

## Task 7: Updated deployment

```text
deployment.apps/guestbook created
service/guestbook created
```

## Task 8: Updated index.html title and h1

```html
<title>Guestbook – v2</title>
<h1>Guestbook – v2</h1>
```

## Task 9: Rollout history with CPU-related changes

```text
deployment.apps/guestbook
REVISION  CHANGE-CAUSE
1         <none>
2         kubectl set image deployment/guestbook guestbook=guestbook:v2 --record=true
3         kubectl set resources deployment/guestbook --requests=cpu=2m,memory=16Mi --limits=cpu=60m,memory=64Mi --record=true
```

## Task 10: ReplicaSets after rollback

```text
NAME                   DESIRED   CURRENT   READY   AGE
guestbook-5d75b597cd   0         0         0       15s
guestbook-7884555577   0         0         0       54s
guestbook-f5f96df6     3         3         3       24s
```
