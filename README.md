# AI priorities assessment (Jeddah)

Questionnaire for executives, hosted on Vercel. No Claude account needed to answer.

- `/` : the form. Answers save as people go; a respondent can come back on the same device to finish or edit.
- `/admin` : organiser view (password): respondents, summary by question, details, CSV / copy, delete.
- Answers are stored in Upstash Redis (free tier is plenty).

## Deploy on Vercel (once)

1. Vercel → **Add New → Project** → import this GitHub repo. Framework preset: **Other**. Deploy.
2. Project → **Storage** → **Create / Connect Database** → **Upstash for Redis** (free) → connect it to the project.
   This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically.
3. Project → **Settings → Environment Variables** → add `ADMIN_PASSWORD` (a long password, for `/admin`).
4. **Deployments → Redeploy** so the new variables are picked up.

Optional: `RETENTION_DAYS` (default `30`). Submitted answers are deleted automatically that many days after
submission, as the form promises. Set `0` to keep them. Unfinished drafts are deleted after 90 days.
Export the CSV before the deadline if you need to keep a copy.

## Edit the questions

All questions live in `public/questions.js` (used by both the form and the organiser view).
