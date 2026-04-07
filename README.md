# Green Growing Garden - socials

A link-in-bio and contact page for the **Green Growing Garden** organization — our shared social presence across 
Instagram, TikTok, and the web.

Built with Next.js and deployed as a Docker container.

---

## What it does

- Displays all relevant social media links and profiles for [@green.growing.garden](https://www.instagram.com/green.growing.garden)
- Provides a contact form powered by [Resend](https://resend.com)
- Serves as the landing page behind [greengrowinggarden.com](https://greengrowinggarden.com)

---

## Tech stack

| Tool                                          | Purpose                     |
|-----------------------------------------------|-----------------------------|
| [Next.js](https://nextjs.org/)                | Framework (App Router)      |
| [TypeScript](https://www.typescriptlang.org/) | Type safety                 |
| [Tailwind CSS](https://tailwindcss.com/)      | Styling                     |
| [Biome](https://biomejs.dev/)                 | Linting & formatting        |
| [Resend](https://resend.com/)                 | Contact form email delivery |
| [Docker](https://www.docker.com/)             | Containerised deployment    |

---

## Getting started

### Prerequisites

- Node.js 20+
- A Resend API key (free tier is sufficient)

### Local development

```bash
git clone https://github.com/Green-Growing-Garden/socials.git
cd socials
npm install
```

Create the environment file `.env` and fill in your values:

```env
RESEND_API_KEY=re_...
RESEND_CONTACT_FROM="Green Growing Garden - Socials <socials@greengrowinggarden.com>"
RESEND_CONTACT_TO="contact@greengrowinggarden.com"
```

Then start the dev server:

```bash
npm run dev
```

The app is available at [http://localhost:3000](http://localhost:3000).

### Linting & formatting

This project uses [Biome](https://biomejs.dev/) instead of ESLint + Prettier.

```bash
# Check
npm run biome:check

# Apply fixes
npm run biome:format
```

---

## Deployment

The app runs as a Docker container. A `Dockerfile` is included in the repository.

### Build and run locally with Docker

```bash
docker build -t socials .

docker run -p 3000:3000 \
  -e RESEND_API_KEY=re_... \
  -e RESEND_CONTACT_FROM="Green Growing Garden - Socials <socials@greengrowinggarden.com>" \
  -e RESEND_CONTACT_TO="contact@greengrowinggarden.com" \
  socials
```

The app is then available at [http://localhost:3000](http://localhost:3000).

### Production deployment

On the server, pull the latest code, rebuild the image, and restart the container:

```bash
git pull
 
docker build -t socials .
 
docker run -d --restart unless-stopped \
  -p 3000:3000 \
  --env-file .env \
  --name socials \
  socials
```

If a previous container is already running, stop and remove it first:

```bash
docker stop socials && docker rm socials
```

Make sure the `.env` file on the server contains the production values. It is not committed to the repository.

---

## License

MIT © [Green Growing Garden](https://github.com/Green-Growing-Garden) ([contact@greengrowinggarden.com](mailto:contact@greengrowinggarden.com))
