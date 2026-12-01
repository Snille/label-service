# History

## Unreleased - 2026-12-01

- The Portainer stack follows `latest` for all three images (cups, api and Label Studio), so redeploying with re-pull takes the newest release. A stack variable can still pin a version. A test keeps it so.
- README: new screenshots of the admin page and of Label Studio's editor in the WebUI Kit's look, from a local test stack without a printer. No change to the service.

## 0.17.0 - 2026-12-01

The admin page uses Snille's WebUI Kit 0.4.2, like the owner's other web apps. No change to the API or to printing.

- The kit is copied into `web/kit/` (stylesheet, theme switch, Lucide icons, fonts) and served from `/kit/`. The page's own `style.css` keeps only its layout; colours, buttons, fields, cards and tables come from the kit.
- Dark by default, with a button for light; each browser keeps its choice. Before, the page followed the system setting.
- New favicon: the kit's printer on the green plate (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`). `favicon-32.png` is gone.
- The page's policy allows fonts from the service itself (`font-src 'self'`).
- A test checks that the page loads the kit and that every icon it uses is in the kit.

## 0.16.1 - 2026-11-10

- A roll added on the admin page now prints on a page 10 pt wider than the label, drawn from its left edge, as the built-in rolls have since 0.15.2. On a page exactly as wide as the label the 5XL shrank the test print of S0929120 (25.4 x 25.4 mm) to 86 % in both directions, and the approval refused the reading as a measuring error. Rolls wider than 62 mm and printers with a narrow head keep the roll's own page.
- A roll approved on the old page keeps its calibration. If its labels print a little off, print its test label again.

## Unreleased - 2026-11-01

Preparing the repository to become public. No change to the service.

- README: a short list of what the service does, screenshots of the admin page and of Label Studio's editor (from a local test stack without a printer), all barcode types, the Label Studio service in the stack and its variables, and that the ports are for the LAN only. Removed a repeated sentence and the outdated note that built-in labels cannot be changed.
- `.env.example`: the browser origin comment no longer speaks of a future designer.
- Checked the files and the whole git history for keys: none. LAN addresses, a server name and a local path in old commits (0.1-0.5) were replaced in the history (rewritten 2026-11-01; every commit and tag has a new hash).
- MIT License (`LICENSE`, and `license` in `package.json`), and a licence section in the README.

## 0.16.0 - 2026-10-28

The owner's division of work: Label Studio edits every template and label; label-service keeps printers, rolls, their calibration, the roll readings and the job log.

- Reading the roll selects a known roll as the printer's format at once (if its model takes it), so nobody chooses it by hand after a roll change. `POST /api/v1/roll` answers `selected`, `fits` and the new settings revision; `revision` is optional.
- A designer key may read the roll, so Label Studio has a Read roll button. The raw readings stay admin only. Nothing reads the roll on its own: DYMO Connect's automatic detection is what this service must not do.
- The built-in labels can be edited in Label Studio: a saved template with the id `box`, `location` or `lines` replaces that label for `kind` once a version is published. It keeps the built-in fields and stays for any roll, so other systems print it as before. Archiving every version brings the original back.
- A template whose every version is archived can be deleted (`DELETE /api/v1/templates/<id>`), so the pictures and fonts it used can be deleted too. Before, a template that was once published kept them for ever. The job journal keeps its id and version.
- The admin page no longer edits text sizes and directions and no longer prints a test label; both belong in Label Studio. The saved sizes stay in the settings for `$titleSize` and the other format sizes. The selected format can still be chosen by hand for a printer that cannot read its roll.
- The admin page is shorter. Rolls and Printers are folded until opened; Test again opens Rolls. The raw roll chip readings show the newest reading, with the older ones folded under it, and reading a roll no longer opens the list. Recent print jobs shows the newest five, with a button for the whole journal.

## 0.15.4 - 2026-10-27

- A test print on a custom page no longer gives a narrower image. The owner's reading of the 19 × 51 mm roll (S0722550) came out 2-3 % short over its 9 mm frame, so 0.15.3 gave it a 360-dot page with the label centred on it; the printer puts the image at its left edge, so the drawing moved about 6 mm across, onto the fold. Only a named page shrinks (a printer with a narrow head); on a custom page a reading 95-102 % across is taken as true size, and one below 95 % is refused as a misreading. Such a 0.15.3 calibration is dropped, so the roll is measured anew with one test print.

