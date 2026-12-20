# CaseStudy Maker AI

A responsive React + TypeScript + Tailwind starter for generating, editing, saving and exporting academic case studies as A4 PDFs.

## Run locally / in a browser IDE

1. Upload or extract this ZIP into your project workspace.
2. Open the project folder in the terminal.
3. Run `npm install`.
4. Run `npm run dev -- --host 0.0.0.0`.
5. Open the preview URL shown by your IDE.

If your IDE has an Import Project / Upload ZIP option, upload the ZIP and choose this folder as the project root.

## What works immediately

- Responsive landing page, create form and document library.
- Demo case-study content when AI is not configured.
- Editable section headings and content; add/remove sections.
- A4 portrait/landscape PDF download using jsPDF + html2canvas.
- Copy document content.
- Browser-local save fallback when Supabase is not configured.
- Dark mode.

**Demo content is a starter draft, not researched or verified academic work.** Review all content, calculations and references before submission.

## Enable real AI generation (secure)

1. Create a Supabase project.
2. In Supabase Dashboard > SQL Editor, run `supabase/schema.sql`.
3. Deploy the Edge Function in `supabase/functions/generate-case-study`.
4. Set the secret in Supabase:
   `supabase secrets set OPENAI_API_KEY=your_key_here`
5. In the project root, create `.env` using `.env.example`:
   ```
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
6. Restart the dev server / redeploy the frontend.

The OpenAI key belongs only in Supabase Edge Function secrets. Never add it to `.env`, frontend source, GitHub or browser code. The supplied function uses `gpt-4o-mini`; change the model in the Edge Function if needed.

For Supabase CLI deployment:
- Install and authenticate the Supabase CLI.
- Link your project: `supabase link --project-ref YOUR_PROJECT_REF`
- Set secret: `supabase secrets set OPENAI_API_KEY=...`
- Deploy: `supabase functions deploy generate-case-study`

## Enable cloud login and saved projects

The app uses Supabase Auth and the `case_studies` table. Enable Email authentication in Supabase Dashboard > Authentication > Providers. Run the SQL schema above to create the table and row-level security policies. The anon key is intended for frontend use when RLS is configured; never use the service-role key in the browser.

## PDF notes

PDFs are created on the user's device from the document preview. A4 portrait is default; landscape is selectable. The generated PDF includes the cover and editable sections. For very long documents, check page breaks and review the downloaded PDF before submitting.

## Important next improvements

- Add a true page-layout engine for exact page-count pagination and automatic table of contents.
- Add section-by-section AI regeneration and image/diagram uploads.
- Add a rich-text editor and source verification workflow.
- Add stronger server-side authentication/authorization checks to the Edge Function before production launch.
