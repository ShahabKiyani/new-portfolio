# Shahab Kiyani Portfolio

A content-driven portfolio built with Next.js, TypeScript, and Tailwind CSS. The site is designed so most updates happen in one place: `src/data/site-content.ts`.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build for production

```bash
npm run build
```

## Update content

Most portfolio content lives in `src/data/site-content.ts`.

Use that file to update:

- hero headline and summary
- metrics
- projects
- experience entries
- leadership cards
- research section
- skills
- contact links
- resume path

## Add a new project

Open `src/data/site-content.ts` and add another object to the `projects` array. Include:

- `title`
- `subtitle`
- `timeframe`
- `description`
- `role`
- `image`
- `skills`
- `bullets`
- `links`

Project images should go in `public/images`.

## Replace the resume

The resume button currently points to the resume PDF from Shahab's previous public portfolio repository. To host a resume directly in this repo, add a PDF here:

```txt
public/resume/Shahab_Kiyani_Resume.pdf
```

Then update `resumePath` in `src/data/site-content.ts` to:

```txt
/resume/Shahab_Kiyani_Resume.pdf
```

## Contact form

By default, the contact form opens an email draft to `skiyani109@gmail.com`.

To use a hosted form provider such as Formspree or Web3Forms, set this environment variable in Vercel:

```txt
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://your-form-endpoint.example
```

No API key is hardcoded in the app.

## Deploy to Vercel

1. Import this repository into Vercel.
2. Keep the default Next.js settings.
3. Add `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` only if you want the form to submit to a provider.
4. Deploy.
