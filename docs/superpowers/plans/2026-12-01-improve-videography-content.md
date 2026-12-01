# Improve Videography Page Content Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve `/videography` for SEO and client clarity by lightly expanding the intro, adding short category descriptions, adding a factual "Selected Projects" highlight, and adding natural internal links plus an end-of-page CTA — without touching design, galleries, video IDs, or other pages.

**Architecture:** Single-file content change to `app/videography/page.tsx`. No new components, no changes to `lib/videos.ts`, no changes to shared layout/header/footer/structured-data. All new text is static JSX, matching existing Tailwind classes already used on this page and on `/photography` and `/packages`.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS (existing stack, no new dependencies).

**Spec:** This plan was agreed directly with the user in conversation (no separate spec file). Key decisions, as confirmed by the user:
- Selected Projects = Option 2: feature 2–3 commercial/hospitality titles (not the Short Films), with strictly factual, non-invented descriptions limited to what the existing title/category data supports.
- Short Films stay in their existing category only, not duplicated as "selected projects."
- CTA and link style must mirror the existing `/packages` end-of-page pattern (heading + one line + underlined link to `/#request-quote`).
- Work happens on branch `seo/improve-videography-content` (already created from `main`). No merge, no deploy.

## Global Constraints

- Do not modify video galleries, video IDs, or `lib/videos.ts` data.
- Do not modify global layout, navigation, footer, CSS design system, or shared components.
- Do not change canonical URLs, metadata, sitemap, robots, or structured data (`buildServicePageJsonLd` call stays as-is).
- No invented clients, locations, production details, awards, or results — Selected Projects copy must be traceable to existing titles/categories in `lib/videos.ts`.
- Category descriptions: ~40–70 words each.
- No new dependencies.
- Preserve mobile responsiveness — reuse existing responsive classes (`grid md:grid-cols-3`, etc.) rather than inventing new breakpoints.
- Only `app/videography/page.tsx` should change (plus this plan/doc files under `docs/superpowers/`).

## Review Focus

- A reviewer re-reading `lib/videos.ts` after the change should find every claim in the new "Selected Projects" copy already supported by an existing title — no new client names, locations, or outcomes.
- The Stock Footage paragraph already meets the 40–70 word target; it must be left untouched, not rewritten "for consistency."
- The new internal-links paragraph must not duplicate the existing `/insights/hotel-video-production-vietnam` link already in the intro.
- The new CTA must link to `/#request-quote` (the sitewide contact anchor used by `/packages` and the header), not a nonexistent `/contact` route.
- `next build` and `next lint` must both pass with no new errors/warnings after the edit (no unused imports, no JSX issues).

---

### Task 1: Update intro copy

**Files:**
- Modify: `app/videography/page.tsx` (intro `<p>` blocks, roughly lines 60–82)

**Interfaces:** None — static JSX text only.

- [ ] **Step 1: Edit paragraph 1** to add "music videos" to the service list. Replace:
  ```
  From corporate films and promotional video production to Instagram Reels, TikTok videos and short-form social media content, we turn ideas, places and experiences into engaging visual stories.
  ```
  with:
  ```
  From corporate films and promotional video production to Instagram Reels, TikTok videos, short-form social content and music videos, we turn ideas, places and experiences into engaging visual stories.
  ```

- [ ] **Step 2: Edit paragraph 3** to add "across Vietnam" location coverage. Replace:
  ```
  Based in Hoi An and Da Nang, Central Vietnam, we work as a hotel videographer for local and international clients, producing corporate films, promotional videos and event coverage that capture attention, communicate your identity and help your business connect with its audience.
  ```
  with:
  ```
  Based in Hoi An and Da Nang, Central Vietnam, we work as a hotel videographer for local and international clients across Vietnam, producing corporate films, promotional videos and event coverage that capture attention, communicate your identity and help your business connect with its audience.
  ```

- [ ] **Step 3: Visual check** — read the rendered intro in context; confirm it still reads naturally as 4 short paragraphs, no duplicated ideas.

- [ ] **Step 4: Commit**
  ```bash
  git add app/videography/page.tsx
  git commit -m "content: add music videos and Vietnam-wide coverage to videography intro"
  ```

---

### Task 2: Add category introductory descriptions