## 0.15.3 - 2026-10-27

- The test print's reading along the label may be 7 % off the drawing instead of 2 %: the owner's first reading of the 57 × 32 mm roll on the wider page was true to size across (100 %) but 95 % along, because the die-cut label is longer than its 31.75 mm page (the frame itself measured 99 % on the 60 mm test page). The printer scales both ways alike, so the width decides. That reading now gives an offset of -0.8 mm across and 1 mm edges all round.

## 0.15.2 - 2026-10-27

- Found the cause of the shrinking: the named page sizes of DYMO's lw5xl.ppd. A 60 mm custom page with the 57 × 32 mm test print on it printed at true size (frame 46.7 × 21.5 mm of 47.15 × 21.75), where the named w162h90 page had shrunk it to 89 %. DYMO Connect fills the label too. The roll width was never the limit; 0.15.0 and 0.15.1 gave the 57 mm roll a narrow image and a 7 mm right edge for nothing.
- On a printer with a 4-inch head, a built-in format now prints on a custom page wider than the label, drawn from its left edge, where the printer puts the image. CUPS took custom sizes within a few points of a named one for it (57.9 mm became w162h90, 164 × 286 pt became 166.56 × 288), so the page keeps 9 pt from every named size of lw5xl.ppd: 172, 90, 82 and 186 pt for the four narrow formats, each checked with cupsfilter to give a raster of the whole page. A narrow head keeps the named size. The narrower image (maxDots) stays for a roll that would still shrink.
- A built-in format's calibration notes the page it was measured on; one from before (measured on the named page, such as the 57 × 32 mm roll's narrow image) is dropped, so the roll is measured anew with one test print.

## 0.15.1 - 2026-10-27

- The test print is a frame of straight lines, each with its outer edge 5 mm inside its edge of the label, instead of short rulers with small ticks: a calliper is laid against a long straight line far more easily (the owner's suggestion). The lines stay visible on the narrow page of a shrinking roll, which cuts about 3-4 mm at the sides. The calibration is the same, with 5 mm instead of the 6 mm mark; a roll keeps its calibration, and the next test print is read against it.

## 0.15.0 - 2026-10-27

Labels print at true size and in place: each roll is calibrated with its test print.

- Found with the owner's calliper: the DYMO 5XL shrank every label on the 57 × 32 mm roll to about 88 % and on the 54 × 101 mm roll to about 92 %; both came out about 48.5 mm wide. A 45 mm wide image on the 54 mm roll and DYMO Connect printed at true size, and so did the 102 mm shipping labels, which take their whole width. The CUPS raster (300 dpi) and the DYMO driver do not scale; the printer shrinks an image wider than it takes for the roll. The shipping labels landed 1.45 mm to the right and 0.7 mm high.
- The test print is now read with a calliper: the distance from each edge of the label to its ruler's 6 mm mark. `POST /api/v1/rolls/approve` takes `distances` instead of `margins` (src/calibration.js). A shrunk print gives the roll `maxDots`, the widest image the printer printed, and the roll needs another test print. A true print gives `offset`, which moves the drawing into place, and `margins`, where the page does not reach, at least 1 mm on every side (the owner's choice).
- Every page is printed with its roll's calibration: a roll with `maxDots` prints on a custom page that wide (`custom_48.77x31.75mm…`), the label centred on it, and the drawing is moved by the offset. The journal record names that page as `printMedia`. The test print uses the calibration too, so it is read against it.
- The built-in labels keep 3 mm at the sides, or the measured edge if it is wider, so they still print on a calibrated narrow roll.
- A test print is used once: a roll measured with it or with a later one asks for a new test print.
- Checked in Docker Desktop with a made-up printer: the 57 × 32 mm roll with the owner's shrunk readings got a 576-dot page, CUPS made a 575-dot raster for it, the second reading gave offset and edges, and the box label fitted. Tests use the owner's readings of the shipping labels and the 57 × 32 mm roll.

## 0.14.3 - 2026-10-27

The rest of decision B12: the five built-in formats are measured too.

