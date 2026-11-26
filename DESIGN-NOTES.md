# NSBE FAU Website — Design Notes

Last updated: November 20, 2026

## Where the design lives

- **Paper project:** NSBE FAU
- **File:** NSBE FAU — Website Drafts — https://app.paper.design/file/01M7XEQJYY8N9JJCKAJBK70EAK
- **Page "Collegiate — Full Site"** (the chosen design): https://app.paper.design/file/01M7XEQJYY8N9JJCKAJBK70EAK/p-2-0
- **Page 1:** the three original style explorations (Collegiate, Maritime Editorial, Signage Bold). These were not updated with later changes and are reference only.

Original reference site: https://www.colorado.edu/studentgroups/nsbe/how-join (CU Boulder NSBE). The page structure mirrors it.

## Pages (artboards, left to right, in nav order)

| # | Page | Main sections |
|---|---|---|
| 01 | Home | Full-width hero photo carousel with title overlaid, "What we stand for" (Mission + Vision) |
| 02 | What is NSBE | Intro (Region 3), "Our history" + verified stats, Pre-Collegiate / Collegiate / Professionals |
| 03 | Becoming a Member | "How to join" 3 steps, CTA buttons, contact box |
| 04 | Events | Events calendar list, Instagram grid (placeholders) |
| 05 | Member Resources | Academic Resources + Health Resources (accordion style) |
| 06 | Sponsor NSBE | Intro + CTAs, Bronze/Silver/Gold tiers, how to sponsor, what sponsorship looks like, sponsor logos |
| 07 | Executive Board | 24 members grouped by the CSV groups, with photo, position, major and year |

Shared on every page: black utility bar ("FLORIDA ATLANTIC UNIVERSITY | Student Organization"), chapter title with logo, nav with a gold underline on the current page, black footer.

## Brand system (from NSBE One-Page Style Guide)

Source: `~/Downloads/NSBE-OnePageStyleGuide-2.pdf`

### Colors

| Name | Hex | Used for |
|---|---|---|
| Deep Black | `#1A1818` | Text, top bar, footer, Gold tier card, outlines, links |
| Pure White | `#FDFDFC` | Page backgrounds, cards |
| Platinum | `#EDEFF3` | Gray sections, contact box, tutoring box |
| Goldenrod | `#E4BC5F` | Primary buttons, nav underline, section dividers |
| Rustborough | `#B05E3E` | Event month labels, Collegiate column accent |
| Deep Forest | `#479352` | Professionals column accent |

- Links are Deep Black and underlined. Deep Forest on white fails WCAG AA contrast for small text, so don't use it for links.
- Gradients may only combine two accent colors (per the guide). Not used yet.

### Typography

| Role | Guide font | Used in design |
|---|---|---|
| Headings | Benton Modern Display CN Semibold | **Playfair Display** (guide's alternate; Benton isn't available). Medium 500 for page titles, SemiBold 600 for small section heads |
| Body | Satoshi Variable | **Satoshi** (Regular / Medium / Bold) |
| Fallback | Inter | Not used anymore |

- Playfair numbers use `font-variant-numeric: lining-nums` so figures like 24,000+ and prices line up.
- Small caps labels (LOCATION, EMAIL, etc.) are Satoshi Bold, 12px, letter-spacing 0.12em.

### Logo

- Header uses the **full-color NSBE logo** with the wordmark cropped off (the full name is set beside it).
- Source: `~/Downloads/NSBE-Logo-FullColor-WithName-NotOutlined.ai`
- Clear space rule: 25% of logo width on all sides.
- ⚠️ The guide recommends the **black-and-white logo for digital and small sizes** (WCAG). The color logo was kept by choice; the B&W one is `~/Downloads/NSBELogo_Black_withName (1) (1).png` if you switch back.

### Shape and style

- Corners: buttons 8px, cards and photos 12px, carousel arrows fully round. Full-width sections stay square.
- Style direction: clean university-site layout, no small caps "eyebrow" labels above titles, plain wording (we removed AI-sounding marketing copy).

## Content facts (verified November 2026)

Stats on "What is NSBE" come from nsbe.org:

