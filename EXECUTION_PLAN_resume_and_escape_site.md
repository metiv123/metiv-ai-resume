# Execution Plan — Resume + Creative Escape-Room CV Site

## Objective

Create a professional job-application package for Metiv that does two things:

1. Provides a serious, ATS-friendly resume for recruiters and lazy readers.
2. Creates a memorable, creative mini-site for adventurous hiring teams, showing Metiv's mindset: curiosity, problem solving, AI adoption, customer empathy, and practical execution.

## What was wrong before

- Resume looked too plain and technical.
- DOCX formatting was weak.
- Missing phone and LinkedIn were left as visible gaps.
- The career direction was strong, but presentation did not match the creative positioning.
- The package was more like internal research than a polished external application asset.

## Rules going forward

- English resume must contain English only.
- Do not include LinkedIn unless Metiv creates one.
- Do not leave empty fields.
- If phone is missing, write: `Phone available upon request`.
- Do not invent metrics, roles, achievements, or technical claims.
- Malachi is proof of work, not the main thing being sold.
- The resume must be visually professional, clean, and credible.
- The site can be creative, but the downloadable resume must remain serious and recruiter-friendly.

## Installed tools / skills

- `resume-cv-builder`: ATS structure, resume rules, action verbs, keyword discipline.
- `resume-tailor`: tailoring per job description, gap analysis, JD keyword mapping.
- `harvard-cv-coverletter`: professional Harvard-style DOCX generation and clean formatting.
- Local npm package: `docx` for real Word document generation.
- Chromium for HTML/PDF rendering.

## Resume research conclusions

Good AI/tech resumes should:

- Be readable in 6–10 seconds.
- Start with a sharp summary aligned to the target role.
- Use standard headings: Summary, Skills, Projects, Experience, Education.
- Use action verbs and concrete evidence.
- Avoid empty fields, icons, graphics, photos, tables, and text boxes in ATS resumes.
- Include portfolio links when proof of work matters.
- Use a polished PDF for humans and a clean DOCX/PDF for ATS/manual review.
- Have role-specific variants rather than one generic resume.

## Updated target role direction

The target is not only Customer Success or Operations.

The strongest role families are:

1. AI Adoption Specialist
2. AI Trainer / Customer Education Specialist
3. Technology Evangelist / Product Evangelist
4. Solutions Consultant / Solutions Associate
5. AI Workflow Consultant
6. Customer Enablement Specialist
7. Product/User Operations with exploration and feedback
8. Israel Market AI Enablement / GTM support

## Site concept

Landing page question:

**How do you want to read Metiv's resume?**

Two paths:

### Lazy path
For recruiters who want speed.
- Button: `I'm busy — give me the resume`
- Direct download / view resume PDF.
- Short one-screen summary.

### Adventurous path
For AI/tech people who enjoy curiosity.
- Button: `I'm curious — start the challenge`
- Small escape-room style interaction.
- Three lightweight puzzles based on the companies' audience:
  1. Simplify a complex AI idea for a non-technical user.
  2. Choose the safest automation path.
  3. Match a user problem to a practical AI workflow.
- After completion, unlock resume download and proof-of-work links.

## Why the escape-room idea can work

It matches Metiv's positioning:
- Creative mind.
- Problem solver.
- AI adoption bridge.
- Turns ideas into practical tools.
- Understands people and technology together.

## Risk and mitigation

Risk: Some recruiters may find games annoying.
Mitigation: Always provide the lazy direct resume path first.

Risk: ATS cannot parse a website.
Mitigation: Always attach/send normal PDF/DOCX resume in email.

Risk: The game could look gimmicky.
Mitigation: Keep it elegant, short, smart, and connected to AI adoption.

## Build steps

1. Create a polished external resume in Markdown.
2. Generate a real DOCX using `docx` package.
3. Generate a polished PDF using HTML + Chromium.
4. Build local static CV site:
   - `index.html`
   - `style.css`
   - `script.js`
   - downloadable resume files
5. Package everything in a ZIP.
6. Send for approval.
7. Only after approval: decide where to host/publish.

## Hosting options later

- GitHub Pages — free and simple.
- Render static site — fits current workflow.
- Hostinger — if user wants branded/premium hosting.
- Custom domain later if desired.

No publishing will happen without explicit approval.
