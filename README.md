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
nginx.conf