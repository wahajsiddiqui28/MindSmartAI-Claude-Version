# SKILL.md — MindSmartAI Website
### Merged: Taste-Skill (High-Agency Frontend) + Site Architecture + Video Prompts

---

## ⚙️ CONTROL DIALS
*(Change these numbers before building any page)*

```
DESIGN_VARIANCE:   9   → Asymmetric layouts, overlapping elements, very modern
MOTION_INTENSITY:  9   → Magnetic buttons, spring physics, scroll-triggered 3D video
VISUAL_DENSITY:    4   → Spacious, premium, luxury feel — not overcrowded
```

---

## 📐 TASTE-SKILL RULES
*(Merged from Leonxlnx/taste-skill — AI must follow these at all times)*

### NEVER Do This (Hard Bans)
- ❌ Generic fonts: Arial, Roboto, Inter, system-ui
- ❌ Purple gradient on white background
- ❌ Three equal-width card columns as main layout
- ❌ Everything centered and symmetrical — break symmetry
- ❌ `height: 100vh` — use `min-height: 100dvh` (iOS Safari bug)
- ❌ Uniform border-radius on everything — vary it
- ❌ Placeholder comments like `// TODO`, `// rest of code`, `// implement here`
- ❌ Partial outputs — if asked for full file, deliver full file, no shortcuts
- ❌ Generic blue-on-white SaaS look
- ❌ Stock-photo placeholder boxes — use real CSS/SVG visuals

### ALWAYS Do This
- ✅ Choose ONE bold aesthetic direction and execute it with precision
- ✅ Pair a distinctive display font (Syne, Bebas, Clash Display) with refined body font (DM Sans, Instrument Sans)
- ✅ Use CSS variables for all colors, spacing, and radii
- ✅ Dominant accent color + 1 sharp contrast color — not 5 equal colors
- ✅ Break grid — offset elements, diagonal flows, overlapping cards
- ✅ Animations: staggered scroll reveals, magnetic cursor, parallax video layers
- ✅ `max-width: 1400px` container with `margin: auto` — never edge-to-edge on wide screens
- ✅ Vary border-radius: tight on inner chips, soft on cards, pill on buttons
- ✅ Pin CTA buttons to bottom of all cards for consistent baseline
- ✅ Add meta tags: title, description, og:image, social sharing
- ✅ Add skip-to-content link for accessibility
- ✅ Footer must have: Privacy Policy + Terms of Service links
- ✅ Every page needs back/home navigation

### Layout Principles
- Use CSS Grid for multi-column — not flexbox percentage math
- Zig-zag 2-column layout instead of 3-equal-cards
- Allow variable card heights — don't force equal heights
- Optical adjustments: icons/text in buttons may need 1-2px tweak
- `aspect-ratio` on media containers — never fixed height on dynamic content

### Motion Principles (MOTION_INTENSITY: 9)
- Page load: staggered reveals with `animation-delay` per element
- Scroll: IntersectionObserver + `translateY` + `opacity` reveal
- Hover: magnetic pull effect on all CTA buttons
- Video: autoplay, muted, loop, playsInline — always
- 3D: `perspective()` + `rotateX/Y` on hero elements tied to `mousemove`
- Spring physics: `cubic-bezier(0.34, 1.56, 0.64, 1)` for pop-in effects
- Cursor: custom dot + ring with lerp smoothing

---

## 🗂️ SITE PAGES — Complete Map

MindSmartAI website has **5 pages** total:

| # | Page | URL | Description |
|---|------|-----|-------------|
| 1 | **Home** | `/` | Main landing — hero, services overview, stats, CTA |
| 2 | **Services** | `/services` | All 6 services in detail with individual sections |
| 3 | **About** | `/about` | Team, mission, story, why us, metrics |
| 4 | **Portfolio / Case Studies** | `/portfolio` | Client results, before/after, project showcases |
| 5 | **Contact** | `/contact` | Contact form, booking, FAQ, map |

> **Note:** Navbar + Footer are shared components across all pages.
> Each page has its own hero video background.

---

## 🎬 VIDEO PROMPTS — Every Video on Every Page

> Use these prompts in: **Sora, Runway ML, Kling, Pika, Hailuo**
> Format: MP4, 1920×1080 or 1920×1080 portrait for mobile
> Duration: 10–15 seconds, loopable
> Style: Cinematic, futuristic, light tones, electric blue accents

