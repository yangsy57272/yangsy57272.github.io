# Shiyi Yang (Wendy) — Personal Website

Personal portfolio of **Shiyi Yang (Wendy)**, an IB student in Shanghai building open-source software, exploring computational mathematics and working on robotics, writing and photography.

**Live site:** [yangsy57272.github.io](https://yangsy57272.github.io/)

## Featured work

- [TrueDraft](https://yangsy57272.github.io/#truedraft-project) — bilingual personal statement and supplemental essay studio, with guided writing practice, a school prompt library and optional AI coaching. [Project website](https://yangsy57272.github.io/TrueDraft/) · [Releases](https://github.com/yangsy57272/TrueDraft/releases/latest)
- [CollegeAtlas](https://yangsy57272.github.io/#collegeatlas-project) — university research, application planning, deadline tracking and daily tasks. [Project website](https://yangsy57272.github.io/CollegeAtlas/) · [Releases](https://github.com/yangsy57272/CollegeAtlas/releases/latest)
- [Research and papers](https://yangsy57272.github.io/#research) — combinatorial geometry, HiMCM mathematical modeling, computer vision and physical computing.

## Highlights

- Featured software projects with current release information, real fictional-profile interface screenshots, direct download links and a keyboard-accessible evidence viewer.
- Research index with direct article and paper links, a six-point no-three-in-line proof diagram and documented computational verification.
- Interactive constellation animation in the hero (responds to your mouse; click to add stars)
- "Follow a question" interactive story paths connecting debate, engineering, and photography
- Quick-search command palette — press `/` or `Ctrl/⌘ K` to jump to any section, award or PDF
- "Year by year" dot timeline of every award, linked to the filters and cards
- Playground: debate-motion generator with prep timer, AIME-style math sprint,
  and an exposure-triangle camera simulator from my photography workshop
- The Film Archive with Contact Sheet, Filmstrip, and Exhibition views, a slideshow, and shareable frame links such as `photography.html#photo-DSC05866`
- Wendy’s Desk, with movable objects, After Hours lighting, hidden letters, and downloadable souvenirs
- Typewriter headline cycling through key achievements
- Animated count-up statistics and staggered scroll-reveal throughout
- Filterable awards gallery (29 awards across 6 categories)
- Full HiMCM Finalist certificate and 26-page competition paper included as PDFs
- Static HTML, CSS, and JavaScript with no runtime dependencies or build step

## Structure

```
index.html                        the main site (HTML + CSS + JS, no build step)
work.css                          featured projects and research presentation
assets/projects/                  optimized project screenshots and research figure
photography.html                  The Film Archive (4 rolls, 72 photographs)
archive/                          desk, film, letter, and souvenir modules
assets/archive-small/             lightweight derivatives for small displays
assets/photos/                    gallery images
assets/photography-workshop.pdf   workshop deck
assets/HiMCM-2025-Certificate.pdf HiMCM Finalist certificate
assets/HiMCM-2025-Paper.pdf       HiMCM 2025 competition paper
deploy.sh                         one-command deploy to GitHub Pages
```

## Deploy to GitHub Pages

```bash
brew install gh        # if not already installed
gh auth login          # log in to your GitHub account (one time)
./deploy.sh            # creates the repo, pushes, enables Pages
```

The script deploys to `<username>.github.io` (your root site) by default.
To use a different repo name: `./deploy.sh my-website` → the site appears at
`https://<username>.github.io/my-website/`.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Personal notebook design

The homepage uses `personal.css` for its warm paper, sage and rust palette, illustrated sticker shortcuts, personal stories, and compact academic records. The Film Archive uses `gallery.css` for the roll index, contact sheets, editorial exhibition, and darkroom viewer. The archive retains all 72 original photos. See [Archive maintenance](#archive-maintenance) for asset and content updates.

### Asset credit

`assets/stickers/citrus-circuits.png` is the official Citrus Circuits team mark from [citruscircuits.org](https://www.citruscircuits.org/), used to identify the FRC 1678 pit-sticker memory. It is presented on a paper sticker; it is not a scan of Wendy’s physical sticker. The team mark remains in its original colors. Other small illustrations are original SVG artwork.

## Academic notes and music

- The education card lists IB courses and their levels.
- Research links include the 2024 HiMCM computing footprint paper, the 2025 evacuation sweep paper, the English B Extended Essay on Barbie, and the no-three-in-line paper. The latter is a website copy with the program-affiliation cover line removed; the original local PDF is untouched.
- `music.js` shares one HTML audio stream between song cards and the gallery/lightbox controls. Three user-supplied MP3s are hosted under `assets/music/`. Playback starts after a visitor presses Play, with a 35% initial volume. No audio file is requested on initial page load. Tracks advance cyclically after playback ends. The lightbox has its own synchronized controls.
- Song 01 and Song 03 retain neutral numbered labels because the supplied lyric documents do not specify titles; Time Machine uses the accompanying video filename. Songwriting is credited without asserting vocal performance or production credits.
- The main academic and extracurricular narrative is a connected growth map: mathematics feeds algorithms, modeling, machine learning, and physical systems; parallel paths connect geometry to combinatorics, debate to communication, and flag football to resilience. The 29-item competition record remains available in a collapsed supporting archive.

## Archive maintenance

### Film rolls

Edit [archive/film-data.js](archive/film-data.js). For a new roll, create an entry
with a unique `slug` and archival `id`, a title, a `cover` frame ID, and a list of
`frames`. The slug is also a URL fragment. Keep the existing roll slugs and
frame IDs to preserve shared links such as `photography.html#photo-DSC07053`.
Use `previews` for the thumbnails in the roll index and `related` for an
optional project link.

Each frame needs a globally unique `id`, a `file` relative to `assets/photos/`,
a title, and the dimensions of its WebP preview. Add a WebP with the same stem
and folder structure under `assets/thumbs/`. For smaller displays, add a
proportionally scaled WebP under `assets/archive-small/` with a longest edge of
480 pixels and set `smallWidth` to its actual width. Set `fullWidth` to the
display width of the original, accounting for orientation when necessary.
Retain the full-resolution original. The initial archive uses the existing
72 originals and WebP previews, with new small derivatives of the previews.

Add `caption`, `alt`, `date`, `location`, `camera`, `medium`, and `note`
when the corresponding information is suitable for public display. Set
`location`, `date`, `medium`, `description`, and `note` at the roll level
when they apply to the whole collection. Frame dates and camera models
in the initial archive came from the originals’ EXIF capture date and
model fields. The site displays the date only. Roll numbering refers to
cataloguing, and the `Digital` label identifies the capture medium.

### Desk objects and After Hours

Edit [archive/desk-data.js](archive/desk-data.js). An object's `id`, `name`,
and `annotation` identify it on the desk and in the object index. The
`desktop` and `mobile` tuples each contain normalized center X and Y,
width as a percentage of the table, width-to-height ratio, rotation in
degrees, and stacking order. Keep an exposed part of the envelope beneath
the notebook. `action` connects an object to an inspector, a destination,
or a letter. Reuse an existing action to add an object of the same kind.
Add an inspector in [archive/desk.js](archive/desk.js) if the action needs
its own content.

To use a real photographed object, add an `asset` with `src`, `width`,
`height`, and `alt`; the source path is relative to the site root. Use
a transparent WebP or PNG with space for a shadow. Match the layout ratio
to the cropped asset. The interactive object keeps its configured label,
destination, and collectible.

The After Hours palette, lighting, and object shadow variables live under
`.desk[data-after-hours]` in [archive/desk.css](archive/desk.css). The
preference is stored in the visitor's browser. The toggle is always available.

### Letters

Edit [archive/letters-data.js](archive/letters-data.js). Give a letter a
stable `id` and number, then add a title, optional subtitle or date,
`paragraphs`, and a `location`. Add a `clue` for the collection drawer and a
`souvenir` ID if opening it should unlock one. Use `frame` to tie a letter to
a particular photo. Add `source` with `text` and `href` when a letter refers to
existing content.

Set `published: true` when the text is ready. Supported discovery locations
are `desk-notebook`, `photo-back`, `archive-index`, `footer`, and
`after-hours`. The desk notebook also has a keyboard-accessible control in
the object index. For a new placement, add a `data-archive-letter` slot
or call `mountLetter` with a published letter from the chosen location.
Keep unpublished personal copy outside the public repository until release.
“Before you go” and “By the lamp” are empty draft slots. The three published
letters use short excerpts from the existing website.

### Souvenirs and exports

Edit [archive/souvenir-data.js](archive/souvenir-data.js). Give a template a
stable `id`, title, edition, `type`, and `size` in pixels. The renderers in
[archive/souvenirs.js](archive/souvenirs.js) cover tickets, stamps, contact cards,
and postcards. Reuse a renderer for a variant, or add a drawing function to
the renderer map for a new type. The admission ticket is available immediately.
Other items unlock through letter, lighting, object, or roll interactions.
Link a new template to its discovery point through the relevant collectible
field or `collection.collect(id)`.

Add approved public frame IDs and local image paths to `exportPhotos`.
Confirm each image is suitable for sharing beyond the site. The contact card
appears once a single roll has at least two approved frames. A visitor can
then choose two or three. The postcard requires at least one approved frame.
These two designs also require their respective discovery interactions. The
initial allowlist is empty. The ticket and stamp templates export without
photographs. The generator draws selected images into a fresh PNG and
does not copy original EXIF metadata.

### Motion and local preview

Shared dialog timing and easing live in the `--archive-open` and
`--archive-ease` variables in [archive/shared.css](archive/shared.css).
Adjust the tabletop animations in [archive/desk.css](archive/desk.css)
and exposure, shutter, and viewer transitions in [gallery.css](gallery.css).
The slideshow interval lives in [archive/film.js](archive/film.js).
Keep the matching reduced-motion CSS or JavaScript alternatives when editing.
Run `python3 -m http.server 8000` from the checkout to preview the site and
test ES module imports over HTTP.

### Authentic assets to provide

- An overhead camera cutout with a clear lens. The current table uses a CSS
  illustration and an existing Istanbul photograph in the aperture animation.
- The actual mathematics notebook cover and any signed-off page scans. The
  current cover is typeset and includes a real diagram from the research paper.
- A photograph of the red paper flower against a plain surface. The current
  object uses the homepage’s existing flower illustration.
- An overhead photo of the laptop, with any identifying stickers approved
  for public display. The current laptop is a CSS illustration.
- A record sleeve, headphones, or songbook material if there is a real object
  to represent the Music section. The current record and sleeve are CSS illustrations.
- A scan of a blank envelope or stationery, plus final copy for any new
  letters you want to publish. The envelope is drawn in CSS.
- The specific public frames approved for postcards and contact cards. The
  exhibit photos and all three tabletop prints already use the original
  site photographs. The IronPulse object uses an existing competition photo.