- 24,000+ members worldwide (nsbe.org/about; the convention site says 25,000+)
- 700+ chapters in the U.S. and abroad
- 15,000 collegiate students
- 6 regions; **FAU is in Region 3** (Alabama, Georgia, Florida, Kentucky, Mississippi, Tennessee, the Caribbean, South America)
- Founded at Purdue: Black Society of Engineers formed 1971, NSBE founded April 1975

Do not use: "48 students from 32 schools" (sources disagree), the old 242/82/70 chapter breakdown, "18 regional conferences", or "10,000+ convention attendees" (outdated 2018 numbers from the CU page).

Sources: https://nsbe.org/about/, https://convention.nsbe.org, https://nsbe.org/collegiate-region/collegiate-region-3/, Purdue VPSL and Purdue Engineering NSBE history articles.

## Executive Board (2026–2027)

Source: `~/Downloads/eboard-2026-2027(eboard-2026-2027).csv`
Headshots: `~/Downloads/drive-download-20261121T000422Z-1-001/`

| Group | Members |
|---|---|
| Executive Officers | Chamara (President), Herben (VP), Robson (Treasurer), Elizabeth (Secretary) |
| Operations & Governance | Dominic (Board Advisor), Ezai (Finance Chair), Brandon (Parliamentarian) |
| Academics & Development | Timothy Weathers, Evary, Bianca Guillaume, Kyle Francis, Gutenberg |
| Programs & Outreach | Jesslynn, Michaelle Blaise, Jonathan, Joseph Oche, Jayden Josue |
| Media & Technology | Teylor, Richelle W., Christopher M., Justin E., Ritchy Hisne |
| Senators | Luke, Shermie Paul |

Photo notes:
- `professional pic.jfif` = Chamara; `HeadshotJess.HEIC` = Jesslynn (cropped from a phone screenshot); `Herb.jpg` = Herben; `rob.jpg` = Robson; `teyalor.jpg` = Teylor; `Guten.png` = Gutenberg; `ChrisMHeadshort.jpg` = Christopher M.
- `Shermie Paul Headshot.jpg` and `ShermiePaul.jpeg` are identical duplicates.
- Dominic and Michaelle photos were cropped to head-and-shoulders.
- Teylor's photo is only 200×200; get a larger one for the real site.
- **Jonathan has no photo yet** (gray placeholder).

Names to confirm: "Bianca Guillaume" (file said "III"), "Justin E." (file said "Esp"), "Richelle W.", "Christopher M.", and first-name-only members.

## Other images

- Home hero: convention group photo (`~/Downloads/WhatsApp Image 2026-11-20 at 18.03.12.jpeg`), caption "Our chapter at the NSBE Annual Convention". Built as a carousel: duplicate "Slide 1 (active)" inside Hero Carousel → Track to add more photos.
- Older GBM photos (`IMG_0327.PNG`, `IMG_0328.PNG`) were removed from the hero but can be added back as slides.

## Placeholders still in the design (replace before launch)

- Email `nsbe@fau.edu` (contact box on Becoming a Member)
- Instagram `@nsbe_fau` (contact box, Events page)
- Location "Engineering East (EE-96)"
- Meeting time "Thursdays, 7–8 PM" (still mentioned on Home intro, Events, "Meeting schedule" button) — copied from CU's page
- Events list (Dec 3, Dec 8, Jan 14) and Instagram tiles
- FAU campus resources (CLASS tutoring, hours, CAPS, "Owl Rides") — best guesses, not verified
- Sponsor tier prices and benefits — copied from CU
- Sponsor donation info ("FAU Foundation") — confirm how FAU takes student org donations
- Sponsor logo boxes
- Footer address 777 Glades Road and links (Privacy, Legal, Campus Map)

## Links added

- LinkedIn: https://www.linkedin.com/company/nsbefau/about/ (contact box "Follow"; URL stored in the layer name since Paper has no live links)

## Recent removals (by request)

- Home: removed the info strip (meetings / location / email) above the footer
- Becoming a Member contact box: removed "General Meetings"
- Executive Board: intro is now just "Meet our e-board." under the title

## Ideas not done yet

- Mobile versions of each page
- Use the guide's gradients or textures for depth (gray sections, footer)
- Large full logo with wordmark in the footer
- Switch to the B&W logo per the style guide
- Export the design to code