---

### PAGE 1: HOME

---

#### 🎥 Video 1 — Hero Background (Full Screen)
**Placement:** Behind hero text, autoplay loop, muted
**Prompt:**
```
Cinematic wide shot of a glowing neural network floating in soft light gray space.
Electric blue data streams flow like rivers between connected nodes.
The camera slowly pulls back revealing the network is shaped like a human brain.
Soft volumetric light rays. Clean white and light gray tones.
Futuristic but elegant. No text. No people. Abstract technology.
Ultra HD, 4K, smooth 12-second loop, gentle parallax depth.
```

---

#### 🎥 Video 2 — Services Section Ambient
**Placement:** Background of services section, low opacity (15–20%)
**Prompt:**
```
Abstract top-down view of geometric light grids shifting and morphing.
Electric blue lines pulse across a clean white surface.
Soft glow, no harsh contrasts. Camera moves very slowly to the right.
Feels like a digital blueprint coming alive. No text, no people.
Clean, minimal, modern. 10-second smooth loop.
```

---

#### 🎥 Video 3 — Stats / Why Us Section
**Placement:** Split screen right side, plays next to metrics
**Prompt:**
```
Close-up of a holographic dashboard floating in mid-air.
Charts and graphs rise smoothly with electric blue glow.
Numbers counting upward. Light gray background.
Bokeh depth of field. No hands, no people. Clean tech aesthetic.
Smooth camera drift upward. 12-second loop.
```

---

#### 🎥 Video 4 — CTA Section Background
**Placement:** Full-width banner behind CTA text
**Prompt:**
```
Aerial view of glowing city lights at dusk transforming into a neural network map.
City streets become data pathways. Electric blue pulses travel the connections.
Camera slowly zooms out. Cinematic color grade: blue and white tones.
Feels like global digital intelligence. 15-second smooth loop.
```

---

### PAGE 2: SERVICES

---

#### 🎥 Video 5 — Services Hero Background
**Placement:** Full screen hero section
**Prompt:**
```
Wide shot of a sleek glass surface reflecting soft electric blue light patterns.
Abstract geometric shapes slowly rotate in the background.
Light gray and white palette with blue accent glows.
Feels like a modern tech workspace or server room, but abstract.
No people, no text. 12-second loop.
```

---

#### 🎥 Video 6 — AI Agency Service Card
**Placement:** Inside service card / icon area, plays on hover or always-on loop
**Prompt:**
```
Close-up of a glowing AI brain made of interconnected blue light nodes.
Pulses of data flow through synaptic connections.
Background: clean white with soft gray depth.
Camera gently rotates around the brain shape.
Feels alive and intelligent. 8-second seamless loop.
```

---

#### 🎥 Video 7 — Web Development Service Card
**Placement:** Inside service card, always-on loop
**Prompt:**
```
Macro shot of clean code lines appearing on a glass screen.
Electric blue syntax highlighting on white/light gray background.
Lines of HTML and CSS write themselves smoothly.
Bokeh background. Camera pulls back slowly.
Modern, clean, premium. 8-second loop.
```

---

#### 🎥 Video 8 — Digital Marketing Service Card
**Placement:** Inside service card, always-on loop
**Prompt:**
```
Abstract visualization of data flowing upward like streams of light.
Bar charts and trend lines rise dramatically.
Electric blue and white color palette.
Particles float upward like rising metrics.
Clean, data-driven, energetic. 8-second loop.
```

---

#### 🎥 Video 9 — Social Media Service Card
**Placement:** Inside service card, always-on loop
**Prompt:**
```
Abstract globe with glowing connection lines linking points across continents.
Electric blue network connections pulse with activity.
White and light gray background. Camera slowly orbits the globe.
Feels like global reach and connectivity.
No people, no logos. 8-second loop.
```

---

#### 🎥 Video 10 — SEO Service Card
**Placement:** Inside service card, always-on loop
**Prompt:**
```
Abstract visualization of a search algorithm.
Glowing blue magnifying glass scanning a grid of white tiles.
Tiles light up one by one as they get "found."
Clean minimal aesthetic. Soft light rays.
Camera zooms in slowly. 8-second loop.
```

---