- Every roll on the admin page, built-in ones included, has Test print. A built-in format keeps printing while it is measured; its approved margins are saved as `measured` in the settings (no schema change) and apply like an added roll's. They change only through the approve call.
- `POST /api/v1/rolls/approve` takes built-in format keys and `check: true`, which answers the templates that reach into the new margins (the built-in kinds and the newest version of each saved template for that roll, laid out with their sample values for each saved text style) without saving. The admin page shows that list and asks before approving, with a note that the built-in labels cannot be changed.
- Checked in Docker Desktop with a made-up printer: the 57 × 32 mm test label sent to a queue that reaches no printer, made-up margins with 3 mm at the top named the three built-in labels, and the approval saved them. Nothing was printed.

## 0.14.2 - 2026-10-27

- A roll reading decodes `chip`: the label length along the feed (bytes 40-41 of the ESC U answer) and the whole label's width across the head (42-43), in tenths of a millimetre, and the labels on a full roll (50-51). The owner read five known rolls (S0722520, S0722550, S0722540, S0722430, 2166659) with 0.14.1: all fit. S0722550 is a fold-over label; the chip gives the whole 27.9 mm, while it prints on a 19 mm face.
- The admin page shows the chip's size with the reading, and for a roll it does not know, Add this roll fills the add form with the article number and that size, with a note to check it with a ruler. The roll starts as testing, as before.
- Checked in Docker Desktop with a made-up roll reader (S0700001, 40 × 30 mm) on a made-up printer: the button filled the form and the roll was added as testing. Nothing was printed.

## 0.14.1 - 2026-10-27

- A roll reading keeps the chip's whole answers (64 bytes from ESC U, 32 from ESC A) as hex in `raw`. The last 20 readings are stored in one settings row (no schema change) and listed by `GET /api/v1/roll/readings`; the admin page shows them as a hex dump with offsets. Only the article number and the label count are decoded; the readings are for finding where the chip keeps the label size, so a new roll could be added by reading it.
- A reading is kept even when the settings changed during it, because it describes the roll.

## 0.14.0 - 2026-10-27

Phase 3: uploaded fonts. Schema 4: back up the database before updating.

- `POST /api/v1/fonts` (designers) takes a TrueType, OpenType or WOFF file, or a zip file with several, at most 8 MB. opentype.js reads each font; its family and style come from name IDs 1 and 2 and the style bits (fsSelection, macStyle), so a family has at most regular, bold, italic and bold italic. WOFF2, damaged files, families named like a built-in one, names with quotes and repeated styles are refused; in a zip they are skipped and named. An own zip reader (stored and deflated entries through node:zlib, sizes capped first) skips folders such as `__MACOSX`.
- Fonts are stored in a new table `fonts` (schema 4) with their file. `GET /api/v1/fonts`, `GET /api/v1/fonts/<id>/content` and `DELETE /api/v1/fonts/<id>`; a font that any saved template version uses in its style cannot be deleted.
- Uploaded fonts are loaded at start and after each change, measured and drawn as outlines like the shipped ones, and listed in `/formats` with their styles and file ids. Template validation names a style a family lacks; free lines need regular and bold.
- Tests make their own fonts with opentype.js and their own zip files.

## 0.13.0 - 2026-10-27

Phase 3: rolls and printers from the admin page (decisions B11 and B12).