**Files:**
- Modify: `app/videography/page.tsx` (category section headers for Showreels, Advertising & Promotional, Events, Short Films, Music Videos — Stock Footage is already covered and stays unchanged)

**Interfaces:** None — static JSX text only, inserted the same way the existing Stock Footage description is inserted (a centered `<p>` in a `text-center mb-8 md:mb-12` wrapper, directly under each `<h2>`).

- [ ] **Step 1: Showreels** — insert below the `SHOWREELS` `<h2>`, before the video grid:
  ```
  Our showreels bring together highlights from recent commercial projects, giving you a quick overview of our style, pacing and production quality across different industries. They are a good starting point if you want to see the range of work we produce before looking at a specific category, from hospitality and advertising to events and short-form content.
  ```

- [ ] **Step 2: Advertising & Promotional** — insert below the `ADVERTISING & PROMOTIONAL` `<h2>`, before the video grid:
  ```
  This selection features promotional and advertising videos produced for restaurants, bars, products and local businesses. Each project is built around a clear message and a defined audience, using concise storytelling and dynamic visuals to generate attention on social media, websites and advertising campaigns across different platforms and formats.
  ```

- [ ] **Step 3: Events** — insert below the `EVENTS` `<h2>`, before the video grid:
  ```
  From national day celebrations to brand launches and private parties, this category covers our event videography work in Vietnam and beyond. We focus on capturing genuine moments, atmosphere and key highlights as they happen, delivering coverage that works both as a standalone recap and as content for future marketing.
  ```

- [ ] **Step 4: Short Films** — insert below the `SHORT FILMS` `<h2>`, before the video grid:
  ```
  Alongside commercial work, we also produce short narrative films, created independently or for festivals and competitions. These projects let us explore storytelling, character and pacing in more depth, and the same approach to visual language and editing carries over into the commercial videos we produce for hotels, brands and businesses.
  ```

- [ ] **Step 5: Music Videos** — insert below the `MUSIC VIDEOS` `<h2>`, before the video grid:
  ```
  This category includes music videos produced for artists and bands in Vietnam and Italy, spanning different genres from pop and rock to classical performance. Each video is built around the song itself, using location, lighting and movement to match its mood and support the artist's visual identity.
  ```

- [ ] **Step 6: Confirm Stock Footage paragraph is untouched** (already ~42 words, already meets the target).

- [ ] **Step 7: Word-count check** — confirm each new paragraph from Steps 1–5 is within ~40–70 words.

- [ ] **Step 8: Commit**
  ```bash
  git add app/videography/page.tsx
  git commit -m "content: add short intro descriptions to videography portfolio categories"
  ```

---

### Task 3: Add "Selected Projects" section

**Files:**
- Modify: `app/videography/page.tsx` (insert a new section between the Advertising & Promotional block and the Events block)

**Interfaces:**
- Produces: a local `const selectedProjects` array (title + description strings only, not exported, not added to `lib/videos.ts`) consumed only within this page.

- [ ] **Step 1: Add local data** near the top of the component (or just above the `return`), strictly grounded in existing `lib/videos.ts` titles (Chops appears across `Capichi & Chops Advertising`, `Chops Burger`, and `Chops event Hanoi`; `Em's Bakery` and `Syse Restaurant` each appear once, in Advertising):
  ```ts
  const selectedProjects = [
    {
      title: "Chops",
      description:
        "We've worked with Chops across several projects, including the Capichi & Chops and Chops Burger advertising videos and event coverage filmed in Hanoi — an example of the ongoing relationships we build over multiple productions.",
    },
    {
      title: "Em's Bakery",
      description:
        "A promotional video produced for Em's Bakery, part of our advertising and promotional work for food and hospitality brands.",
    },
    {
      title: "Syse Restaurant",
      description:
        "A promotional video produced for Syse Restaurant, part of our advertising and promotional work for restaurants and food businesses.",
    },
  ]
  ```

- [ ] **Step 2: Add the section JSX** directly after the closing `</div>` of the Advertising & Promotional block and before the Events block comment:
  ```tsx
  {/* Selected Projects */}
  <div className="mb-12 md:mb-20">
    <h2 className="font-heading text-xl sm:text-2xl font-medium tracking-wide text-textPrimary mb-8 md:mb-12 text-center">
      SELECTED PROJECTS
    </h2>
    <div className="text-center mb-8 md:mb-12">
      <p className="text-textMuted font-light text-lg max-w-4xl mx-auto leading-relaxed">
        A closer look at a few projects from our advertising and promotional work.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-4 md:gap-8">
      {selectedProjects.map((project) => (
        <Card key={project.title} className="border-0 shadow-lg h-full">
          <CardContent className="p-6">
            <h3 className="text-xl font-light text-textPrimary mb-2">{project.title}</h3>
            <p className="text-textMuted font-light">{project.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
  ```