#### 🎥 Video 11 — Branding & Design Service Card
**Placement:** Inside service card, always-on loop
**Prompt:**
```
Abstract shapes morphing into a perfect geometric logo form.
Color palette swatches dissolve in and out smoothly.
Electric blue, white, and light gray tones.
Camera slowly pans across the transformation.
Feels creative and precise. 8-second loop.
```

---

### PAGE 3: ABOUT

---

#### 🎥 Video 12 — About Hero Background
**Placement:** Full screen hero
**Prompt:**
```
Slow cinematic push-in through a bright, airy modern office space.
Floor-to-ceiling windows, soft natural light, minimal furniture.
Blue accent lighting on walls. No people.
Feels premium, focused, and intelligent.
Camera drifts forward gently. 15-second loop.
```

---

#### 🎥 Video 13 — Mission / Story Section
**Placement:** Right side of 2-column layout
**Prompt:**
```
Time-lapse of a seedling growing into a glowing tree made of light networks.
Electric blue data flows through the branches like nutrients.
White background with soft ambient light.
Metaphor for growth and intelligence.
Vertical format (9:16). 12-second loop.
```

---

### PAGE 4: PORTFOLIO

---

#### 🎥 Video 14 — Portfolio Hero Background
**Placement:** Full screen hero
**Prompt:**
```
Birds-eye view of glowing project cards and screens floating in a white void.
Each card shows abstract UI wireframes with blue highlights.
Cards slowly rotate and rearrange themselves.
Soft shadows. Clean and premium.
Camera drifts overhead. 15-second loop.
```

---

#### 🎥 Video 15 — Case Study Result Reveal
**Placement:** Inside each case study card, plays on hover
**Prompt:**
```
Screen recording style: a blank analytics dashboard suddenly fills with rising charts.
Numbers count up rapidly. Blue bar graphs rise to full height.
Clean white UI, electric blue data.
Feels like a real business result appearing in real time.
8-second loop.
```

---

### PAGE 5: CONTACT

---

#### 🎥 Video 16 — Contact Hero Background
**Placement:** Full screen hero behind contact form
**Prompt:**
```
Abstract visualization of a message transforming into light particles.
Particles travel through a glowing network and arrive at a destination node.
Electric blue on white/light gray background.
Feels like instant connection and communication.
Gentle, calm, welcoming energy. 12-second loop.
```

---

## 🧩 SHARED COMPONENT VIDEOS

---

#### 🎥 Video 17 — Page Loader / Intro Splash
**Placement:** Plays for 2–3 seconds on first page load
**Prompt:**
```
The MindSmartAI logo forms from scattered light particles.
Particles gather from all corners of the screen into the shape of a brain icon.
Electric blue particles on white background.
Ends with the full logo crisp and glowing.
3-second sequence, no loop.
```

---

#### 🎥 Video 18 — Testimonials Section Background
**Placement:** Behind testimonials, very low opacity (10%)
**Prompt:**
```
Soft abstract ripples on a white surface, like water but made of light.
Electric blue ripples emanate from multiple points slowly.
Very calm, gentle movement. Feels trustworthy and human.
10-second seamless loop.
```

---

## 🎨 DESIGN SYSTEM

### Colors
```css
--bg:        #f0f2f7   /* Main background */
--bg2:       #e8ebf4   /* Alternate section background */
--surface:   #ffffff   /* Card/component background */
--blue:      #1a6cff   /* Primary accent */
--blue2:     #0049e6   /* Hover/darker accent */
--blue-lt:   #e6edff   /* Light blue tint for tags */
--text:      #0d1226   /* Primary text */
--muted:     #6b7899   /* Secondary text */
--border:    rgba(26,108,255,0.12)
--shadow:    0 4px 32px rgba(26,108,255,0.08)
--shadow-lg: 0 16px 64px rgba(26,108,255,0.14)
```

### Typography
```
Display / Headings : Syne (800 weight) — bold, modern, geometric
Body               : DM Sans (300, 400, 500) — clean, readable
Monospace / Labels : JetBrains Mono — technical, precise
```

### Spacing Scale
```
xs:  0.4rem
sm:  0.8rem
md:  1.5rem
lg:  2.5rem
xl:  4rem
2xl: 7rem
```

### Border Radius
```
pill:       50px   → buttons, tags
card:       16px   → cards, modals
inner:      8-10px → chips, badges
icon-wrap:  12-14px
hero-cta:   28px
```

