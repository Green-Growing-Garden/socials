# Contributing

## Getting set up

Follow the steps in the [README](./README.md) to get the project running locally. Make sure `npm run check` passes before you start working.

---

## Branching

We use a simple branch model:

- `main` — always deployable, reflects what is running in production
- Feature or fix branches — branch off `main`, merge back into `main` via pull request

Branch names follow this pattern:

```
<type>/<short-description/issue>
```

Examples:

```
feat/add-youtube-link
fix/contact-form-validation
chore/update-dependencies
```

Types: `feat`, `fix`, `chore`, `style`, `refactor`, `docs`

---

## Commits

We follow [Conventional Commits](https://www.conventionalcommits.org/) loosely. The important thing is that the message tells you *what changed and why*, not just *what you did*.

```
feat: add YouTube link to social list
fix: prevent contact form double-submit on slow connections
chore: bump Next.js to 15.x
```

Keep the subject line under 72 characters. If you need to explain more, add a blank line and a short body.

---

## Pull requests

- Open a PR against `main`
- Give it a short, descriptive title (same style as a commit message)
- A brief description of what changed is enough — no formal template required
- The other person should review before merging, unless it is a trivial fix (typo, dependency bump, copy change)

We are not strict about squashing. Merge commits are fine for feature branches; squash if the history is messy.

---

## Code style

Formatting and linting is handled by [Biome](https://biomejs.dev/). There is nothing to configure manually — just run:

```bash
npm run biome:format
```

before committing. The CI pipeline will verify this.

A few conventions to keep in mind:

- React components go in `src/components/`, one component per file, named the same as the file
- API routes live under `app/api/`
- Keep environment-specific values in `.env` on the server — never commit secrets

---

## Questions

If something is unclear, open an issue or just message directly. There is no formal issue template.
