# Resume.AI

Review a PDF resume against a job description, see an estimated applicant tracking system (ATS) score, and get specific edits to try before applying. Leave the job description blank for a general review.

[How it works](#how-it-works) · [Local setup](#local-setup) · [Code guide](#code-guide) · [MIT license](LICENSE)

![Resume.AI home page showing a sample software engineering resume, an ATS score, matched skills, and a suggested edit](public/screenshots/image.png)

## How it works

1. **Upload a resume.** Sign in with email or Google and choose a PDF with selectable text. PDF.js extracts the text in your browser. Image-only scans need OCR first.
2. **Choose a review.** Select Groq or Gemini, optionally paste the job description, and click **Execute AI Analysis**.
3. **Review the suggestions.** The report shows a score from 0 to 100 and recommendations for improving the resume. The prompt asks for five specific edits.
4. **Revisit your reports.** Open **Saved History** to review earlier results, listen to feedback using browser speech synthesis, or delete a report. When history loads more than 10 reports, it removes the oldest.

### What the score means

Both providers use the same scoring prompt. The percentages below are instructions to the model, so the score can vary between runs. Use it to guide revisions. Each employer may screen applications differently.

| Criterion          | Weight | What the model looks for                                 |
| ------------------ | -----: | -------------------------------------------------------- |
| Impact and metrics |    40% | Evidence of results, such as time saved or costs reduced |
| Keyword alignment  |    35% | Skills and experience relevant to the target role        |
| Formatting         |    25% | Signs of parsing issues in the extracted text            |

**Where your data goes.** The app sends the extracted text and optional job description to the selected AI provider through a Next.js Server Action. Supabase stores the report, filename, job description, provider, and record metadata. The original PDF stays in the browser.

## Local setup

Use Node.js 24 and npm. You’ll need a Supabase project and API keys for Groq, Gemini, and Resend.

### 1. Install dependencies

```bash
git clone https://github.com/Kunal-Kumar-Soni/ai_resume_analyser.git
cd ai_resume_analyser
npm ci
```

### 2. Configure the environment

Create `.env.local` in the project root and replace the placeholders with your own values.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
GROQ_API_KEY=your-groq-key
GEMINI_API_KEY=your-gemini-key
RESEND_API_KEY=your-resend-key
```

Only the two `NEXT_PUBLIC_` values are exposed to the browser. Use the Supabase public client key here. Keep the provider keys server-side and leave `.env.local` out of Git.

Resend handles the contact form. Before testing email delivery, set the sender and recipient for your own account in [actions/contact.ts](actions/contact.ts).

### 3. Set up Supabase

Enable email and password sign-in. To use Google sign-in, configure the Google provider in Supabase Auth and allow `http://localhost:3000` as a redirect URL.

The app expects a table named `public.resumeai`. The database supplies the owner from the signed-in session. Row-level security limits each user to their own reports.

<details>
<summary>Show example SQL for a new Supabase project</summary>

Run this once in the Supabase SQL editor. If you already have a table, compare its columns and policies with this example.

```sql
create table public.resumeai (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  fetchid text not null unique,
  title text not null,
  job_description text,
  model_selection text not null,
  result text
);

alter table public.resumeai enable row level security;
grant select, insert, delete on public.resumeai to authenticated;

create policy "Read own reports" on public.resumeai
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "Save own reports" on public.resumeai
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "Delete own reports" on public.resumeai
  for delete to authenticated using ((select auth.uid()) = user_id);
```

</details>

For live history updates, add `public.resumeai` to the `supabase_realtime` publication.

### 4. Start the app

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000), sign in, and run an analysis with a sample PDF. Open **Saved History** to confirm the report was saved.

## Code guide

Resume.AI uses the Next.js App Router, React, TypeScript, Tailwind CSS, and shadcn/ui components.

| Area                       | Entry points                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| Authentication             | [Sign-in and sign-up](app/%28auth%29) · [Session provider](context/AuthProvider.tsx)                   |
| Resume upload              | [Workspace](app/%28main%29/fileshare/page.tsx) · [PDF text extraction](lib/getPDFText.ts)              |
| Models and scoring prompts | [Groq](actions/groq.ts) · [Gemini](actions/gemini.ts)                                                  |
| Results and narration      | [Report components](components/fileshare) · [Saved history](app/%28main%29/fileshare/history/page.tsx) |

Run `npm run lint` for ESLint and `npm run format:check` for Prettier. Use `npm run build` followed by `npm start` to test a production build locally.

## Author and license

Built by [Kunal Kumar Soni](https://github.com/Kunal-Kumar-Soni). Released under the [MIT License](LICENSE).