---

## 📋 PAGE-BY-PAGE SECTION CHECKLIST

### Page 1: Home (/)
- [ ] Navbar (shared)
- [ ] Hero — Video 1 bg + headline + stats + 2 CTAs
- [ ] Marquee ticker — services list
- [ ] Services grid (6 cards, 2-col zig-zag) — Video 2 bg
- [ ] Process — 4 steps horizontal
- [ ] Why Us — Video 3 split screen + metrics + 4 reasons
- [ ] Tools grid (16 tools)
- [ ] Testimonials — Video 18 bg
- [ ] Pricing — 3 tiers
- [ ] CTA banner — Video 4 bg
- [ ] Footer (shared)

### Page 2: Services (/services)
- [ ] Navbar (shared)
- [ ] Hero — Video 5 bg + heading
- [ ] Service 1: AI Agency — Video 6 card
- [ ] Service 2: Web Dev — Video 7 card
- [ ] Service 3: Digital Marketing — Video 8 card
- [ ] Service 4: Social Media — Video 9 card
- [ ] Service 5: SEO — Video 10 card
- [ ] Service 6: Branding — Video 11 card
- [ ] Mini CTA
- [ ] Footer (shared)

### Page 3: About (/about)
- [ ] Navbar (shared)
- [ ] Hero — Video 12 bg + headline
- [ ] Mission / Story — Video 13 right side
- [ ] Team section — team cards
- [ ] Metrics / achievements
- [ ] Values section
- [ ] CTA
- [ ] Footer (shared)

### Page 4: Portfolio (/portfolio)
- [ ] Navbar (shared)
- [ ] Hero — Video 14 bg + heading
- [ ] Filter tabs (by service type)
- [ ] Case study cards — Video 15 on hover
- [ ] Featured project full-width
- [ ] Results stats bar
- [ ] CTA
- [ ] Footer (shared)

### Page 5: Contact (/contact)
- [ ] Navbar (shared)
- [ ] Hero — Video 16 bg + heading
- [ ] Contact form (name, email, service, message)
- [ ] Calendly / booking embed
- [ ] FAQ accordion
- [ ] Office info / social links
- [ ] Footer (shared)

---

## ⚡ VIDEO IMPLEMENTATION RULES

When adding videos to HTML/CSS:

```html
<!-- Always use this pattern -->
<video
  autoplay
  muted
  loop
  playsinline
  preload="metadata"
  class="bg-video"
>
  <source src="videos/hero-bg.mp4" type="video/mp4">
</video>
```

```css
/* Hero video wrapper */
.video-bg-wrap {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
}
.bg-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.55; /* Adjust per section: 0.15 for ambient, 0.55 for hero */
}
/* Always add overlay for text readability */
.video-overlay {
  position: absolute;
  inset: 0;
  background: rgba(240,242,247,0.45); /* Light overlay */
  z-index: 1;
}
.section-content {
  position: relative;
  z-index: 2; /* Content always above video */
}
```

### Video File Naming Convention
```
/videos/
  home-hero.mp4
  home-services-ambient.mp4
  home-stats.mp4
  home-cta.mp4
  services-hero.mp4
  service-ai.mp4
  service-web.mp4
  service-marketing.mp4
  service-social.mp4
  service-seo.mp4
  service-branding.mp4
  about-hero.mp4
  about-story.mp4
  portfolio-hero.mp4
  portfolio-result.mp4
  contact-hero.mp4
  loader-intro.mp4
  testimonials-ambient.mp4
```

---

## ✅ OUTPUT RULES (Anti-Lazy Coding)

*Merged from taste-skill output-skill*

- NEVER write `// rest of code` or `// implement here`
- NEVER write `// similar to above`
- NEVER say "for brevity" and skip code
- NEVER output skeleton when full implementation was asked
- NEVER leave `<video src="">` empty — always write the filename from naming convention above
- ALWAYS write complete CSS for every component — no missing styles
- ALWAYS write complete JS — no "you can add the animation here"
- ALWAYS deliver every section of every page when asked
- If a page has 10 sections, write all 10 — not 6 with "etc."

---

*SKILL.md — MindSmartAI · Created March 2025*
*Taste-Skill principles merged from: github.com/Leonxlnx/taste-skill*
