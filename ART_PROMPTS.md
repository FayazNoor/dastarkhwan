# DastarKhwan: art prompts and animation specs

Every picture the app needs, with its file name, sizes, where it is used and a complete prompt you can copy-paste on its own. Animation frame tables are at the end.

Stage status: this file was written in stages so you can start generating early. Stages: (1) style guide + checklist, (2) elders, guests, table pieces, Gol Roti, poster, icons, extras, (3) the 100 dishes, (4) animation.

## Contents

0. [Checklist of all files](#0-checklist-of-all-files)
1. [Style guide](#1-style-guide)
2. [Elders: Dadi, Ammi, Chacha (rig parts + situation pictures)](#2-elders-dadi-ammi-chacha)
3. [Guest characters 0-11 (rig parts)](#3-guest-characters-0-11)
4. [Table pieces](#4-table-pieces)
5. [Gol Roti](#5-gol-roti)
6. [Poster, board headers, icons, favicon, link preview](#6-poster-board-headers-icons-favicon-link-preview)
7. [Extras](#7-extras)
8. [The 100 dishes](#8-the-100-dishes)
9. [Animation](#9-animation)

---

## 0. Checklist of all files

Sizes: "gen" is what you ask the image model for, "final" is what ships. WebP-a means WebP with transparency (alpha). All paths are under `public/`.

### 0.1 Elders (section 2)

Rig parts: one folder per elder, the parts listed in 2.2. Situation pictures: 13 per elder, gen 1024x1024, final 512x512 WebP-a, shown next to the elder's line.

| Done | File | Gen | Final | Format | Used where |
|---|---|---|---|---|---|
| [ ] | `art/elders/dadi/*.png` (34 parts, see 2.2) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Dadi in the comment bubble |
| [ ] | `art/elders/ammi/*.png` (36 parts) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Ammi, Gol Roti reactions |
| [ ] | `art/elders/chacha/*.png` (34 parts) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Chacha |
| [ ] | `art/elders/dadi-split.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Both offered, kabab split |
| [ ] | `art/elders/dadi-grab-grabber.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: One grabbed, shown to the grabber |
| [ ] | `art/elders/dadi-grab-victim.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: One grabbed, shown to the one who offered |
| [ ] | `art/elders/dadi-fell.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Both grabbed, kabab fell, stain |
| [ ] | `art/elders/dadi-welcome.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Guest sits down |
| [ ] | `art/elders/dadi-empty-seat.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Nobody sits opposite yet |
| [ ] | `art/elders/dadi-offline.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Opposite guest is away/offline |
| [ ] | `art/elders/dadi-roti-puffed.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Gol Roti, good roti |
| [ ] | `art/elders/dadi-roti-cloud.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Gol Roti, cloud-shaped roti |
| [ ] | `art/elders/dadi-roti-burnt.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Gol Roti, burnt roti |
| [ ] | `art/elders/dadi-board-top.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Leaderboard, guest near the top |
| [ ] | `art/elders/dadi-board-bottom.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Leaderboard, guest near the bottom |
| [ ] | `art/elders/dadi-idle.webp` | 1024x1024 | 512x512 | WebP-a | Dadi: Default when no event |
| [ ] | `art/elders/ammi-split.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Both offered, kabab split |
| [ ] | `art/elders/ammi-grab-grabber.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: One grabbed, shown to the grabber |
| [ ] | `art/elders/ammi-grab-victim.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: One grabbed, shown to the one who offered |
| [ ] | `art/elders/ammi-fell.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Both grabbed, kabab fell, stain |
| [ ] | `art/elders/ammi-welcome.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Guest sits down |
| [ ] | `art/elders/ammi-empty-seat.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Nobody sits opposite yet |
| [ ] | `art/elders/ammi-offline.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Opposite guest is away/offline |
| [ ] | `art/elders/ammi-roti-puffed.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Gol Roti, good roti |
| [ ] | `art/elders/ammi-roti-cloud.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Gol Roti, cloud-shaped roti |
| [ ] | `art/elders/ammi-roti-burnt.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Gol Roti, burnt roti |
| [ ] | `art/elders/ammi-board-top.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Leaderboard, guest near the top |
| [ ] | `art/elders/ammi-board-bottom.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Leaderboard, guest near the bottom |
| [ ] | `art/elders/ammi-idle.webp` | 1024x1024 | 512x512 | WebP-a | Ammi: Default when no event |
| [ ] | `art/elders/chacha-split.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Both offered, kabab split |
| [ ] | `art/elders/chacha-grab-grabber.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: One grabbed, shown to the grabber |
| [ ] | `art/elders/chacha-grab-victim.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: One grabbed, shown to the one who offered |
| [ ] | `art/elders/chacha-fell.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Both grabbed, kabab fell, stain |
| [ ] | `art/elders/chacha-welcome.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Guest sits down |
| [ ] | `art/elders/chacha-empty-seat.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Nobody sits opposite yet |
| [ ] | `art/elders/chacha-offline.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Opposite guest is away/offline |
| [ ] | `art/elders/chacha-roti-puffed.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Gol Roti, good roti |
| [ ] | `art/elders/chacha-roti-cloud.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Gol Roti, cloud-shaped roti |
| [ ] | `art/elders/chacha-roti-burnt.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Gol Roti, burnt roti |
| [ ] | `art/elders/chacha-board-top.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Leaderboard, guest near the top |
| [ ] | `art/elders/chacha-board-bottom.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Leaderboard, guest near the bottom |
| [ ] | `art/elders/chacha-idle.webp` | 1024x1024 | 512x512 | WebP-a | Chacha: Default when no event |

### 0.2 Guests (section 3)

Each guest folder holds the same 26 parts (list in 3.2). Gen: three 1024x1536 sheets per guest; final export sizes in 3.2.

| Done | Folder | Who | Format | Used where |
|---|---|---|---|---|
| [ ] | `art/guests/g00/` | Young man, white shalwar kameez, black waistcoat, pakol | PNG-a | Seated guest at the cloth edge |
| [ ] | `art/guests/g01/` | Old man, grey kameez, brown chador, grey pakol | PNG-a | Seated guest |
| [ ] | `art/guests/g02/` | Young woman, mustard kameez, teal dupatta | PNG-a | Seated guest |
| [ ] | `art/guests/g03/` | Aunty, maroon kameez, cream chador, glasses | PNG-a | Seated guest |
| [ ] | `art/guests/g04/` | Teen boy, blue kameez, sneakers | PNG-a | Seated guest |
| [ ] | `art/guests/g05/` | Teen girl, pink kameez, braid | PNG-a | Seated guest |
| [ ] | `art/guests/g06/` | Man 40s, sky-blue kameez, navy waistcoat, moustache | PNG-a | Seated guest |
| [ ] | `art/guests/g07/` | Woman 40s, green kameez, black dupatta, bangles | PNG-a | Seated guest |
| [ ] | `art/guests/g08/` | Young man, puffer jacket over shalwar kameez | PNG-a | Seated guest |
| [ ] | `art/guests/g09/` | Student woman, white kameez, blue dupatta, glasses | PNG-a | Seated guest |
| [ ] | `art/guests/g10/` | Foreign traveller, borrowed shalwar kameez, big pakol | PNG-a | Seated guest (guests from outside Pakistan) |
| [ ] | `art/guests/g11/` | Man 30s, black shalwar kameez, sunglasses on head | PNG-a | Seated guest |

### 0.3 Table pieces (section 4)

| Done | File | Gen | Final | Format | Used where |
|---|---|---|---|---|---|
| [ ] | `art/table/cloth-tile.webp` | 1024x1024 | 512x512 | WebP (opaque), seamless | Background of the whole table, repeated |
| [ ] | `art/table/border-strip.webp` | 1536x256 | 1024x128 | WebP (opaque), seamless left-right | Along both long edges (flip for the other edge) |
| [ ] | `art/table/plate.webp` | 1024x1024 | 256x256 | WebP-a | Empty dish plate (dish loading, custom emoji dish) |
| [ ] | `art/table/kabab-plate.webp` | 1024x1024 | 256x256 | WebP-a | Shared plate between two facing guests |
| [ ] | `art/table/steel-bowl.webp` | 1024x1024 | 256x256 | WebP-a | Upside-down bowl hiding the kabab |
| [ ] | `art/table/chai-cup.webp` | 1024x1024 | 128x128 | WebP-a | Decoration beside some guests |
| [ ] | `art/table/qehwa-cup.webp` | 1024x1024 | 128x128 | WebP-a | Decoration beside some guests |
| [ ] | `art/table/kabab-whole.webp` | 1024x1024 | 192x192 | WebP-a | The last chapli kabab |
| [ ] | `art/table/kabab-half-a.webp` | 1024x1024 | 192x192 | WebP-a | Split result, left half |
| [ ] | `art/table/kabab-half-b.webp` | 1024x1024 | 192x192 | WebP-a | Split result, right half |
| [ ] | `art/table/kabab-fallen.webp` | 1024x1024 | 192x192 | WebP-a | Kabab after the double grab |
| [ ] | `art/table/stain-1.webp` | 1024x1024 | 256x256 | WebP-a | Permanent grease stain, variant 1 |
| [ ] | `art/table/stain-2.webp` | 1024x1024 | 256x256 | WebP-a | Grease stain, variant 2 |
| [ ] | `art/table/stain-3.webp` | 1024x1024 | 256x256 | WebP-a | Grease stain, variant 3 |
| [ ] | `art/table/crumbs.webp` | 1024x1024 | 128x128 | WebP-a | Crumb cluster near plates |
| [ ] | `art/table/crumbs-sheet.webp` | 1536x256 | 384x64 (6 x 64) | WebP-a | Single crumbs for particle bursts |

### 0.4 Gol Roti (section 5)

| Done | File | Gen | Final | Format | Used where |
|---|---|---|---|---|---|
| [ ] | `art/roti/tawa.webp` | 1024x1024 | 768x768 | WebP-a | Gol Roti board |
| [ ] | `art/roti/dough-ball.webp` | 1024x1024 | 256x256 | WebP-a | Before drawing |
| [ ] | `art/roti/dough-flat.webp` | 1024x1024 | 640x640 | WebP-a | Drawing surface |
| [ ] | `art/roti/roti-cooked.webp` | 1024x1024 | 512x512 | WebP-a | Cooked flat (masked to the drawn shape) |
| [ ] | `art/roti/roti-puffed.webp` | 1024x1024 | 512x512 | WebP-a | Good result |
| [ ] | `art/roti/roti-cloud.webp` | 1024x1024 | 512x512 | WebP-a | Bad result, lumpy |
| [ ] | `art/roti/roti-burnt.webp` | 1024x1024 | 512x512 | WebP-a | Bad result, burnt |
| [ ] | `art/roti/flour-dust.webp` | 1024x1024 | 512x512 | WebP-a | Overlay on dough and tawa |
| [ ] | `art/roti/smoke-sheet.webp` | 1536x384 | 768x192 (6 x 128x192) | WebP-a | Burning smoke |
| [ ] | Ammi reactions | - | - | - | Use `art/elders/ammi-roti-*.webp` and the Ammi rig |

### 0.5 Poster, boards, icons, link preview (section 6)

| Done | File | Gen | Final | Format | Used where |
|---|---|---|---|---|---|
| [ ] | `art/poster/poster-portrait.webp` | 1024x1536 (or 9:16) | 1080x1920 | WebP (opaque) | Main page on phones |
| [ ] | `art/poster/poster-landscape.webp` | 1536x1024 (or 16:9) | 1920x1080 | WebP (opaque) | Main page on wide screens |
| [ ] | `art/board/points-header.webp` | 1536x1024 | 1080x360 | WebP (opaque) | Points board header |
| [ ] | `art/board/host-header.webp` | 1536x1024 | 1080x360 | WebP (opaque) | Best host board header |
| [ ] | `art/board/roti-header.webp` | 1536x1024 | 1080x360 | WebP (opaque) | Roundest roti board header |
| [ ] | `art/icon/icon-1024.png` | 1024x1024 | 1024x1024 | PNG (opaque) | Master icon, store listings |
| [ ] | `art/icon/icon-512.png` | from 1024 | 512x512 | PNG (opaque) | Web app manifest |
| [ ] | `art/icon/icon-192.png` | from 1024 | 192x192 | PNG (opaque) | Web app manifest |
| [ ] | `art/icon/icon-maskable-512.png` | from 1024 | 512x512 | PNG (opaque, 80% safe zone) | Manifest `purpose: maskable` |
| [ ] | `art/icon/apple-touch-icon.png` | from 1024 | 180x180 | PNG (opaque) | iPhone home screen |
| [ ] | `art/icon/favicon-64.png` | 1024x1024 | 64x64 | PNG-a | Browser tab (hi-dpi) |
| [ ] | `art/icon/favicon-32.png` | from 64 | 32x32 | PNG-a | Browser tab |
| [ ] | `art/icon/favicon.svg` | trace of favicon | vector | SVG | Browser tab (replaces the current `public/favicon.svg`) |
| [ ] | `art/og/og-image.jpg` | 1536x1024 | 1200x630 | JPG q85 (no text) | Link preview (Open Graph / Twitter card) |

### 0.6 Extras (section 7)

| Done | File | Gen | Final | Format | Used where |
|---|---|---|---|---|---|
| [ ] | `art/extra/cushion-empty.webp` | 1024x1024 | 256x192 | WebP-a | Empty seat |
| [ ] | `art/extra/cushion-share.webp` | 1024x1024 | 256x192 | WebP-a | Empty seat opposite you ("come and sit opposite me") |
| [ ] | `art/extra/profile-header.webp` | 1536x1024 | 1080x400 | WebP (opaque) | Profile page header |
| [ ] | `art/extra/cloth-end.webp` | 1024x1536 | 256x1024 | WebP-a | Start and end of the table (flip for the end) |
| [ ] | `art/extra/dust-puff-sheet.webp` | 1536x256 | 768x128 (6 x 128) | WebP-a | Sitting down |
| [ ] | `art/extra/steam-sheet.webp` | 1536x640 | 384x160 (4 x 96x160) | WebP-a | Steam over hot dishes and chai |
| [ ] | `art/extra/sparkle-sheet.webp` | 1536x256 | 576x96 (6 x 96) | WebP-a | Perfect roti, offers, top of board |
| [ ] | `art/extra/fly-sheet.webp` (optional) | 1024x256 | 192x48 (4 x 48) | WebP-a | A fly visits old grease stains |
| [ ] | `art/extra/stamp-ring.webp` (optional) | 1024x1024 | 256x256 | WebP-a | Chai-cup ring stain, decoration |

### 0.7 Dishes (section 8): 100 files, gen 1024x1024, final 256x256 WebP-a, shown on the guest's plate and in the dish picker

| Done | File | Category |
|---|---|---|
| [ ] | `art/dish/chapli-kabab.webp` | Meat |
| [ ] | `art/dish/mutton-karahi.webp` | Meat |
| [ ] | `art/dish/mutton-tikka.webp` | Meat |
| [ ] | `art/dish/patta-tikka.webp` | Meat |
| [ ] | `art/dish/dum-pukht.webp` | Meat |
| [ ] | `art/dish/rosh.webp` | Meat |
| [ ] | `art/dish/white-gosht.webp` | Meat |
| [ ] | `art/dish/painda.webp` | Meat |
| [ ] | `art/dish/siri-paye.webp` | Meat |
| [ ] | `art/dish/tawa-fish.webp` | Meat |
| [ ] | `art/dish/chicken-karahi.webp` | Meat |
| [ ] | `art/dish/chicken-tikka.webp` | Meat |
| [ ] | `art/dish/shami-kabab.webp` | Meat |
| [ ] | `art/dish/seekh-kabab.webp` | Meat |
| [ ] | `art/dish/qeema.webp` | Meat |
| [ ] | `art/dish/nihari.webp` | Meat |
| [ ] | `art/dish/haleem.webp` | Meat |
| [ ] | `art/dish/chicken-korma.webp` | Meat |
| [ ] | `art/dish/mutton-korma.webp` | Meat |
| [ ] | `art/dish/aloo-gosht.webp` | Meat |
| [ ] | `art/dish/palak-gosht.webp` | Meat |
| [ ] | `art/dish/chicken-jalfrezi.webp` | Meat |
| [ ] | `art/dish/chicken-malai-boti.webp` | Meat |
| [ ] | `art/dish/reshmi-kabab.webp` | Meat |
| [ ] | `art/dish/bihari-kabab.webp` | Meat |
| [ ] | `art/dish/sajji.webp` | Meat |
| [ ] | `art/dish/maghaz.webp` | Meat |
| [ ] | `art/dish/kaleji.webp` | Meat |
| [ ] | `art/dish/kofta-curry.webp` | Meat |
| [ ] | `art/dish/kabuli-pulao.webp` | Rice |
| [ ] | `art/dish/bannu-pulao.webp` | Rice |
| [ ] | `art/dish/chana-mewa-pulao.webp` | Rice |
| [ ] | `art/dish/mota-chawal.webp` | Rice |
| [ ] | `art/dish/chicken-pulao.webp` | Rice |
| [ ] | `art/dish/mutton-pulao.webp` | Rice |
| [ ] | `art/dish/biryani.webp` | Rice |
| [ ] | `art/dish/daal-chawal.webp` | Rice |
| [ ] | `art/dish/naan.webp` | Bread |
| [ ] | `art/dish/roghni-naan.webp` | Bread |
| [ ] | `art/dish/pateeri-roti.webp` | Bread |
| [ ] | `art/dish/paratha.webp` | Bread |
| [ ] | `art/dish/aloo-paratha.webp` | Bread |
| [ ] | `art/dish/makki-roti.webp` | Bread |
| [ ] | `art/dish/halwa-puri.webp` | Bread |
| [ ] | `art/dish/mantu.webp` | Snack |
| [ ] | `art/dish/kachalu-chaat.webp` | Snack |
| [ ] | `art/dish/lobia.webp` | Snack |
| [ ] | `art/dish/chana-chaat.webp` | Snack |
| [ ] | `art/dish/fruit-chaat.webp` | Snack |
| [ ] | `art/dish/samosa.webp` | Snack |
| [ ] | `art/dish/pakora.webp` | Snack |
| [ ] | `art/dish/gol-gappay.webp` | Snack |
| [ ] | `art/dish/dahi-bhalla.webp` | Snack |
| [ ] | `art/dish/afghani-burger.webp` | Fast food |
| [ ] | `art/dish/anday-wala-burger.webp` | Fast food |
| [ ] | `art/dish/bun-kabab.webp` | Fast food |
| [ ] | `art/dish/zinger-burger.webp` | Fast food |
| [ ] | `art/dish/pizza.webp` | Fast food |
| [ ] | `art/dish/pasta.webp` | Fast food |
| [ ] | `art/dish/broast.webp` | Fast food |
| [ ] | `art/dish/fried-chicken-wings.webp` | Fast food |
| [ ] | `art/dish/nuggets.webp` | Fast food |
| [ ] | `art/dish/shawarma.webp` | Fast food |
| [ ] | `art/dish/roll-paratha.webp` | Fast food |
| [ ] | `art/dish/chicken-sandwich.webp` | Fast food |
| [ ] | `art/dish/fries.webp` | Fast food |
| [ ] | `art/dish/kulfi-falooda.webp` | Sweet |
| [ ] | `art/dish/peshawari-ice-cream.webp` | Sweet |
| [ ] | `art/dish/thuthi-kheer.webp` | Sweet |
| [ ] | `art/dish/doodh-jalebi.webp` | Sweet |
| [ ] | `art/dish/rajjar-methai.webp` | Sweet |
| [ ] | `art/dish/mardani-pera.webp` | Sweet |
| [ ] | `art/dish/ghunzakhe.webp` | Sweet |
| [ ] | `art/dish/gajar-halwa.webp` | Sweet |
| [ ] | `art/dish/sheer-khurma.webp` | Sweet |
| [ ] | `art/dish/zarda.webp` | Sweet |
| [ ] | `art/dish/barfi.webp` | Sweet |
| [ ] | `art/dish/jalebi.webp` | Sweet |
| [ ] | `art/dish/sohan-halwa.webp` | Sweet |
| [ ] | `art/dish/gulab-jamun.webp` | Sweet |
| [ ] | `art/dish/ras-malai.webp` | Sweet |
| [ ] | `art/dish/rabri.webp` | Sweet |
| [ ] | `art/dish/suji-halwa.webp` | Sweet |
| [ ] | `art/dish/custard.webp` | Sweet |
| [ ] | `art/dish/qehwa.webp` | Drink |
| [ ] | `art/dish/sheer-chai.webp` | Drink |
| [ ] | `art/dish/chai.webp` | Drink |
| [ ] | `art/dish/lassi.webp` | Drink |
| [ ] | `art/dish/cold-drink.webp` | Drink |
| [ ] | `art/dish/rooh-afza.webp` | Drink |
| [ ] | `art/dish/mint-margarita.webp` | Drink |
| [ ] | `art/dish/daal-mash.webp` | Vegetable and daal |
| [ ] | `art/dish/daal-chana.webp` | Vegetable and daal |
| [ ] | `art/dish/mix-sabzi.webp` | Vegetable and daal |
| [ ] | `art/dish/aloo-palak.webp` | Vegetable and daal |
| [ ] | `art/dish/bhindi.webp` | Vegetable and daal |
| [ ] | `art/dish/saag.webp` | Vegetable and daal |
| [ ] | `art/dish/karela.webp` | Vegetable and daal |
| [ ] | `art/dish/aloo-gobi.webp` | Vegetable and daal |
| [ ] | `art/dish/kari-pakora.webp` | Vegetable and daal |

---

## 1. Style guide

### 1.1 One world, three looks

| Group | Look | Camera |
|---|---|---|
| Table items (dishes, cloth, plates, bowl, kabab, stains, tawa, roti) | Realistic, high-detail food-photography look, rich textures | Exactly top-down (90°, no perspective tilt, like a long lens straight above) |
| Characters (guests, elders) | Illustrated-realistic: real proportions, painted skin and fabric texture, soft brush shading, clean edges, like a still from a high-end animated film | Front view from about 20° above eye level, full seated figure |
| Poster, board headers, link preview | Same illustrated-realistic characters in a realistic room, warm and funny | 3/4 high angle, wide |

### 1.2 Palette

| Name | Hex | Use |
|---|---|---|
| Cloth red | `#8E1B1F` | Dastarkhwan base, plate rim line |
| Cloth red dark | `#6A1216` | Print shadow, border base |
| Flower cream | `#F3E3C3` | Flower print, plate body `#F7F0E3` |
| Mustard | `#D9A441` | Flower centres, gold accents, roti |
| Leaf green | `#3E6B48` | Print leaves, chillies, coriander |
| Indigo | `#2B3A67` | Border accent |
| Border black | `#1E1414` | Border outlines |
| Steel | `#B8BEC4` / `#7D848B` | Bowl, cups, karahi highlights / shade |
| Grease | `#5A3A12` at 35-55% opacity | Stains |
| Tawa black | `#2A2522` | Tawa |
| Dough | `#EAD9B8` | Raw dough |
| Roti gold | `#D8A15A`, spots `#8A5427` | Cooked roti |
| Burnt | `#3A2416` | Burnt roti |
| Skin range | `#8D5A3B`, `#B07A55`, `#C98F6B`, `#E0B48E`, `#F1CFAE` | Characters (vary by guest) |
| UI cream (code) | `#FFF6E5` | Text panels drawn in code |

### 1.3 Light

Soft warm daylight (about 5200 K) from the upper left at about 45°. Shadows are soft and fall to the lower right. No hard flash, no dark vignettes, no coloured gels.

### 1.4 Shadows and transparency (important)

- Every cut-out asset ships with **no cast shadow baked in**. The code adds one shared shadow so every item matches: `filter: drop-shadow(4px 6px 6px rgba(60, 20, 10, .35))` for table items, `drop-shadow(2px 4px 4px rgba(60, 20, 10, .3))` for characters. Shading inside the object (food texture, folds) stays in the picture.
- **Models with real transparency** (OpenAI `gpt-image-1` / `gpt-image-1.5`): send `background: "transparent"` and `output_format: "png"`; the prompts already say "fully transparent background".
- **Models without transparency** (Midjourney, Flux, Imagen, Ideogram): replace "fully transparent background" with "plain flat solid magenta #FF00FF background", or "plain flat solid cyan #00B3FF background" for pink or red items (Rooh Afza, falooda, gulab jamun, kulfi, gajar halwa, rabri, the cloth-red objects). Then remove it with `rembg`, Photoshop/Photopea "Remove background", or remove.bg, and check the edges at 200%.
- Trim, then pad to a square so the item fills about 90% of the canvas, centred.

### 1.5 Export (keep it phone-light)

```bash
# dish or table item: 1024 PNG with alpha -> 256 WebP with alpha
cwebp -q 82 -alpha_q 90 -resize 256 256 in.png -o out.webp
# opaque picture (poster, cloth): 
cwebp -q 80 -resize 1080 1920 in.png -o out.webp
# character parts: resize, then shrink PNG
magick in.png -resize 50% out.png && pngquant --quality 70-90 --ext .png --force out.png
```

Targets: dish 10-25 KB, character part 2-15 KB, poster under 300 KB, cloth tile under 80 KB.

### 1.6 Keeping the set consistent

1. Generate the **reference images first**: `kabab-plate.webp`, `chapli-kabab.webp`, `g00` reference, `dadi-idle.webp`. Keep the best one of each and pass it as an image reference (OpenAI `images.edit` with the reference, Midjourney `--sref`/`--cref`, Flux Redux/IP-Adapter) for every later picture of the same group.
2. Keep the style sentence in every prompt word for word (it is repeated inside each prompt below).
3. Same seed per group where the tool allows it.
4. Characters: generate the full reference first, then the parts sheet and the expression sheet with the reference attached, then cut the parts in Photopea (see 3.1).
5. Check every picture at the size it will be shown (dishes at about 70 px, characters at about 110 px wide). If it does not read at that size, regenerate rather than fix.
6. Reject: text or letters anywhere, cutlery in odd places, extra fingers, plates seen at an angle, food spilling outside the plate.

### 1.7 Tone (for characters, elders, poster, boards)

The whole app is sarcastic Peshawari family teasing: elders who are dramatic, guests who pretend to be generous, hosts who never stop serving. It teases behaviour (grabbing, burning roti, being late), never people. **Never** about religion, politics, looks, body size, skin colour, or marriage. No weapons; Ammi's chappal is only raised, never thrown. Everyone is warm underneath the sarcasm.

### 1.8 Shared negative prompt (add to every item; item-specific extras are given with each prompt)

`text, letters, words, watermark, logo, signature, frame, border, cutlery unless named, hands unless named, extra fingers, deformed, blurry, low resolution, oversaturated, harsh flash, dark vignette, perspective tilt, cast shadow, busy background`
