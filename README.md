# Full Stack Jenkins CI/CD Project

A production-style learning project using React, Node.js/Express, PostgreSQL, Docker and Jenkins.

## Architecture

Browser -> Nginx/React -> Node.js API -> PostgreSQL
                         ^
                         |
                       Jenkins
              checkout -> test -> build -> deploy

## Run locally

Prerequisites:
- Docker Desktop
- Git
- Node.js 22+ for local development

Run:

```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:8080
- Backend health: http://localhost:5000/api/health

Stop:

```bash
docker compose down
```

## Jenkins setup

1. Install Jenkins on a Linux VM or use Docker.
2. Install Git, Docker and Docker Compose on the Jenkins agent.
3. Add the Jenkins user to the Docker group:
   `sudo usermod -aG docker jenkins`
4. Restart Jenkins.
5. Create a Pipeline job.
6. Connect the Git repository.
7. Set the Pipeline definition to `Jenkinsfile from SCM`.
8. Push a commit to trigger the pipeline.

## Recommended production improvements

- Store PostgreSQL credentials in Jenkins Credentials.
- Use Docker registry credentials rather than local image names.
- Deploy to a dedicated server/Kubernetes instead of the Jenkins host.
- Add SonarQube, Trivy, OWASP dependency checks and unit/integration tests.
- Add GitHub webhook for automatic builds.
- Use HTTPS and a reverse proxy.
- Use managed PostgreSQL and secrets management.
