# Automated CI/CD Deployment Platform

A DevOps portfolio project demonstrating how to build, containerize, automate, and deploy a Node.js REST API using Docker, GitHub Actions, GitHub Container Registry (GHCR), and Kubernetes.

## Project Overview

This project implements an automated CI/CD workflow for a Node.js REST API.

The application is containerized using Docker. GitHub Actions automates Continuous Integration (CI) and Continuous Delivery (CD) workflows. Docker images are published to GitHub Container Registry (GHCR), and the application is deployed to a local Kubernetes cluster.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend application |
| Express.js | REST API framework |
| Git & GitHub | Version control and source code hosting |
| Docker | Application containerization |
| GitHub Actions | CI/CD automation |
| GitHub Container Registry | Docker image storage |
| Kubernetes | Container orchestration |
| Docker Desktop | Local Kubernetes environment |

## System Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    +----------------------+
    |                      |
    v                      v
 CI Pipeline          CD Pipeline
    |                      |
    v                      v
Install Dependencies  Build Docker Image
Check JavaScript      Push Image to GHCR
    |                      |
    v                      v
Validation           GitHub Container Registry
                           |
                           v
                    Kubernetes Deployment
                           |
                           v
                    Kubernetes Service
                           |
                           v
                    3 Application Pods
```

## Application Features

The REST API provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message and API version |
| GET | `/health` | Application health check |
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Mark a task as completed |

## CI/CD Pipeline

### Continuous Integration (CI)

GitHub Actions automatically executes the CI workflow when code is pushed to the `main` branch or a pull request is created.

The CI pipeline performs:

1. Checkout source code.
2. Setup Node.js 22.
3. Install dependencies using `npm ci`.
4. Validate JavaScript syntax using `node --check`.

### Continuous Delivery (CD)

The CD workflow automatically:

1. Checks out the repository.
2. Sets up Docker Buildx.
3. Authenticates with GitHub Container Registry.
4. Builds the Docker image.
5. Pushes the image to GHCR.

**Docker Image:**

```text
ghcr.io/pathumnimsara/devops-cicd-project:latest
```

## Docker Setup

Build the Docker image:

```bash
docker build -t devops-task-api:v1 .
```

Run the container:

```bash
docker run -d -p 3000:3000 --name devops-task-container devops-task-api:v1
```

Test the API:

```bash
curl http://localhost:3000/health
```

## Kubernetes Deployment

The application is deployed to a local Kubernetes cluster using Docker Desktop.

### Create Namespace

```bash
kubectl create namespace devops-project
```

### Deploy Application

```bash
kubectl create deployment devops-task-api \
  --image=ghcr.io/pathumnimsara/devops-cicd-project:latest \
  --namespace=devops-project
```

### Expose Application

```bash
kubectl expose deployment devops-task-api \
  --type=NodePort \
  --port=3000 \
  --target-port=3000 \
  --namespace=devops-project
```

### Scale Application

Run three replicas:

```bash
kubectl scale deployment devops-task-api \
  --replicas=3 \
  -n devops-project
```

### Verify Deployment

```bash
kubectl get deployments -n devops-project
kubectl get pods -n devops-project
kubectl get services -n devops-project
```

## Kubernetes Port Forwarding

Access the application locally:

```bash
kubectl port-forward service/devops-task-api 3000:3000 -n devops-project
```

Open:

- http://localhost:3000/
- http://localhost:3000/health
- http://localhost:3000/api/tasks

## Project Status

- [x] Node.js REST API development
- [x] Git and GitHub integration
- [x] Docker containerization
- [x] GitHub Actions CI pipeline
- [x] GitHub Actions CD pipeline
- [x] Docker image publishing to GHCR
- [x] Kubernetes deployment
- [x] Kubernetes Service configuration
- [x] Horizontal scaling with 3 replicas
- [x] Service endpoints configured for all replicas

## Learning Outcomes

Through this project, I gained practical experience in:

- Version control using Git and GitHub.
- Containerizing Node.js applications with Docker.
- Automating CI/CD pipelines using GitHub Actions.
- Publishing container images using GHCR.
- Deploying applications using Kubernetes.
- Scaling applications using Kubernetes replicas.
- Exposing applications through Kubernetes Services.

## Future Improvements

- Implement automated application testing.
- Add Kubernetes deployment automation to the CD pipeline.
- Implement monitoring and logging.
- Introduce infrastructure configuration using Kubernetes YAML manifests.

## Author

**Pathum Nimsara**

GitHub: [@pathumnimsara](https://github.com/pathumnimsara)

## License

This project is created for educational and portfolio purposes.
