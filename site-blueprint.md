# ShishuOne Foundation School — Website Rebuild Blueprint

> **Sources analyzed:** [pdf_text.txt](file:///c:/Users/Akul/Documents/shishuone-rebuild/pdf_text.txt), [backup_structure.txt](file:///c:/Users/Akul/Documents/shishuone-rebuild/backup_structure.txt), and [image_inventory.txt](file:///c:/Users/Akul/Documents/shishuone-rebuild/image_inventory.txt) only (per instructions, no raw HTML/PDF/image binaries were opened during blueprint generation).

---

## 1. Existing Backup Structure & Navigation Audit

From [backup_structure.txt](file:///c:/Users/Akul/Documents/shishuone-rebuild/backup_structure.txt) (180 parsed HTML files from the archived WordPress site):

### Current Top Navigation Menu (Observed Across Pages)
1. **Logo / Home** (`index.html`)
2. **About ShishuOne** (`about-shishuone/index.html`)
3. **Why ShishuOne?** (`why-shishuone/index.html`)
4. **Our Programs** (`programs/index.html`)
   - *Legacy sub-links found on Home / Programs:* Infant Section (6–12 mths), Toddler (12–24 mths), PreNursery Initial (2–2.5 yrs), Pre Nursery (2.5–3.5 yrs), Nursery & Kindergarten (3.5–5.5 yrs), Full Daycare (6 mths–5.5 yrs), After School (5.5–12 yrs), Mind Spark Curriculum, International Letterland Literacy Program, Parent Partnership, Perceptual Motor Program (PMP).
5. **Contact Us** (`contact-us/index.html`)
6. **Blog** (`blog/index.html` — parenting articles, school-choosing guides, e-screen guidelines, activities)
7. **Gallery** (`gallery-grid/index.html` — "Activity Galore": Christmas Party, Grand Parents Day, Daddy Day In Class, Literacy Week)
8. **Privacy Policy** (`privacy-policy/index.html` / `index.html@p=9374.html`)

### Secondary / Campaign Pages Found in Backup
- **Beat The Tab** (`beat-the-tab/index.html`) & **Take the Pledge** (`take-the-pledge/index.html`) — linked from the Home page CTA (`No Phone, No Tab, No Laptop` / no e-screen time campaign).
- **Toddler Food Fest Gurgaon** (`services/toddler/index.html`) — archived seasonal event page.

### Recommended Navigation Updates for Rebuild
- **Rebrand identity:** Update site title/branding from `ShishuOne` / `ShishuOne Preschool` to **`ShishuOne Foundation School`** (serving Ages **1–8 Years**, Playgroup to Foundation Year 2, with Daycare & Evening Enrichment).
- **Recommended Top Menu:**
  - `Home` (`index.html`)
  - `About ShishuOne` (`about-shishuone.html`)
  - `Why ShishuOne?` (`why-shishuone.html`)
  - `Our Programs` (`programs.html`)
  - `Beat The Tab` (`beat-the-tab.html`) — directly bridges the legacy campaign with the new brochure's **"NO SCREEN CAMPUS"** promise
  - `Gallery` (`gallery.html`)
  - `Blog` (`blog.html`)
  - `Contact Us` (`contact.html` — plus primary header CTA: *Admissions Open / Enquire Now*)
- **Footer Cleanup:** Move **Privacy Policy** out of the main header navbar and into the **Site Footer** alongside quick navigation links, address, phone/WhatsApp (`9999676960`), and email (`preetivaishnavi@gmail.com`). Exclude legacy WordPress clutter (`wp-login`, `wp-json`, redundant `?p=` duplicates, date/tag archive duplicates).

---

## 2. Conditional Legal Pages Check

| Legal Document | Found in `backup_structure.txt`? | Source Reference | Blueprint Decision |
| :--- | :--- | :--- | :--- |
| **Privacy Policy** | **YES** | `shishuone.com/privacy-policy/index.html` & `index.html@p=9374.html`; linked in nav across all pages | **INCLUDE.** Preserve the existing Privacy Policy page (`privacy-policy.html`) with its existing headings (*How We Collect and Use Your Personal Information*, *Cookies*, *How We Disclose Personal Information*, *User Generated Content*, *Third Party Websites and Links*, *Security and Retention of Your Information*, *Your Rights and Choices*, *Complaints*, *International Users*, *Contact*) and place its link in the **Footer** (note: verify/remove the leftover `shopify.com/legal/cookies` template link during build if not applicable). |
| **Terms & Conditions** | **NO** | Checked all 180 parsed HTML files, titles, headings, and links — zero matches | **SKIP COMPLETELY.** Do not generate a placeholder Terms & Conditions page or add a broken footer link. |

---

## 3. Master Content Mapping (`pdf_text.txt` → Backup Navigation)

Every section from the 8-page brochure ([pdf_text.txt](file:///c:/Users/Akul/Documents/shishuone-rebuild/pdf_text.txt)) is mapped below into the existing site navigation structure.

### Page 1: Home (`index.html`)
*Replaces/upgrades existing sections: Welcome to ShishuOne, Our Offerings, Our Main Values, ShishuOne Programs, Key Activities, Photogallery.*

| Target Section on `Home` | Source (`pdf_text.txt` & `backup_structure.txt`) | Content to Include |
| :--- | :--- | :--- |
| **1. Hero Banner** *(replaces "Welcome to ShishuOne")* | PDF Page 1 + Page 8 | Headline: **"We Know the First 8 Years Better Than Most."** Subhead: *"Nearly a decade of experience. Thousands of little lives shaped. The strongest start for a lifetime of success."* Tagline: *"Because children don't get a second chance at their first 8 years."* Trust badges: **1000+ Families**, **9 Years of Early Education & Care**, **No Screen Campus**. Primary CTA: **Admissions Open: Playgroup to Foundation Year 2** (links to `contact.html` / `programs.html`). |
| **2. Our Story & Evolution Snapshot** *(paired with "More about us")* | PDF Page 2 + Backup `About ShishuOne` | Condensed intro explaining the 9-year journey since **2017** serving 1000+ families and evolving into **ShishuOne Foundation School** to build strong foundations in **Communication, Confidence, and Academics**, with a founder spotlight on **Preeti Vaishnavi** (15+ years experience, parenting coach, 2 lac+ social media followers) linking to `about-shishuone.html`. |
| **3. Why the First 8 Years Matter** *(upgrades "Our Main Values / Philosophy & Mission")* | PDF Page 3 | **90% of brain development happens by age 8** — *"The First 8 Years Shape the Next 80 Years."* Philosophy strip: **Play with purpose • Explore with curiosity • Learn with joy • Grow with values.** Overview of the 8 core pillars (Confidence, Character, Communication, Love of Learning, Emotional Strength, Social Skills, Creativity, Focus & Thinking) linking to `why-shishuone.html`. |
| **4. Our Offerings & Why Families Choose Us** *(replaces "Our Offerings — Why Kids & Their Parents Choose Us")* | PDF Page 4, 5, 7 + Backup `index.html` CTAs | Highlight cards for the **Foundation Model** (Confidence, Communication, Academics), **NCF 2022 / NEP 2020** alignment (compatible with CBSE, ICSE, IB), **Mind Spark Curriculum**, **Letterland (UK)**, **Parent Partnership**, and **No Screen Campus** (linking to `beat-the-tab.html` and `why-shishuone.html`). |
| **5. ShishuOne Programs Overview** *(replaces old "Choose Your Age Group" grid)* | PDF Page 7 | 7-stage progression cards (**Ages 1–8 Years**): `01 Playgroup (1–2 yrs)`, `02 Pre-Nursery (2–3 yrs)`, `03 Nursery (3–4 yrs)`, `04 KG 1 (4–5 yrs)`, `05 KG 2 (5–6 yrs)`, `06 Foundation Year 1 (6–7 yrs)`, `07 Foundation Year 2 (7–8 yrs)`, plus Child Care & Services strip (9:00 AM – 7:30 PM Extended Child Care, Fresh Meals, CCTV, After School, Evening Classes) linking to `programs.html`. *(Note: PDF repeats the Stage 03 description verbatim on Stage 04 — differentiate KG 1 copy slightly during build).* |
| **6. Signature Experiences & Key Activities** *(replaces "Key Activities — Skills That Children Will Learn")* | PDF Page 6 | 4 Signature Program highlights: **Shloksphere**, **Letterland (UK)**, **Animal Yoga**, and **Life Skills** (Serving Food, Gardening, Folding, Cleaning, Problem Solving). |
| **7. Photogallery Preview** *(existing "Kids at Work and Play")* | Backup `index.html` + `facebook-photos` | Visual showcase strip of classroom/outdoor learning activities linking to `gallery.html`. |
| **8. Admissions & Campus Promise CTA** | PDF Page 8 | *"Every child who enters ShishuOne Foundation School will be: Seen. Heard. Encouraged. Supported, loved, celebrated and taken care of."* + Call/WhatsApp `9999676960`, Address (`F Block, Sec 57, Near Hong Kong Bazaar, Gurugram`), QR callout (*"Scan to know how your child will spend the day at ShishuOne"*). |

---

### Page 2: About ShishuOne (`about-shishuone.html`)
*Upgrades existing `about-shishuone/index.html`.*

| Target Section | Source | Content to Include |
| :--- | :--- | :--- |
| **1. Our Story & Evolution** | PDF Page 2 + Backup `About ShishuOne` | From **2017** to **ShishuOne Foundation School**: 9 years of trust, 1000+ families shaped, and the insight that *"children need more than preschool. They need a strong foundation"* in **Communication, Confidence, and Academics**. |
| **2. Meet Our Founder & Leadership** | PDF Page 2 + Backup `About ShishuOne` | **Preeti Vaishnavi — Founder & Director**: 15+ years in Early Childhood Education, parenting coach, preschool leader, and parenting influencer with **2 lac+ social media followers**. Vision: *"Make parenting easier and give every child the strongest possible foundation for life."* Retain existing consultation/social links (`@parentingdiarieswithpreeti`, `linktr.ee/pdwp`). |
| **3. Our Mission & Vision** | Backup `About ShishuOne` + PDF Page 8 | Retain existing **Our Mission** & **Our Vision** headings, enriched with the PDF Page 8 **School Promise** (*Seen. Heard. Encouraged. Supported, loved, celebrated and taken care of*), Parent Partnership (coffee meetups, weekend Parent-Child sessions, counseling), and Campus Safety (CCTV Security Cameras, RFID Door Access). |

---

### Page 3: Why ShishuOne? (`why-shishuone.html`)
*Upgrades existing `why-shishuone/index.html` (`Child Safety`, `Parent Partnership`, `Warm and loving Environment`, `Infrastructure`, `Curriculum`).*

| Target Section | Source | Content to Include |
| :--- | :--- | :--- |
| **1. Why Parents Choose ShishuOne Foundation School** | PDF Page 4 + Backup `Why Shishuone?` | Purpose-built for ages **1–8 years**; specialist early childhood educators; guaranteed seamless transition to a leading K–12 school; 9 years of trusted experience; international & holistic foundation programs; child care support for modern families; premium early years education without high K–12 entry costs. |
| **2. Preschool & Daycare vs. K–12 vs. ShishuOne Comparison Table** | PDF Page 4 | Full 9-row comparison table (**Primary Purpose, Age Focus, Teaching Approach, Infrastructure, Signature Programs, Child Care Support, Curriculum [NCF/NEP 2020 — CBSE/ICSE/IB compatible], Fee/Investment, Ideal For**) + footnote (`*Fee structures vary across schools`) + **James J. Heckman** (Nobel Laureate in Economics) quote. |
| **3. Brain Science: The First 8 Years & Next 80+ Years** | PDF Page 3 | **90% brain development by age 8** graphic/callout, the **8 Foundation Pillars** (Confidence, Character, Communication, Love of Learning, Emotional Strength, Social Skills, Creativity, Focus & Thinking), **Next 80+ Years** outcomes (Education, Career, Relationships, Confidence, A Meaningful Life), and **0–7 Year Developmental Milestones** (`0 yr Love & Bonding` through `7 yr Confidence & Resilience`). |
| **4. Safety, Environment, Infrastructure & Parent Partnership** | Backup `Why Shishuone?` + PDF Page 3, 5, 7, 8 | Retain and update backup sections: **Child Safety** (CCTV Surveillance, RFID access, No Screen Campus), **Parent Partnership** (*"Our partners in every step of the child's journey"*), **Warm & Loving Environment**, **Child-Friendly Infrastructure (1–8 yrs)**, and **British-Inspired / Mind Spark Curriculum**. |

---

### Page 4: Our Programs (`programs.html`)
*Upgrades existing `programs/index.html` and consolidates orphan `/services/*` curriculum & program pages.*

| Target Section | Source | Content to Include |
| :--- | :--- | :--- |
| **1. Early Learning Programs (Ages 1–8 Years)** | PDF Page 7 | Complete 7-stage program grid (`01 Playgroup` 1–2 yrs through `07 Foundation Year 2` 7–8 yrs), **NCF 2022 / NEP 2020** & CBSE/ICSE/IB compatibility note, and Age-Progression overview. |
| **2. The Foundation Model (How We Build It)** | PDF Page 5 | Detailed 3-pillar curriculum framework: **Confidence** (Appreciation / Whaledone Theory, Shloksphere, Life Skills, Animal Yoga, Show & Tell), **Communication** (Public Speaking, Group Activities, Inquiry-based Conversation, Auditory Closure, Listening, Storytelling, Letterland, Vocabulary), and **Academics** (Reading, Literacy, Numeracy, Curiosity, Thinking, STEM, Brain Gym). |
| **3. Signature Programs** | PDF Page 6 | Dedicated cards for **Shloksphere** (*Ancient wisdom. Modern mindfulness.* — Calm, Gratitude, Breathing, Mindfulness), **Letterland (UK)** (*Reading, Phonics, Speaking, Writing*), **Animal Yoga** (*Movement. Mind. Magic.* — Balance, Focus, Confidence, Strength), and **Life Skills** (*Serving Food, Gardening, Folding, Cleaning, Problem Solving*). |
| **4. Extended Care & Campus Services ("Under One Roof")** | PDF Page 7 | 6 service cards: **Extended Child Care (9:00 AM – 7:30 PM)**, **Fresh & Nutritious Meals**, **CCTV Surveillance**, **Child-Friendly Infrastructure**, **After School Day Care** (homework support & structured engagement), and **Evening Classes** (skill enrichment), plus the 6 family-support checkmarks. |

---

### Page 5: Beat The Tab / No-Screen Campus (`beat-the-tab.html`)
*Preserves existing `beat-the-tab/index.html` and `take-the-pledge/index.html`.*
- Integrate PDF Page 8's **"NO SCREEN CAMPUS"** positioning directly with the existing **Beat The Tab** (*No Phone, No Tab, No Laptop*) facts, screen-time guidelines, and pledge form.

### Page 6: Gallery — Activity Galore (`gallery.html`)
*Preserves existing `gallery-grid/index.html`.*
- Retain existing activity event categories (*Christmas Party, Grand Parents Day, Daddy Day In Class, Literacy Week*) plus curated preschool classroom/outdoor learning photos from `facebook-photos/`.

### Page 7: Blog (`blog.html` & Post Pages)
*Preserves existing `blog/index.html` parenting resources (e.g., E-Screen Guidelines, CBSE/ICSE/IB/IGCSE guide, Development Milestone Checklist, Healthy Eating Habits).*

### Page 8: Contact Us (`contact.html`)
*Upgrades existing `contact-us/index.html` with PDF Page 8 details.*
- **Address:** Nursery Site, F Block (Behind F-45), Sector – 57, Near Hong Kong Bazaar, Gurugram – 122011
- **Phone / WhatsApp:** `9999676960`
- **Email:** `preetivaishnavi@gmail.com`
- **Website:** `www.shishuone.com`
- **Enquiry Form + QR Code ("Scan to know how your child will spend the day at ShishuOne")** + **Admissions Open (Playgroup to Foundation Year 2)** banner.

### Page 9: Privacy Policy (`privacy-policy.html`)
*Preserved from existing `privacy-policy/index.html` (`index.html@p=9374.html`). Linked from Site Footer only.*

---

## 4. Brand Design System (From Latest PDF Edition)

- **Color Palette (Extracted from `shishuone_pdf.pdf`):**
  - **Primary Dark Navy:** `#02203F` / `#0D2551`
  - **Primary Gold / Amber Accent:** `#DB9E3E` / `#E3972E` (Highlight `#FFCC4C`)
  - **Secondary Olive / Leaf Green:** `#355717` / `#365717`
  - **Soft Sky Blue Accent:** `#97BFD2`
  - **Body Ink & Warm Surfaces:** `#231F20` ink on crisp `#FFFFFF` & soft warm cream `#FBF8F1` / `#F5F2EA`
- **Typography:**
  - **Primary Display & Body:** `Montserrat` (weights 400, 500, 600, 700, 800)
  - **Condensed Section Labels:** `Barlow Condensed` (web counterpart to `Gotham XNarrow`)
  - **Warm Script Accents:** `Caveat` / `Playfair Display` italic (matching editorial script accents in the PDF)
- **Favicon & Brand Mark:** Preserve backup `favicon.png` / `favicon-90x90.png` and craft clean **ShishuOne Foundation School** navy-and-gold circular emblem + typography lockup matching PDF Page 1.

---

## 5. Image Allocation Table (Verified Visual Mapping & Pre-Build Resolutions)

> [!NOTE]
> **Applied Pre-Build Check Decisions:**
> - **Extra Facebook photos** (`green-day-2.png`, `insect-exploration-3.png`, `paint-rolling-2.png`, `painting-2.png`) and verified extra PDF classroom photos added to **Gallery (`gallery.html`)** with descriptive alt-text.
> - **Ignored blank/shadow/B&W twin files:** `pdf_p01_xref12_2481x2037.png` (blank), `pdf_p06_xref221_551x158.png` (blank), `pdf_p07_xref263_286x265.png` (blank), `pdf_p03_xref81_896x904.png` (shadow of `xref80`), `pdf_p03_xref127_426x311.png` (B&W twin of color brain `xref126`), `pdf_p07_xref275_332x463.png` (shadow of `xref274`).
> - **`pdf_p06_xref214_381x382.png`:** Replaced with clean SVG icons per user review; all remaining Page 5/6/7 photos (`xref178`, `xref181`, `xref215`–`219`, `xref225`, `xref226`, `xref247`–`286`, `xref308`, `xref325`–`391`) are assigned cleanly to matching sections or Gallery.
> - **Copy updates:** `KG 1 (4–5 Years)` keeps the PDF copy as requested; Privacy Policy removes WordPress/Shopify boilerplate references cleanly for the rebuilt static site.

### A. Assigned Images

| Target Page & Existing Section | Source File Path | Clean Output Filename | Suggested Alt-Text |
| :--- | :--- | :--- | :--- |
| **Home** — Hero Banner | `./pdf-images/pdf_p01_xref11_2481x2037.png` | `assets/images/hero-first-8-years.png` | Smiling young student in navy ShishuOne polo representing the first eight years |
| **About ShishuOne** — Our Story *(also Home Story snapshot)* | `./pdf-images/pdf_p02_xref53_970x916.png` | `assets/images/our-story-shishuone.png` | Young student enjoying tactile sand and nature play at ShishuOne Foundation School |
| **About ShishuOne** — Meet Our Founder (Preeti Vaishnavi) | `./pdf-images/pdf_p02_xref75_784x1412.png` | `assets/images/founder-preeti-vaishnavi.png` | Preeti Vaishnavi, Founder and Director of ShishuOne Foundation School, holding a storytelling puppet |
| **About ShishuOne** — Parenting Instagram QR Code | `./pdf-images/pdf_p02_xref76_341x335.png` | `assets/images/qr-preeti-instagram.png` | QR code for Parenting Diaries with Preeti on Instagram |
| **Home / Why ShishuOne?** — The First 8 Years & Blocks | `./pdf-images/pdf_p03_xref80_896x904.png` | `assets/images/first-8-years-blocks.png` | Young child stacking building blocks symbolizing strong early foundations |
| **Why ShishuOne?** — 90% Brain Development Infographic | `./pdf-images/pdf_p03_xref126_426x311.png` | `assets/images/brain-development-color.png` | Colorful brain development illustration highlighting 90 percent growth by age 8 |
| **Why ShishuOne?** — Senses & Exploration Philosophy | `./facebook-photos/insect-exploration-1.png` | `assets/images/kids-insect-exploration.png` | Preschool children engaged in hands-on nature and insect exploration outdoors |
| **Why ShishuOne?** — Heckman Early Investment Quote | `./pdf-images/pdf_p04_xref131_690x537.png` | `assets/images/heckman-early-learning.png` | Toddlers engaging with learning puzzles at ShishuOne Foundation School |
| **Home / Our Programs** — Foundation Model Overview (Guitar & Mentorship) | `./pdf-images/pdf_p05_xref179_902x875.png` | `assets/images/foundation-model-music.png` | Educator guiding a young girl with an acoustic guitar in a warm mentorship session |
| **Our Programs** — Foundation Model Sensory Play | `./pdf-images/pdf_p05_xref178_587x748.png` | `assets/images/foundation-sensory-play.png` | Two young learners immersed in a collaborative sensory bin activity |
| **Our Programs** — Foundation Model Decorative Kids & Tree | `./pdf-images/pdf_p05_xref180_351x293.png` | `assets/images/foundation-kids-tree.png` | Illustration of two children running joyfully toward a growing tree |
| **Our Programs** — Foundation Model: Confidence Pillar | `./pdf-images/pdf_p05_xref182_732x437.png` | `assets/images/pillar-confidence.png` | Students building emotional confidence with expressive smiley balloons |
| **Our Programs** — Foundation Model: Communication Pillar | `./pdf-images/pdf_p05_xref183_732x429.png` | `assets/images/pillar-communication.png` | Children practicing expressive communication and storytelling around a reading table |
| **Our Programs** — Foundation Model: Academics Pillar | `./pdf-images/pdf_p05_xref184_725x429.png` | `assets/images/pillar-academics.png` | Students working on phonics, letter recognition, and early writing tasks |
| **Home** — Key Activities: Skills That Children Will Learn | `./facebook-photos/paint-rolling-1.png` | `assets/images/activity-paint-rolling.png` | Preschool child developing fine motor skills through blue paint rolling |
| **Home** — Photogallery Preview (*Kids at Work and Play*) | `./facebook-photos/painting-1.png` | `assets/images/kids-painting-activity.png` | Young learner painting a paper butterfly during an art session |
| **Our Programs** — Signature Programs: Letterland (UK) Hero | `./pdf-images/pdf_p06_xref190_1341x938.png` | `assets/images/program-letterland-reading.png` | Young boy happily reading an illustrated Letterland phonics storybook |
| **Our Programs** — Signature Programs: Letterland UK Flag Icon | `./pdf-images/pdf_p06_xref202_162x162.png` | `assets/images/icon-uk-flag.png` | United Kingdom flag icon representing the international Letterland phonics curriculum |
| **Our Programs** — Signature Programs: Letterland Wordmark | `./pdf-images/pdf_p06_xref220_551x158.png` | `assets/images/logo-letterland-uk.png` | Letterland Child-friendly phonics program logo |
| **Our Programs** — Signature Programs: Animal Yoga | `./pdf-images/pdf_p06_xref213_958x958.png` | `assets/images/program-animal-yoga.png` | Child performing playful Animal Yoga stretch on an indoor mat |
| **Our Programs** — Signature Programs: Shloksphere | `./pdf-images/pdf_p06_xref201_1215x809.png` | `assets/images/program-shloksphere.png` | Children practicing calm Shloksphere meditation and mindfulness outdoors on the lawn |
| **Our Programs** — Signature Programs: Life Skills (Serving Food) | Clean SVG Icon *(replaces `pdf_p06_xref214_381x382.png`)* | Inline SVG icon | Clean icon representing independent meal serving in Life Skills |
| **Our Programs** — Signature Programs: Life Skills (Gardening) | `./pdf-images/pdf_p06_xref215_381x382.png` | `assets/images/life-skills-gardening.png` | Young child watering potted plants with a watering can for Life Skills |
| **Our Programs** — Signature Programs: Life Skills (Folding) | `./pdf-images/pdf_p06_xref216_381x382.png` | `assets/images/life-skills-folding.png` | Young student neatly folding a towel in a Montessori-inspired classroom |
| **Our Programs** — Signature Programs: Life Skills (Cleaning) | `./pdf-images/pdf_p06_xref217_381x382.png` | `assets/images/life-skills-cleaning.png` | Smiling child practicing practical classroom cleaning skills |
| **Our Programs** — Signature Programs: Life Skills (Problem Solving) | `./pdf-images/pdf_p06_xref219_381x381.png` | `assets/images/life-skills-problem-solving.png` | Two young students collaborating to solve a jigsaw puzzle |
| **Our Programs** — MindSpark Curriculum Badge *(also Why ShishuOne?)* | `./pdf-images/pdf_p07_xref308_351x161.png` | `assets/images/logo-mindspark-curriculum.png` | MindSpark Curriculum logo |
| **Our Programs** — Programs & Water Play Hero | `./pdf-images/pdf_p07_xref226_1426x830.png` | `assets/images/programs-pool-splash.png` | Happy preschoolers enjoying supervised splash pool play at ShishuOne |
| **Our Programs** — Stage 01: Playgroup (1–2 Years) | `./pdf-images/pdf_p07_xref325_314x419.png` | `assets/images/stage-01-playgroup.png` | Playgroup toddler exploring colorful sensory toys |
| **Our Programs** — Stage 02: Pre-Nursery (2–3 Years) | `./pdf-images/pdf_p07_xref336_304x542.png` | `assets/images/stage-02-pre-nursery.png` | Pre-Nursery children developing routines and communication at a learning station |
| **Our Programs** — Stage 03: Nursery (3–4 Years) | `./pdf-images/pdf_p07_xref347_337x449.png` | `assets/images/stage-03-nursery.png` | Nursery student engaged in hands-on sensory discovery play |
| **Our Programs** — Stage 04: KG 1 (4–5 Years) | `./pdf-images/pdf_p07_xref358_358x477.png` | `assets/images/stage-04-kg1.png` | KG 1 student working with colorful tactile learning materials |
| **Our Programs** — Stage 05: KG 2 (5–6 Years) | `./pdf-images/pdf_p07_xref369_337x449.png` | `assets/images/stage-05-kg2.png` | KG 2 children collaboratively building structures in sand play |
| **Our Programs** — Stage 06: Foundation Year 1 (6–7 Years) | `./pdf-images/pdf_p07_xref380_324x432.png` | `assets/images/stage-06-foundation-1.png` | Foundation Year 1 learners constructing geometric STEM models |
| **Our Programs** — Stage 07: Foundation Year 2 (7–8 Years) | `./pdf-images/pdf_p07_xref391_318x566.png` | `assets/images/stage-07-foundation-2.png` | Confident Foundation Year 2 student smiling at her desk |
| **Our Programs** — Service: Extended Child Care (9 AM – 7:30 PM) | `./pdf-images/pdf_p07_xref247_313x418.png` | `assets/images/service-extended-care.png` | Child enjoying safe indoor slide play during extended care hours |
| **Our Programs** — Service: Fresh & Nutritious Meals | `./pdf-images/pdf_p07_xref249_310x293.png` | `assets/images/service-nutritious-meals.png` | Balanced freshly prepared nutritious Indian meal plate for children |
| **Our Programs** — Service: CCTV Surveillance | `./pdf-images/pdf_p07_xref251_346x337.png` | `assets/images/service-cctv-safety.png` | Campus CCTV security camera ensuring monitored learning spaces |
| **Our Programs** — Service: Child-Friendly Infrastructure | `./pdf-images/pdf_p07_xref262_286x265.png` | `assets/images/service-infrastructure.png` | Purpose-designed child-friendly classroom with wooden furniture |
| **Our Programs** — Service: After School Day Care | `./pdf-images/pdf_p07_xref274_332x463.png` | `assets/images/service-after-school.png` | After-school student smiling with constructive learning blocks |
| **Our Programs** — Service: Evening Classes | `./pdf-images/pdf_p07_xref286_339x452.png` | `assets/images/service-evening-classes.png` | Children engaged in evening enrichment classes |
| **Home / Contact Us** — Admissions Open & Campus Promise Banner | `./pdf-images/pdf_p08_xref395_2094x2119.png` | `assets/images/campus-building.png` | Exterior view of ShishuOne Foundation School campus in Sector 57 Gurugram |
| **Contact Us** — Day-at-ShishuOne QR Code | `./pdf-images/pdf_p08_xref407_275x272.png` | `assets/images/qr-day-at-shishuone.png` | Instagram QR code for @shishuone_foundation_school to explore a child's daily schedule |
| **Gallery** — Activity Galore: Leaf & Flower Collage | `./facebook-photos/green-day-1.png` | `assets/images/gallery/fb-green-day-1.png` | Preschool boy crafting a natural leaf and flower collage |
| **Gallery** — Activity Galore: Green Colour Day Celebration | `./facebook-photos/green-day-2.png` | `assets/images/gallery/fb-green-day-2.png` | Teacher and students dressed in green celebrating Green Colour Day outdoors |
| **Gallery** — Activity Galore: Outdoor Insect Exploration | `./facebook-photos/insect-exploration-2.png` | `assets/images/gallery/fb-insect-exploration-2.png` | Group of children examining garden soil and insects with magnifying glasses |
| **Gallery** — Activity Galore: Close-up Magnifying Glass Discovery | `./facebook-photos/insect-exploration-3.png` | `assets/images/gallery/fb-insect-exploration-3.png` | Two students crouching with a magnifying glass to observe insects outdoors |
| **Gallery** — Activity Galore: Roller Painting Activity | `./facebook-photos/paint-rolling-2.png` | `assets/images/gallery/fb-paint-rolling-2.png` | Young girl exploring red paint textures using a sponge roller |
| **Gallery** — Activity Galore: Craft Cutout Painting | `./facebook-photos/painting-2.png` | `assets/images/gallery/fb-painting-2.png` | Preschool children painting craft paper cutouts together in class |
| **Gallery** — Activity Galore: Emotional Expression Smile | `./pdf-images/pdf_p05_xref181_727x437.png` | `assets/images/gallery/pdf-emotional-expression.png` | Joyful preschool boy holding a smiley expression prop during classroom time |
| **Gallery** — Activity Galore: Wooden Peg Puzzle | `./pdf-images/pdf_p06_xref218_381x381.png` | `assets/images/gallery/pdf-wooden-puzzle.png` | Young student focusing on a wooden Montessori peg puzzle |
| **Gallery** — Activity Galore: Nature Leaf Sorting | `./pdf-images/pdf_p07_xref225_1425x829.png` | `assets/images/gallery/pdf-nature-leaf-activity.png` | Educator guiding children in green shirts during a hands-on leaf craft session |
| **Gallery** — Curated Archive Albums *(from Backup)* | `./shishuone-backup/shishuone.com/wp-content/uploads/2020/...` | `assets/images/gallery/archive-*.jpg` | Selected photos from Christmas Party, Grand Parents Day, Daddy Day In Class, and Literacy Week |

### B. Ignored PDF Artifacts (Per Visual Review)

| Source File Path | Status | Reason |
| :--- | :--- | :--- |
| `./pdf-images/pdf_p01_xref12_2481x2037.png` | Ignored | Blank layer twin of `p01_xref11` |
| `./pdf-images/pdf_p03_xref81_896x904.png` | Ignored | Shadow image of `p03_xref80` |
| `./pdf-images/pdf_p03_xref127_426x311.png` | Ignored | B&W brain twin of color `p03_xref126` |
| `./pdf-images/pdf_p06_xref214_381x382.png` | Replaced | Replaced with clean SVG icons per Pre-Build Check |
| `./pdf-images/pdf_p06_xref221_551x158.png` | Ignored | Blank layer twin of `p06_xref220` |
| `./pdf-images/pdf_p07_xref263_286x265.png` | Ignored | Blank layer twin of `p07_xref262` |
| `./pdf-images/pdf_p07_xref275_332x463.png` | Ignored | Shadow image of `p07_xref274` |