- Rolls: the admin page adds a roll with its article number (as the roll reports it), an optional name and its size in millimetres. It is saved in the settings (`rolls`, no new database schema) and prints through the PPD's custom page size (`custom_WxHmm_WxHmm`), as the shipping labels do. A roll wider than 62 mm is offered only to the 5XL and 4XL. Every printer gets text sizes for it. The roll reader finds added rolls by their article number.
- A new roll is `testing`: it prints nothing but its test label, clients do not see it in `/formats`, and templates cannot name it. The test label (kind `calibration`, admin only) has a ruler from the middle of each edge inwards with a tick every 0.5 mm. The admin reads the margins on paper and approves with `POST /api/v1/rolls/approve` `{revision, key, requestId, margins}`; the request id must be a test print of that roll that reached CUPS. Approval cannot be written through `PUT /settings`. Approving again with a new test print measures the roll anew.
- Margins: an object that reaches into the edge a roll does not print is a fit problem ("reaches into the edge that this roll does not print: 1 mm on the left"), in both text directions. The layout answer has `margins` in the canvas frame. The built-in formats have no margins until they are measured.
- A roll that a printer has loaded or a saved template names cannot be removed. Print job records check the roll key by its form, so jobs on a removed roll stay valid.
- Printers: the admin page adds a printer with a name, model and network address (`socket://host:port`) or USB address, removes one and chooses the default. A printer with a `device` gets its own CUPS queue: the api writes the list to `LABEL_QUEUES_FILE` on a volume shared with the cups container, and the cups entrypoint applies it within five seconds with `lpadmin` (and removes queues no longer listed). The queue from the environment stays as it was. Without `LABEL_QUEUES_FILE` such printers are refused.
- The admin page makes its request ids with `crypto.getRandomValues`, because `crypto.randomUUID` is missing on plain http pages; saved settings are confirmed even when a queue cannot be reached.
- Checked in Docker Desktop with a made-up roll (S0700001, 40 × 30 mm) and a made-up LabelWriter 550 Turbo at `printer-test.invalid`, without any real printer: the queue was created, the test label previewed and sent to CUPS, the margins approved, Label Studio showed the edges and warned about an object in them, and removing the printer removed its queue. Nothing was printed on paper.

## 0.12.0 - 2026-10-27

Phase 3: a PDF page as a picture, for shipping labels, and more barcodes.

- Barcodes: Code 39, EAN-8, UPC-A and ITF-14 through bwip-js, in whole printer dots like the others. The GS1 codes take their digits without the check digit, which is added (one GS1 check digit function for all four and EAN-13), or with a correct one; the text under the bars shows the full number. ITF-14 prints without bearer bars.

- A picture upload takes one page of a PDF (`page`, 1 by default). poppler's `pdftoppm` draws it at up to 300 dpi (smaller when the page is larger than 4000 pixels on a side) in a private temporary folder; `pdfinfo` counts the pages, and a page past the last is refused with the number of pages. The record has `type: "pdf"`, `page` and `pages`. The images install `poppler-utils`.
- `crop` `{x, y, w, h}`, shares of the picture from 0 to 1, keeps part of any uploaded picture, so a shipping label can be cut from an A4 page.
- Tests: a stand-in reader for the crop and the checks, and a real two-page PDF drawn by poppler in the Docker build.

## 0.11.0 - 2026-10-27

- A preview takes `rows`, a list of field values (1 to `batchLimit`), and makes one PDF with one page per row and one token, so a batch prints as one CUPS job. The owner's paper test of 0.10 printed 5 labels as 5 jobs exactly 10.0 seconds apart (the pause the DYMO driver needs between jobs); DYMO Connect sends one job and the printer runs the labels in one go. Decision B8 changed accordingly: the duplicate guard covers the whole batch.
- Warnings of a batch preview name the row; one row that does not fit stops the batch. The journal record of a batch job has `labels`.
- rsvg-convert makes the multi-page PDF from page files in a private temporary folder, removed afterwards. The Docker build test checks a three-page PDF.
- Objects take `rotate`: degrees clockwise about the centre of the object's box, drawn as an SVG rotation of the laid-out object. Text fits inside the unturned box. The check for objects outside the label uses the turned corners.

## 0.10.0 - 2026-10-27

For batch printing in Label Studio (phase 3, decision B8: one row, one label, one job).

- A preview with `check: true` answers whether a label fits, with the same warnings, layout and optional PNG, but makes no print document and no token. A batch can check every row first without filling the store of open previews (at most 100) and without the PDF conversion.
- `GET /api/v1/formats` includes `batchLimit`, so clients know how many labels one batch may hold.

## 0.9.2 - 2026-10-27

- An object that reaches outside the readable canvas is now a problem for that object ("reaches outside the label on the right side"), so the template does not print. Before, it was cut on paper with no warning; the first MCP design test found it with a text box 16 mm past the right edge.
- A bad object `id` and a repeated one now give separate messages; the old one said "must be unique" for an id with a hyphen.

## 0.9.1 - 2026-10-26

- Dithered pictures default to threshold 140 and lighten 15, the values that printed best in the owner's paper tests on the 5XL with graphics quality (40 had become too light once the driver printed in graphics quality). Threshold pictures keep 128 and 0. Templates with their own values are unchanged.
- Paper tests of 0.9.0 (owner): graphics quality removed the grid pattern; the photo printed slightly light at lighten 40.