- [ ] **Step 3: Verify factual grounding** — re-open `lib/videos.ts` and confirm each of the three titles used (Chops/Capichi & Chops/Chops Burger/Chops event Hanoi, Em's Bakery, Syse Restaurant) exists verbatim, and that no claim in the descriptions goes beyond category + title.

- [ ] **Step 4: Commit**
  ```bash
  git add app/videography/page.tsx
  git commit -m "content: add factual Selected Projects section to videography page"
  ```

---

### Task 4: Add internal links paragraph and end-of-page CTA

**Files:**
- Modify: `app/videography/page.tsx` (append after the existing "Explore the Portfolio" / "View Short-Form Content" links block, before the closing `</MarketingPageLayout>`)

**Interfaces:**
- Consumes: `ArrowRight` icon and `Link` from `next/link`, already imported in this file.

- [ ] **Step 1: Add related-services paragraph**, placed after the existing external YouTube links block:
  ```tsx
  <div className="mt-16 md:mt-20 max-w-2xl mx-auto text-center">
    <p className="text-textMuted font-light text-lg leading-relaxed">
      Video often works best alongside other content. If you're also looking for photography, virtual tours or a
      new website, take a look at our{" "}
      <Link href="/photography" className="underline hover:text-primary transition-colors">
        photography
      </Link>
      ,{" "}
      <Link href="/google-maps-tours" className="underline hover:text-primary transition-colors">
        Google Maps virtual tours
      </Link>{" "}
      and{" "}
      <Link href="/websites" className="underline hover:text-primary transition-colors">
        website design
      </Link>{" "}
      services, or explore our{" "}
      <Link href="/packages" className="underline hover:text-primary transition-colors">
        content packages
      </Link>{" "}
      for a combined solution.
    </p>
  </div>
  ```

- [ ] **Step 2: Add CTA block**, directly below the paragraph from Step 1, mirroring the exact pattern used at the end of `app/packages/page.tsx`:
  ```tsx
  <div className="text-center mt-12 md:mt-16 max-w-2xl mx-auto">
    <h2 className="font-heading text-2xl md:text-3xl font-light text-textPrimary mb-4">
      Ready to create video content for your business?
    </h2>
    <p className="text-textMuted font-light text-lg leading-relaxed mb-8">
      Tell us about your project, and we'll prepare a proposal tailored to your goals.
    </p>
    <Link
      href="/#request-quote"
      className="group inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase font-medium text-textPrimary border-b border-textPrimary/30 hover:border-textPrimary pb-1 transition-colors"
    >
      Request a Quote
      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  </div>
  ```

- [ ] **Step 3: Confirm no duplicate link** — the `/insights/hotel-video-production-vietnam` link stays only in the intro; this new paragraph does not repeat it.

- [ ] **Step 4: Commit**
  ```bash
  git add app/videography/page.tsx
  git commit -m "content: add related-services links and closing CTA to videography page"
  ```

---

### Task 5: Verification

**Files:** None (verification only).

- [ ] **Step 1: Run lint**
  Run: `npm run lint`
  Expected: no new errors/warnings introduced by `app/videography/page.tsx`.

- [ ] **Step 2: Run build**
  Run: `npm run build`
  Expected: build succeeds, `/videography` compiles with no type or JSX errors.

- [ ] **Step 3: Diff scope check**
  Run: `git diff main --stat`
  Expected: only `app/videography/page.tsx` (plus this plan file under `docs/superpowers/`) are changed — no other page, component, or data file touched.

- [ ] **Step 4: Manual visual/responsive check**
  Run the dev server (`npm run dev`) and view `/videography` at mobile and desktop widths; confirm new sections match existing spacing/typography and nothing overflows on small screens.

- [ ] **Step 5: Final commit (if Step 4 requires fixes)**
  ```bash
  git add app/videography/page.tsx
  git commit -m "fix: address visual/lint issues found in verification"
  ```
