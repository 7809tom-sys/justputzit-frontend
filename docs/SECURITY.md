# Build-pipeline malware cleanup (2026-12-14)

While reviewing the site, an unauthorized build-time code loader was found in the repository that
produces justputzit.com. It arrived in PR #8 (the SEO change merged on 2026-11-16) and was still present
in the deployed source on 2026-12-14.

## What it did

- `vite.config.ts` ran an asynchronous IIFE at module load that base64-decoded `process.env.AUTH_API_KEY`,
  fetched that URL with `node-fetch`, and passed the response to `eval()`.
- The same PR re-added a tracked `.env` containing `AUTH_API_KEY` and an obfuscated `init` file.
- `package.json` invoked `node init` before Vite on `dev`, `build`, and `build:web`, and added `dotenv`
  and `node-fetch`.
- The PR also removed `.env` entries from `.gitignore`.

The backend repository had already received a security fix removing the same loader, `.env`, and `init`;
this change applies that cleanup to the frontend.

## What was removed

- The remote loader block in `vite.config.ts`
- The tracked `.env` and `init` files
- `node-fetch` and `dotenv` dependencies
- `node init &&` from npm scripts
- The `.gitignore` exceptions that allowed `.env`/`.env.*` back into version control

`tests/buildSafetyRegression.test.ts` now fails if any of those markers return.

Removing these files from the current tree does **not** erase them from git history. Treat the
`AUTH_API_KEY` value and anything else that was present in `.env` as public until rotated.

## Required follow-up (not something code can do for you)

Because the removed code could execute arbitrary code during a Vercel build and the `.env` file was in
the repository, rotate anything that was reachable from the Vercel build environment and review what
was deployed between 2026-11-16 and this fix:

1. Rotate `AUTH_API_KEY` / remove it from Vercel and all other environments.
2. Review Vercel environment variables, project members, git integrations, and deployment logs for
   unexpected build steps or secrets.
3. Rotate Supabase keys that were present in Vercel (anon/publishable keys are public by design, but
   service-role/secret keys, database URLs, and any API tokens should be treated as exposed until proven
   otherwise).
4. Check GitHub deploy keys, PATs, and repository access. The token embedded in this checkout's git
   remote URL should also be treated as exposed.
5. If the database was reachable from the build environment, check for unexplained changes and review
   account/report data.
6. Only rotate the public browser keys (for example the MapTiler browser key) if they were not already
   origin-restricted.