## 0.9.0 - 2026-10-26

- A dithered photo printed much darker than its preview, with a grid pattern. Offline checks (no printing) showed the print path is exact: the CUPS raster that `raster2dymolw_v2` receives matches the label's dots one to one (no scaling, no grey). The driver, however, printed in its default `DymoPrintQuality=Text`. Labels with a picture or a barcode now print with `DymoPrintQuality=Graphics` ("Barcodes and Graphics"); a local, printer-less CUPS shows the option reaching the filter.
- Templates may set `printDensity` (`light`, `medium`, `normal`, `dark`), sent as `DymoPrintDensity`. Only these two driver options with their PPD values are ever sent.
- Image objects take `lighten` (0-100), which brightens the midtones before dithering to make up for thermal dot gain; dithered pictures default to 40.
- The preview answer includes the driver options (`driver`).
- Paper test of 0.8 (owner): a dithered photo printed too dark and with a grid pattern; that led to this version.

## 0.8.0 - 2026-10-26

- Pictures: designers and drafters upload PNG, JPEG or SVG (at most 2 MB, 6000 pixels a side) through `POST /api/v1/assets`. They are stored as PNG in a new `assets` table (database schema 3, added automatically). JPEG and SVG become PNG through `rsvg-convert`, which reads the SVG from standard input and so never loads files or addresses it points to. Designers delete pictures that no saved template uses.
- Image objects (`type: "image"`): the picture is resampled to whole printer dots and made black and white, by threshold or by Floyd-Steinberg dithering, with `fit`, `invert` and placement. The 1-bit PNG goes into the label drawing, so preview and paper show the same dots. A PNG decoder and 1-bit encoder use Node's zlib only; no new package.
- Rollback: 0.7 refuses a schema 3 database. To go back, restore a backup taken before the upgrade (`node src/cli.js restore`); pictures uploaded since are lost.
- Paper test of 0.6 (2026-10-26, owner-checked): a box label on 54 x 101 mm with a QR code, a Code 128 barcode and a date; both codes scan.
- Verified: tests for PNG decoding (palette, filters), threshold and dithering, picture placement in dots, upload, listing, content, use by templates and deletion; in the image also an SVG upload and an SVG that points to a local file. A PNG and a JPEG logo rendered by threshold and by dithering.

## 0.7.0 - 2026-10-26

- `DELETE /api/v1/templates/<id>` (designer keys) deletes every version of a template, but only one that was never published, so no other system can depend on it. A published template, also after it is archived, is refused with 409; archive it instead. Print journal records keep the template id they printed.
- The template list tells designers and drafters whether every version is `archived` and whether the template was `everPublished`, so Label Studio can hide archived templates and offer deletion only where it is allowed.

## 0.6.0 - 2026-10-26

- Barcode objects (`type: "barcode"`): Code 128, EAN-13, QR code and Data Matrix, with `{{field}}` data. `bwip-js` 4.11.4 (MIT) encodes the data; the layout draws the bars and modules itself as rectangles in whole printer dots (300 dpi), at least two dots per bar and three per 2D module, so codes print sharp. Linear codes print their text below (or `humanReadable: "none"`); EAN-13 adds the check digit to 12 digits. A box that is too small, or data the symbology cannot encode, is a fit problem with the reason and the size needed.
- Date objects (`type: "date"`): the preview's date and time in a format (`yyyy`, `yy`, `MM`, `dd`, `HH`, `mm`) with text before and after. The stack files set `TZ=Europe/Stockholm` for the api container.
- Verified: tests for dot alignment, text placement, check digits and fit problems; a rendered PNG through `rsvg-convert` in the image shows all four codes and the local time.

## 0.5.1 - 2026-10-26

- Fixed: an empty line between paragraphs in a text field disappeared, so paragraphs ran together in the preview and on paper. Text wrapping now keeps it as an empty row of the same height; empty lines before the first and after the last paragraph are still dropped. Text that used empty lines (for example a multi-line box description) can now need more rows. Found on paper with Label Studio on the 102 x 210 mm shipping roll; a test covers it.
- The Portainer stack file includes the Label Studio service.
- Paper tests on the live 5XL through Label Studio 0.1.1 (2026-10-26, checked by the owner): a name label on S0722540 (57 x 32 mm) and a text-heavy label on 2166659 (102 x 210 mm), both sharp, the right way round and unclipped.

