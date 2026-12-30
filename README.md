# SLMN · Maks Solomon

My personal portfolio for frontend projects, electronic music and DJ sets.

![Cyan and white particles forming the SLMN wordmark on the homepage](docs/screenshots/slmn.png)

<p align="center">
  <a href="docs/screenshots/projects.png"><img src="docs/screenshots/projects.png" width="49%" alt="Project gallery featuring MacBook Landing and Mobbin Remake"></a>
  <a href="docs/screenshots/music.png"><img src="docs/screenshots/music.png" width="49%" alt="Music section with a spinning record and links to my SoundCloud profiles"></a>
</p>

I built the site with Next.js, TypeScript and Tailwind CSS. The [opening animation](src/components/ui/signal-particle-field.tsx) draws the SLMN letters on a canvas and scatters them as you scroll.

## Run locally

Use Node.js 20.9 or later. For sign-in, add your Clerk development keys to `.env.local` as `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).
