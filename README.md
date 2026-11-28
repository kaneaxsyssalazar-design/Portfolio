# Kane Salazar: Portfolio

A portfolio website that showcases my course work from the Full-Stack Web Developer program at Red River College Polytech. It is a Create React App (TypeScript) site built with my own UI component library (`Button`, `Card`, `Text`, `HeroImage`) and served in production from a Docker container.

**Sections:** Basic information, Work, Skills, Resources, Developer Setup.

## Run the site with Docker

The site runs at **http://localhost:5575** (also http://127.0.0.1:5575).

### Requirements

- [Docker Desktop](https://www.docker.com/products/docker-desktop/), installed and running
- Git

### Steps

1. Clone the repository and open the folder:

   ```bash
   git clone https://github.com/kaneaxsyssalazar-design/Portfolio.git
   cd Portfolio
   ```

   If the project files are in a subfolder, `cd` into the folder that contains the `Dockerfile`.

2. Build the image:

   ```bash
   docker build -t salazar_kane_final_site .
   ```

3. Start the container:

   ```bash
   docker run -d -p 5575:5575 --name salazar_kane_coding_assignment14 salazar_kane_final_site
   ```

4. Open **http://localhost:5575** in a browser.

### Stop and remove

```bash
docker stop salazar_kane_coding_assignment14
docker rm salazar_kane_coding_assignment14
```

Remove the old container before running step 3 again, or Docker will report that the name is in use.

### Docker details

| Item | Value |
| --- | --- |
| Container name | `salazar_kane_coding_assignment14` |
| Working directory | `/salazar_kane_final_site` |
| Port | 5575 |
| Build | Multi-stage: Node builds the production bundle, nginx serves it |

## Run without Docker (development)

```bash
npm install
npm start
```

This opens the development server at http://localhost:3000. To create the production build yourself, run `npm run build`.

## Project structure

```
src/
  components/   UI component library (Button, Card, Text, HeroImage, ...)
  data/         portfolio content (projects, skills, resources, setup)
  sections/     Work, Skills, Resources, DevSetup
  theme.ts      shared colours and breakpoints
Dockerfile      production image
nginx.conf      serves the build on port 5575
```

## CI/CD summary

Continuous integration and continuous delivery (CI/CD) automate how code gets from my machine to a running application.

1. **Commit.** Small commits are pushed to GitHub, one per feature, so every change is tracked and reviewable.
2. **Continuous integration.** Every push to `main` starts a GitHub Actions workflow (`.github/workflows/ci.yml`). The first job installs dependencies and runs `npm run build`, which type-checks the TypeScript and creates the production bundle. If the code does not compile, the pipeline fails. In my UI component library repo, formatting (Prettier), linting (ESLint) and unit tests (Jest) also run in a Husky pre-commit hook and in GitHub Actions.
3. **Build artifact.** The second job builds the Docker image. The Dockerfile has two stages: stage one installs dependencies and creates the optimized production bundle, and stage two copies only the built files into a small nginx image.
4. **Smoke test.** The workflow starts the container on port 5575 and requests the page, so a broken image is caught before anyone runs it.
5. **Continuous delivery.** The same image runs identically on any machine with Docker. Delivering a new version means building a new image and starting a new container, which removes "it works on my machine" problems.

[![CI](https://github.com/kaneaxsyssalazar-design/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/kaneaxsyssalazar-design/Portfolio/actions/workflows/ci.yml)

## Built with

React 18, TypeScript, styled-components, Docker, nginx, and my own component library from Assignments 12 and 13.

## Author

Kane Salazar. [GitHub](https://github.com/kaneaxsyssalazar-design) · [LinkedIn](https://www.linkedin.com/in/kane-salazar/)