## 0.5.0 - 2026-10-25

Phase 0 of Label Studio: the service can render any designed label, store templates and drive several printers.

- New renderer: a label is one SVG drawing. Text is measured with the real metrics of shipped open fonts (Liberation Sans, Serif and Mono, DejaVu Sans Condensed; `opentype.js`) and drawn as outlines, so preview, PNG and paper share the same shapes. `rsvg-convert` (librsvg, now in the api image) makes the PDF that CUPS prints and optional 300 dpi PNG previews (`include: ['png']`). The PostScript generator is removed; jobs are sent as `application/pdf`. Characters outside Latin-1 now work when the font has them; a missing glyph is refused.
- Template format v1: objects (`text`, `stack`, `line`, `rect`, `ellipse`) placed in millimetres or percentages, `{{field}}` placeholders, typed fields, per-object fit (shrink to a minimum size, wrap, hyphen breaks) and per-object warnings (`warnings: [{object, message}]`).
- Saved templates in SQLite (schema version 2, migrated automatically): versions are drafts, published or archived. New endpoints under `/api/v1/templates`. `LABEL_CLIENT_ROLES` gives keys the designer role (create, publish, test-print drafts) or the drafter role (drafts only); ordinary keys preview and print published templates.
- `box`, `location` and `lines` are now built-in templates in the new format. Their request format, `layout.lines` and journal kinds are unchanged, so Storage System Base needs no change. Positions match 0.4.1; descriptions may wrap one row earlier because real text is wider than the old estimate.
- Several printers: settings hold `printers` (id, name, model, queue, loaded roll, styles, roll reader), a default printer and a `batchLimit` (default 50, for the coming batch printing). Settings saved by 0.4 become the default printer. Previews, status and roll reading take a printer; jobs record it; the busy lock is per printer. Supported models: LabelWriter 5XL, 550 Turbo, 550, 450 and 4XL; only wide models get the 102 x 210 mm format, only 5xx models read the roll.
- CUPS image: adds `printer-driver-dymo` for the 450 and 4XL. `PRINTER_MODEL` picks the driver and `PRINTER_URI` allows a USB printer.
- Admin page: printer choice (when there is more than one), batch limit, printer column in the journal, readable fit warnings.
- Each printer rests 10 seconds after a job, and waits until its CUPS queue is idle and empty, before the next job is sent. In the paper test a second job sent 5 seconds after the first was refused by the DYMO driver (`com.dymo.busy-error`, the printer did not answer its status query) and never printed; with the pause both labels print. Roll reading also waits for the pause.
- The CUPS entrypoint retries `lpadmin`: cupsd sometimes answers `lpstat` before it accepts administration, and the container then stopped at start.
- Request bodies may be 256 KB. LAN addresses and deployment details moved out of the repository (they live in the owner's notes), so it can become public.
- Verified offline: CUPS raster from the new PDFs matches the accepted 0.4.1 PostScript pages in size for all formats and in placement within 0.7 mm, also rotated; the 450 queue accepts PDF. 35 tests (one needs librsvg and runs in the Docker build).
- Paper test on the 5XL with S0722540, through a short-lived local 0.5.0 stack while the live service was idle: the box test label printed correctly (owner-checked: sharp, right way round, unclipped, same placement). The rotated location label and a free-lines label then printed back to back through the new pause; both CUPS jobs completed without a busy error, and the owner confirmed both labels (rotated text, Unicode arrow and degree sign).

## 0.4.1 - 2026-10-25

- Favicon: a Da Vinci style sketch of a printing machine with a label tag, shared theme with the other services (made with the ComfyUI icon workflow in `Coding/Icons`). Served as `/favicon.ico`, `/favicon-32.png` and `/apple-touch-icon.png`; the HTTP test checks all three.

## 0.4.0 - 2026-10-24

- Clients may choose the text direction per label (`orientation` in the preview request); the format's saved direction is the default and is not changed.
- New free-lines template (`kind: 'lines'`) so any system can print its own text: 1-12 lines with optional bold and size, shrunk together to fit and centred; empty lines are spacers.
- `GET /api/v1/templates` lists the templates and their fields. The journal accepts the `lines` kind.
- The admin page can test free lines and either text direction.
- 29 tests pass.

## 0.3.0 - 2026-10-24

- Added an admin web page at `/`: queue status, manual roll reading with `Use the detected format`, selected format, per-format text direction and sizes, a test label preview (SVG) and one-copy test print, and the recent job journal. It asks for the admin key and keeps it in the tab's memory only; strict Content Security Policy, no inline script.
- The API now also accepts browser calls from the service's own origin, so the page works without `LABEL_ALLOWED_ORIGINS`.
- Printer settings now live only here. Storage System Base 0.15 prints through this service with a client key and no longer reads the roll or holds printer settings.

## 0.2.0 - 2026-10-24

- First published release: images `mrsnille/label-service:0.2.0` and `mrsnille/label-service-cups:0.2.0` (also `latest`) on Docker Hub for `linux/amd64`. `compose.portainer.yaml` uses these tags by default.
- Physical acceptance through this service (owner-confirmed legible, correctly facing, unclipped text and solid power after each roll), one portrait and one landscape label per format, each after reading the loaded roll:
  - S0722550 / 19 x 51 mm: CUPS jobs 1 (portrait box label) and 2 (landscape location label; a landscape box label does not fit with the default sizes and is blocked).
  - S0722520 / 25 x 54 mm: jobs 3 and 4. S0722430 / 54 x 101 mm: jobs 5 and 6. S0722540 / 57 x 32 mm: jobs 7 and 8.
  - New shipping format 2166659 / 102 x 210 mm: jobs 9 and 10.
- Added the shipping label format 2166659 (102 x 210 mm, size measured by the owner; the article number on the label backing matches the roll chip). `lw5xl.ppd` has no named size for it, so CUPS uses the PPD's custom page size through the PWG name `custom_102x210mm_102x210mm`. Offline raster conversion gives exactly 289 x 595 pt in both directions. Larger default text sizes (title 16, description 12, location 14).
- Roll reading accepts seven-digit articles without the `S` prefix (shipping labels).
- Settings saved before a format existed gain that format's defaults instead of becoming invalid.
- Fixed the CUPS queue: it must be shared (`printer-is-shared=true`, as on the old server), or CUPS refuses Print-Job from the api container with `client-error-not-authorized`. Browsing stays off. The first submission hit this and printed nothing; its journal entry remains `unknown` from the older code.
- A verified IPP error status (0x0400 and above) is now recorded as `rejected`, because CUPS created no job. Lost responses and success-with-warning statuses stay `unknown`.
- PostScript `%%BoundingBox` is always integer; fractional pages add `%%HiResBoundingBox`. Output for the four integer formats is unchanged.
- 25 tests pass. Once, after a roll change, the printer did not answer on the network until a label was fed by hand; the roll reader timed out without sending any command.

## 0.1.0-dev - 2026-10-24

- New LAN label print service: the single owner of the DYMO LabelWriter 5XL. Other systems (first Storage System Base, later a label designer) send label content to its API instead of talking to CUPS or the printer.
- Ported the printing code that Storage System Base 0.14.0 had physically accepted: four article-backed formats, per-format text sizes and text direction, box and location labels, bounded IPP client, manual DYMO roll reading, preview tokens, overflow blocking, one copy, durable deduplication and the `unknown` state without retry.
- Added one API key per client system, client-owned previews and jobs, an admin key for settings and roll reading, an optional browser origin allow-list, a SQLite journal with audit, backup and restore.
- Added a CUPS container with the official DYMO LW5xx driver built from a pinned, checksum-verified source commit, matching the old server (Ubuntu 24.04, CUPS 2.4, `lw5xl.ppd`, `raster2dymolw_v2`). Build fixes: regenerate the stale autotools files, add `libboost-dev`, and include `<ctime>` for GCC 13.
- Verified in Docker Desktop: 22 tests pass in the image build; the stack starts healthy; CUPS reports the queue idle and accepting PostScript; previews work for all four formats in both directions; `Validate-Job` accepts the four media keys; offline conversion produces CUPS raster for all eight cases. No physical label has been printed through this service yet.
