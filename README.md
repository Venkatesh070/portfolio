# Venkatesh Thanneeru — Portfolio

Personal site for Venkatesh Thanneeru, a freelance mobile and web application developer. The site is a Next.js app with a contact form that emails inquiries through Resend.

## Local setup

Requirements: Node.js 20.9 or newer, and npm.

```bash
cd portfolio
npm install
cp .env.example .env.local
```

Fill in `.env.local`. Public contact links stay empty until the matching variable is set.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # local development
npm run typecheck  # TypeScript
npm run lint       # ESLint
npm run build      # production build
npm start          # serve the production build
```

## Environment variables

| Variable | Where it is used |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, Open Graph, sitemap, JSON-LD |
| `NEXT_PUBLIC_EMAIL` | Mailto link. Shown only when it looks like an email |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp button and link. Digits only, country code included |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn link |
| `NEXT_PUBLIC_GITHUB_URL` | GitHub link |
| `RESEND_API_KEY` | Server-only email API key |
| `CONTACT_RECEIVER_EMAIL` | Inbox that receives form submissions |
| `RESEND_FROM_EMAIL` | Verified sender, such as `Venkatesh Thanneeru <hello@yourdomain.com>` |

`NEXT_PUBLIC_` values are visible in the browser. `RESEND_API_KEY` and `CONTACT_RECEIVER_EMAIL` are read only on the server. Do not commit `.env.local`.

### Resend

1. Create an API key in Resend.
2. Verify the domain you will send from.
3. Set `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, and `RESEND_FROM_EMAIL`.
4. Redeploy after changing any `NEXT_PUBLIC_` variable. Those values are baked in at build time.

Until email is configured, the form returns a clear error and the visitor can use the email or WhatsApp link instead. The form also checks the same schema on the server, ignores a hidden honeypot field, rejects very fast submissions, and limits repeat posts from one network.

## Edit the content

- Projects, feature status, and screenshot paths: `src/data/projects.ts`
- Services: `src/data/services.ts`
- Skills: `src/data/skills.ts`
- Navigation labels: `src/data/navigation.ts`
- Employment timeline: `src/data/experience.ts`

To show a real project screenshot, add the file under `public/projects/` and set `image` and `imageAlt` on that project. Leave `image` unset to keep the layout preview.

Feature status is `completed` or `planned`. Edulynk’s SaaS packaging is marked `planned`. Change that in the data file if the scope is different.

## Deploy on Vercel

1. Push the `portfolio` directory to a Git host. Do not include `.env.local`.
2. In Vercel, import the repository. If the Next.js app is not the repository root, set the root directory to `portfolio`.
3. Framework preset: Next.js. Install command `npm install`. Build command `npm run build`.
4. Add every variable from `.env.example`. Use the production URL for `NEXT_PUBLIC_SITE_URL` (no trailing slash).
5. Deploy, then open `/`, a project case study, `/sitemap.xml`, and `/robots.txt`.
6. Submit the contact form and confirm the message arrives at `CONTACT_RECEIVER_EMAIL`.

## Replace before you publish

- `public/images/venkatesh.jpeg` — portrait
- `public/Venkatesh-Thanneeru-Resume.pdf` — the current file is the software-developer resume. It still lists Miraki Technologies as a current role and includes performance percentages. Update it before sharing the download. The site timeline uses the relieving date of 3 April 2026 and does not repeat those percentages.
- Confirm the public email. The resume text reads `thanneeruvenkat1910@email.com`, and `email.com` may be a placeholder.
- Add a GitHub URL if you want that link shown.
- Replace project previews with real screenshots in `src/data/projects.ts`.
- Rename “Enterprise Web Platform” if you can share the product name.
- Confirm Edulynk completed and planned items.
- Confirm the BentoLabs dates (May 2023–Sep 2024) against the experience letter. CodeTechnoSoft dates follow the service certificate (Dec 2021–Mar 2023). The independent entry starts in April 2026, after Miraki.
