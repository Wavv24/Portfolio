# Ronan Antoque portfolio

Next.js App Router, TypeScript, editable React components, and plain CSS. Requires Node.js 20.9+.

Live portfolio: [ronan-antoque-portfolio.vercel.app](https://ronan-antoque-portfolio.vercel.app).

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Production: `npm run build` then `npm start`. Edit sections in `components/Portfolio.tsx`, the interactive toolkit and its tool descriptions in `components/Toolkit.tsx`, projects in `lib/projects.ts`, and styles in `app/globals.css`. Original images, fonts, and résumé are in `public/`; no Framer runtime is required.

Share the NeuroCube project at [/#neurocube](https://ronan-antoque-portfolio.vercel.app/#neurocube). The artwork is in `public/images/neurocube.png`. Its `story` in `lib/projects.ts` contains the team credits, features and lessons. Add a demo or source URL to the project's `links` array when one is available.

## Ask Wavv

Select **Ask Wavv** at the bottom right of any section to meet Wavv. Use the down arrow, Escape or a click outside the chat to minimize it. Reopening restores the conversation and any unsent draft. Try “Show me his Oracle badge” followed by “What did he learn?” or “Compare SecureVault and CampusMart”. Edit the intro, education and Oracle credential in `lib/profile.ts`, project information in `lib/projects.ts`, and written answers, examples and suggestions in `lib/chat-answers.ts`.

Opening the chat starts `public/chat/worker.mjs`, which runs `public/chat/wavv.py` with MicroPython compiled to WebAssembly. The `predev` and `prebuild` scripts copy the pinned runtime into `public/chat/runtime/`. No separate Python installation or API key is needed.

Python uses a local 1.56 MB copy of [MinishLab’s Potion Base 2M](https://huggingface.co/minishlab/potion-base-2M) to match English questions to portfolio answers by meaning and word overlap. It tracks follow-ups, assembles comparisons and redirects uncertain matches. Unusual phrasing can still give a wrong match. If the model is unavailable, Python uses word matching. If the browser blocks the worker or WebAssembly, the starter questions still work.

Questions stay in memory in the current tab, with a limit of 20 exchanges. Clear chat or reload to remove them. Only the separate contact form sends messages to Ronan.

The model and MicroPython licenses are in `public/chat/`. The quantized English word vectors are checked in. To reproduce them from the pinned upstream files, run `node scripts/prepare-chat-model.mjs`. Normal builds require no model download.

## Formspree → Gmail → Vercel

Production uses the [Ronan portfolio form](https://formspree.io/forms/xyejyyrr/workflow), ID `xyejyyrr`, with verified notification recipient `ronanantoque0@gmail.com`. The ID is configured in Vercel Production and the ignored local `.env.local` file.

1. Sign in at [Formspree](https://formspree.io/). Under **Account → Linked Emails**, add `ronanantoque0@gmail.com`. Open its verification email in Gmail and finish verification.
2. Create a “Ronan portfolio” form. In **Workflow**, add/edit the **Email** action, select the verified `ronanantoque0@gmail.com` as recipient, and save. Older dashboards use **Settings → Target Email**. [Recipient setup guide](https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address).
3. Copy the endpoint from **Integration**, e.g. `https://formspree.io/f/abcdwxyz`. Set only the ID in `.env.local`: `NEXT_PUBLIC_FORMSPREE_FORM_ID=abcdwxyz`.
4. In **Vercel → Project → Settings → Environment Variables**, add `NEXT_PUBLIC_FORMSPREE_FORM_ID`, select **Production**, and redeploy. Public environment values are embedded at build time. This is a public form ID, not an API key.
5. If Formspree restricts domains, allow your deployed domain. Leave interactive reCAPTCHA off unless you add its challenge integration.

The field named `email` supplies Formspree’s [Reply-To address](https://help.formspree.io/articles/building-your-form/email-reply-to-address), so Gmail Reply targets the visitor. The recipient must be configured in Formspree; the ID alone does not set it.

The form stays on this page, validates required fields, prevents duplicate sends, and announces progress and results. While Formspree processes a submission, a paper plane flies over the waves. Wavv catches the envelope and the form clears only after acceptance. Missing configuration, rejection, timeouts, and network errors preserve fields and show the direct Gmail link. Edit the mascot in `components/Wavv.tsx` and the send animation in `components/ContactForm.module.css`.

## Mascot and sound

The home link pairs Ronan’s name with the animated Wavv in `components/Wavv.tsx`. The tab uses a simplified version of the same face in `app/icon.svg`.

Short effects are on by default. A visitor’s first interaction with a link, Wavv, a tool, a track or the send button starts Web Audio. Loading, scrolling and typing stay silent. The header speaker toggles the effects and saves the choice in local storage when available. Spotify has its own Play button.

Edit the original synthesized notes in `lib/sound-effects.ts` and the controls in `components/SoundEffects.tsx`. The form plays a second cue only after Formspree accepts a message.

Click or tap the water, or focus it and press Enter or Space, to hear a short wave. The wash uses filtered noise generated in the browser. The speaker setting mutes it. Reduced motion disables the ripple. `components/WaveTouch.tsx` handles the interaction.

## GitHub contributions

The calendar below Selected Work links to [@NnaroTaruo](https://github.com/NnaroTaruo). `components/GitHubActivity.tsx` reads the public GitHub calendar on the server. Next.js revalidates it on demand after one hour. It needs no access token. If GitHub is unavailable or the markup changes, the site labels and dates the saved calendar in `lib/github-snapshot.json`. The snapshot contains only the first date, daily counts and GitHub’s intensity levels. The parser lives in `lib/github-calendar.ts`.

The curve plots weekly totals. Hover or tap a square for a daily count, swipe horizontally on smaller screens, or use the arrow keys within the calendar. Home and End jump to the first and last dates.

## Portfolio tech stack

Edit the six tracks in `components/PortfolioStack.tsx`. The Toolkit and Wavv both link to `#tech-stack`. Native disclosures keep the tool names visible and let visitors open explanations without JavaScript. The cassette and meters in `components/PortfolioStack.module.css` respect reduced motion. Each track plays its own short note when selected with effects enabled.

## Deploy and test

Import this repository/folder into Vercel, select **Next.js**, set the Production variable above, and deploy using defaults. Or use a signed-in CLI: `npx vercel --prod`.

Against `npm start` with a configured form ID, run `npm run test:browser -- --configured`. Tests use installed Chrome/Edge/Brave, or `BROWSER_PATH`. For simulated pending/success/error checks on a separate server:

```sh
npm run test:browser -- --url http://localhost:3101 --configured
```

All regular test-suite Formspree requests are intercepted; no email is sent. On December 5, 2026, a separate authorized live test submitted exactly one **[TEST] Portfolio contact form** message from the deployed page. Formspree accepted it with HTTP 200 and `ok: true`; the page showed success, cleared its fields, and stayed on the portfolio. The local receipt is `.qa/formspree-live-test.json`. Confirm receipt in `ronanantoque0@gmail.com` (including Spam) and verify Gmail Reply addresses the visitor. Provider acceptance alone does not prove delivery.

## Preserved assets and interactions

Assets, links, garden geometry, and chicken canvas paths come from the owner’s [Framer portfolio](https://ronanantoque.framer.website/), inspected on desktop/mobile December 5, 2026. No original visual asset is missing. On December 7, the owner requested a shorter hero introduction, a mobile developer role for GarantiyAid, removal of Dragon Grove, and additional motion.

The sun and moon switch beside the sound control changes the entire site. Dark mode is the default. The browser saves the choice as `ronan:theme` when storage is available. Edit palettes in `app/theme.css`, shoreline art in `components/Island.tsx` and `app/island.css`, and the surfer in `components/surf-drawing.ts`. Both modes support reduced motion.

Four independently paced waves frame the shoreline, About section and footer. The vinyl, floating notes and bars follow a reggae-inspired rhythm. These are decorative animations and do not measure Spotify audio. The player loads only after a visitor presses Play.

The 2.6-second opening in `components/Opening.tsx` and `app/opening.css` introduces Ronan and Wavv as the portfolio renders underneath. Skip intro, Escape, Tab or scrolling dismisses it. Direct section links, reduced motion and browsers without scripting bypass it.

The About artwork in `components/AboutRecord.tsx` and `app/about.css` pairs a spinning record with an illustrated Cebu sleeve. The original education details and Oracle verification link follow the wave divider. Motion stops outside the viewport and honors reduced motion.

In “My kit. Still growing.” the eight tool logos ride surfboards above the tool picker. The buttons stay still for easy selection by keyboard, mouse or touch. Choosing one updates the cream card, description and relevant link. Screen readers announce the updated card. All eight tools and five learning topics remain available with reduced motion.

The UC and CCTC seals share `components/SchoolLogo3D.tsx` and `components/school-logo-scene.ts`. Drag either seal or use the arrow keys to turn it. Double-click or press Home to reset. The original school images, including `public/images/cctc.jpg`, stay visible until 3D rendering is ready or if WebGL is unavailable.

The portfolio uses Next.js App Router, React, TypeScript, plain CSS, MicroPython and WebAssembly (Wavv), Three.js/WebGL (garden and school emblems), Canvas 2D (surfing chicken), Formspree (contact), Spotify embed (music), and Vercel (hosting). Playwright checks responsive layouts, chat follow-ups and fallback behavior, keyboard interactions, motion preferences, links, and intercepted contact form states.

The garden supports drag, arrow keys, and Home to reset. Reduced motion stops automatic illustration motion. “Counterfeit Love” by Rebelution uses Spotify’s official player, loaded after **Play**; no audio file is copied or hosted. Playback depends on Spotify availability. Closing the panel removes the player. Font licenses are in `public/fonts/licenses/`.
