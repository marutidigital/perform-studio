# Perform Studio Genève

Standalone Next.js recreation of the studio's customized Fightness site. The site includes French and English pages, a 22-service catalogue, individual service pages, an FAQ, and a consultation request form. Fonts and illustrative photos are bundled locally.

The design is based on the [Fightness template by Duncan Shen](https://www.framer.com/marketplace/templates/fightness/) and the studio's customized site. The template photos are illustrations. Replace the founder image with an approved portrait of Sylvain Delobel when available.

## Local development

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

To generate the deployable website:

```sh
npm run build
```

The completed build is in `out/`.

## Vercel

Import a repository containing this project. Select the Next.js framework preset and leave the build settings at their defaults. If the repository contains this folder alongside other projects, set the Root Directory to `perform-studio-next`.

## Hostinger

Open File Manager for the target website and upload the **contents** of `out/` into `public_html`. Keep the directory structure and make sure `index.html` is at the root of `public_html`.

## Booking

The form prepares a draft addressed to `info@performstudio.ch` in the visitor's email app. The visitor sends the email. Direct submission from the website would require a form service or email backend.
