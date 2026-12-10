# DastarKhwan: art prompts and animation specs

Every picture the app needs, with its file name, sizes, where it is used and a complete prompt you can copy-paste on its own. Animation frame tables are at the end.

Stage status: complete (all four stages written).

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
| [ ] | `art/elders/dadi/*.png` (31 parts, see 2.2) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Dadi in the comment bubble |
| [ ] | `art/elders/ammi/*.png` (31 parts) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Ammi, Gol Roti reactions |
| [ ] | `art/elders/chacha/*.png` (31 parts) | 1024x1536 sheets | see 2.2 | PNG-a | Live talking Chacha |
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
| [ ] | `art/roti/speech-cloud.webp` | 1536x1024 | 440x300 | WebP-a | Ammi's speech cloud, right of Ammi on Gol Roti |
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
| [ ] | `art/roti/smoke-wisp.webp` | 1024x1536 | 128x192 | WebP-a | Burning smoke (moved and faded in code) |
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
| [ ] | `art/extra/dust-puff.webp` | 1536x1024 | 256x128 | WebP-a | Sitting down (scaled and faded in code) |
| [ ] | `art/extra/steam-wisp.webp` | 1024x1536 | 96x160 | WebP-a | Steam over hot dishes and chai (moved in code) |
| [ ] | `art/extra/sparkle.webp` | 1024x1024 | 96x96 | WebP-a | Perfect roti, offers, top of board (scaled in code) |
| [ ] | `art/extra/fly.webp` (optional) | 1024x1024 | 48x48 | WebP-a | A fly visits old grease stains (moved in code) |
| [ ] | `art/extra/chai-ring.webp` (optional) | 1024x1024 | 256x256 | WebP-a | Chai-cup ring stain, decoration |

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

---

## 2. Elders: Dadi, Ammi, Chacha

Each elder has (a) a **rig** for the live talking animation and (b) **13 full situation pictures**, shown beside their line when that situation happens (pick one elder per event). Situation pictures: gen 1024x1024, final 512x512 WebP-a, about 30-50 KB each. Shown at about 160-200 px.

### 2.1 Rig standard (shared by guests and elders)

All coordinates are **pixels on the exported part** (export = 50% of the 2x master you cut from). Rotation: positive = clockwise (CSS `rotate()`), around the part's pivot. "L" = the arm on the **screen-left**, "R" = screen-right.

Assembled figure canvas: **256 x 384**. Root (hip centre) at **(128, 280)**. Set each part's CSS `transform-origin` to its pivot and place the pivot on the anchor.

| Part file | Canvas (w x h) | Pivot on part | Attaches to (anchor) |
|---|---|---|---|
| `legs.png` (seated, cross-legged, incl. feet/chappals) | 256 x 100 | (128, 15) | root (128, 280) on the figure canvas |
| `torso.png` (neck to hips, incl. dupatta/chador on shoulders) | 160 x 150 | (80, 142) | root (128, 280) |
| `head.png` (incl. hair, cap, dupatta on head; neutral face painted in) | 128 x 144 | (64, 134) neck base | torso neck (80, 12) |
| `upper-arm-l.png` / `upper-arm-r.png` | 48 x 88 | (24, 12) shoulder | torso shoulder L (26, 32) / R (134, 32) |
| `forearm-l-<pose>.png` / `forearm-r-<pose>.png` (forearm + hand) | 56 x 100 | (28, 10) elbow | upper arm elbow (24, 78); hand centre is (28, 84) |
| `eyes-<state>.png` (both eyes + small skin patch) | 64 x 20 | (32, 10) | head (64, 75) |
| `brows-<state>.png` (both brows) | 72 x 16 | (36, 8) | head (64, 60) |
| `mouth-<state>.png` (mouth + small skin patch) | 36 x 24 | (18, 12) | head (64, 103) |
| `head-back.png` (guests only) | 128 x 144 | (64, 134) | torso-back neck (80, 12) |
| `torso-back.png` (guests only) | 160 x 150 | (80, 142) | root (128, 280) |
| `legs-back.png` (guests only; knees peeking out at the sides) | 256 x 100 | (128, 15) | root (128, 280) |

Draw order, front view (back to front): legs, torso, upper-arm-l, upper-arm-r, forearm-l, forearm-r, head, eyes, brows, mouth.
Draw order, back view: legs-back, forearm-l, forearm-r, upper-arm-l, upper-arm-r, torso-back, head-back.

Rest pose: upper-arm-l +12°, forearm-l −30°, upper-arm-r −12°, forearm-r +30° (hands rest on the knees).

Cutting tips:
- Every limb gets a **rounded overlap of about 8 px past its pivot** (shoulder ball, elbow ball) so rotation never opens a gap. Paint the hidden part of the torso under the shoulders too.
- Face overlays carry a small patch of the same skin tone so they cover the neutral face painted on the head. The head still looks right with no overlays.
- Which row uses which view: the row along the **top** edge faces down the screen (front view). The row along the **bottom** edge faces up the screen, so those guests show their **back view** (`*-back.png`, no face parts). See the note in the report if you prefer everyone facing front.

How to make the parts (works with any image model):
1. Generate prompt **A (reference)**. Pick the best.
2. Generate prompts **B (parts sheet)**, **C (face sheet)** and, for guests, **D (back view)** with the reference image attached as a character reference.
3. In Photopea, cut the parts from A (and B for the extra hand poses), fix joints, place each part on its canvas at 2x size with the pivot at the listed point x 2, export, then halve and `pngquant`.

### 2.2 Elder part list (31 files per elder, folder `public/art/elders/<elder>/`)

Elders use the same rig (front view only; no back view).

| Part | Files |
|---|---|
| Body (all three) | `head.png`, `torso.png`, `legs.png`, `upper-arm-l.png`, `upper-arm-r.png` |
| Forearms (all three) | `forearm-l-rest.png`, `forearm-r-rest.png`, `forearm-l-forehead.png` (back of hand on forehead), `forearm-r-finger.png` (index finger up, lecturing), `forearm-r-palm.png` (palm up, "see?"), `forearm-l-hip.png` (fist on hip/knee) |
| Eyes (all three) | `eyes-open.png`, `eyes-half.png`, `eyes-closed.png`, `eyes-side.png` (side-eye), `eyes-narrow.png`, `eyes-up.png` (rolled up) |
| Brows (all three) | `brows-neutral.png`, `brows-raised.png`, `brows-angry.png`, `brows-sad.png` |
| Mouths (all three) | `mouth-neutral.png`, `mouth-smile.png`, `mouth-open.png`, `mouth-small.png` (half-open, for talking), `mouth-shocked.png`, `mouth-frown.png`, `mouth-smirk.png`, `mouth-wail.png` (wide, dramatic) |
| Dadi only | `stick.png` (walking stick, 24 x 180, pivot (12, 170), stands at figure (40, 330)), `forearm-r-chador.png` (dabbing eyes with chador corner) |
| Ammi only | `forearm-r-chappal.png` (gripping the chappal), `chappal.png` (prop, 40 x 72, pivot (20, 60) at the grip; anchors to the hand centre (28, 84) of `forearm-r-chappal`) |
| Chacha only | `glasses.png` (64 x 20, pivot (32, 10), anchors to head (64, 82): slides down the nose when smug), `forearm-l-watch.png` (tapping wristwatch) |

### 2.3 Elder expression sets (combinations of parts; rotations are around each part's pivot)

| Expression | Eyes | Brows | Mouth | Arms | Head / torso |
|---|---|---|---|---|---|
| Idle | open (blinks) | neutral | neutral | rest / rest | head 0°, breathing |
| Dramatic despair (mostly Dadi) | closed | sad | wail | `forearm-l-forehead` with upper-arm-l −95°; R rest | head −10°, torso −4° (leans back), torso y −2 |
| Disappointed | half | sad | frown | rest; R `palm` with upper-arm-r −20° | head +8° (tilt), slow shake ±3° |
| Sharp / angry (mostly Ammi) | narrow | angry | open | Ammi: `forearm-r-chappal`, upper-arm-r −70°, forearm +40°; others `finger` | head −3°, torso +3° (leans in) |
| Smug | side | raised | smirk | `forearm-l-hip`, upper-arm-l +25°; R rest | head +5°, Chacha `glasses` y +3 |
| Lecturing finger (mostly Chacha) | open, then closed on long words | raised | cycles small/open/neutral | `forearm-r-finger`, upper-arm-r −60°, forearm +70° (finger up beside face) | head ±2° nods |
| Proud (top of board, good roti) | closed | raised | smile | both rest | head +4°, torso y −2 |

### 2.4 Elder rig prompts

(Dadi first; the Ammi and Chacha rig prompts sit just before their situation pictures.)

#### Dadi: A, reference
- File: `public/art/elders/dadi/_reference.png (working file, not shipped)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for cutting the rig parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick, sitting cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, neutral calm face with eyes open and mouth closed, personality: dramatic, nostalgic, disappointed in the modern world. Centred, the whole figure fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Dadi: B, parts sheet
- File: `public/art/elders/dadi/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into the parts in 2.2, PNG-a
- Used: Extra arm poses and props

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the upper arms alone; forearms with hands in these poses: resting on a knee, back of the hand on the forehead, index finger raised to lecture, palm up as if saying 'see?', fist on hip; dabbing eyes with a chador corner; the wooden walking stick alone. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Dadi: C, face sheet
- File: `public/art/elders/dadi/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Same face as the reference, front view. Isolated features in a grid, each on a small patch of her or his own skin tone, all at the same scale: pairs of eyes open, half-closed, closed, side-eye glance, narrowed, rolled up; pairs of eyebrows neutral, raised, angry, sad; mouths neutral, smile, open talking, half-open, shocked 'O', frown, one-sided smirk, wide dramatic wail. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 2.5 Dadi: situation pictures

#### Dadi: Both offered, kabab split
- File: `public/art/elders/dadi-split.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both offered, kabab split (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Both guests shared the last kabab. Dadi beams with both hands clasped over her heart, eyes misty with pride behind her glasses, as if this is the first good manners she has seen since 1985; a small half of a chapli kabab sits on a saucer on her knee. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: One grabbed: grabber's side
- File: `public/art/elders/dadi-grab-grabber.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: grabber's side (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer grabbed the last kabab. Dadi peers at the viewer over the top of her round glasses with one eyebrow raised, slowly shaking her head, one finger tapping her cheek, a look that says 'in my day we gave the kabab to the guest'. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: One grabbed: victim's side
- File: `public/art/elders/dadi-grab-victim.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: victim's side (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer offered and someone else grabbed. Dadi leans toward the viewer with sad sympathetic eyebrows and a small kind smile, holding out a single piece of barfi on her palm as a consolation prize. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Both grabbed, kabab fell
- File: `public/art/elders/dadi-fell.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both grabbed, kabab fell (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Both guests grabbed and the kabab fell. Dadi in full theatrical despair: the back of one hand pressed to her forehead, eyes shut, mouth open in a silent wail, leaning back against her cushion as if about to faint, the corner of her chador fluttering; a chapli kabab lies on the floor beside her cushion next to a small grease mark. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Welcome, guest sits down
- File: `public/art/elders/dadi-welcome.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Welcome, guest sits down (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. A guest has just sat down. Dadi waves the viewer in with a big warm beckoning hand while patting the cushion beside her with the other, smiling, but already glancing at an imaginary clock as if to say 'you are late, the food went cold'. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Empty seat opposite
- File: `public/art/elders/dadi-empty-seat.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Empty seat opposite (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Nobody is sitting opposite yet. Dadi rests her chin on her hand and gazes at an empty floor cushion beside her with a long-suffering sigh face, a cup of chai going cold on its saucer, 'nobody visits old people anymore' energy. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Guest opposite is offline
- File: `public/art/elders/dadi-offline.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Guest opposite is offline (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The guest opposite is away. Dadi holds an old big-button mobile phone at arm's length and squints at its blank screen through her glasses, deeply unimpressed, as if this person has not called her since last winter. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Roti puffed
- File: `public/art/elders/dadi-roti-puffed.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti puffed (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer made a perfect round roti. Dadi, pleasantly surprised, holds a perfectly round golden puffed roti up to the light like a precious gem, eyebrows raised, mouth in a delighted little 'o'. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Roti cloud-shaped
- File: `public/art/elders/dadi-roti-cloud.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti cloud-shaped (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer made a lumpy cloud-shaped roti. Dadi holds a lumpy, cloud-shaped roti at arm's length, turning it sideways and tilting her head, trying to work out what shape it is supposed to be, amused squint. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Roti burnt
- File: `public/art/elders/dadi-roti-burnt.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti burnt (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer burnt the roti. Dadi wafts a wisp of smoke away with the corner of her chador, coughing politely into her fist, holding a charcoal-black roti between two fingers as far from herself as possible. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Leaderboard top
- File: `public/art/elders/dadi-board-top.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard top (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer is near the top of the leaderboard. Dadi claps slowly with a sly proud smile, but her eyes squint suspiciously at the viewer over her glasses as if checking whether they cheated. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Leaderboard bottom
- File: `public/art/elders/dadi-board-bottom.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard bottom (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. The viewer is near the bottom of the leaderboard. Dadi offers the viewer a very large glass of milk with both hands and a gentle pitying smile, as if milk is the cure for losing. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Dadi: Idle
- File: `public/art/elders/dadi-idle.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Idle (beside Dadi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Dadi, a small Pashtun grandmother in her late 70s with silver hair in a low bun under a soft white chador with a thin lace edge, big round gold-rimmed glasses, deep laugh lines, light-brown skin, wearing a plum kameez under a beige hand-knitted cardigan, with a wooden walking stick. Dadi sits calmly, sipping chai from a cup on a saucer, eyes sliding sideways over her glasses to watch the table, a faint unimpressed smile. Dadi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

### 2.6a Ammi: rig prompts

#### Ammi: A, reference
- File: `public/art/elders/ammi/_reference.png (working file, not shipped)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for cutting the rig parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach, sitting cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, neutral calm face with eyes open and mouth closed, personality: sharp, quick, always comparing you to someone else's child. Centred, the whole figure fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Ammi: B, parts sheet
- File: `public/art/elders/ammi/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into the parts in 2.2, PNG-a
- Used: Extra arm poses and props

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the upper arms alone; forearms with hands in these poses: resting on a knee, back of the hand on the forehead, index finger raised to lecture, palm up as if saying 'see?', fist on hip; gripping a blue-and-white rubber house chappal; the chappal alone. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Ammi: C, face sheet
- File: `public/art/elders/ammi/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Same face as the reference, front view. Isolated features in a grid, each on a small patch of her or his own skin tone, all at the same scale: pairs of eyes open, half-closed, closed, side-eye glance, narrowed, rolled up; pairs of eyebrows neutral, raised, angry, sad; mouths neutral, smile, open talking, half-open, shocked 'O', frown, one-sided smirk, wide dramatic wail. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 2.6b Ammi: situation pictures

#### Ammi: Both offered, kabab split
- File: `public/art/elders/ammi-split.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both offered, kabab split (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Both guests shared the last kabab. Ammi gives a rare approving nod, the chappal resting lowered on her knee, one eyebrow still raised as if to say 'finally, good manners, and you certainly did not learn them from your cousins'. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: One grabbed: grabber's side
- File: `public/art/elders/ammi-grab-grabber.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: grabber's side (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer grabbed the last kabab. Ammi raises the rubber chappal to shoulder height (held, not thrown), eyes narrowed, lips pressed, while her other hand holds up a phone toward the viewer showing a photo of a smiling neighbour's child politely offering a plate (no text on the screen). Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: One grabbed: victim's side
- File: `public/art/elders/ammi-grab-victim.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: victim's side (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer offered and someone else grabbed. Ammi is indignant on the viewer's behalf: chappal pointed off-frame to the right toward the culprit, her other arm protectively around a small plate, fierce 'who did this to my child' face. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Both grabbed, kabab fell
- File: `public/art/elders/ammi-fell.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both grabbed, kabab fell (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Both guests grabbed and the kabab fell. Ammi stares down at a fresh dark grease stain on a deep red printed cloth in front of her, one fist on her hip, chappal in the other hand, face of pure 'and who will wash this?', jaw set. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Welcome, guest sits down
- File: `public/art/elders/ammi-welcome.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Welcome, guest sits down (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. A guest has just sat down. Ammi looks the viewer up and down with one raised eyebrow, chappal tucked under her arm, while pushing a full plate of food toward them with one hand, 'sit, eat, and did you wash your hands?' face. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Empty seat opposite
- File: `public/art/elders/ammi-empty-seat.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Empty seat opposite (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Nobody is sitting opposite yet. Ammi taps the chappal rhythmically against her palm while glancing at a plain round wall clock with no numbers, foot tapping, impatient. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Guest opposite is offline
- File: `public/art/elders/ammi-offline.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Guest opposite is offline (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The guest opposite is away. Ammi holds a phone to her ear with an outraged face, listening to it ring with no answer, the chappal in her other hand. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Roti puffed
- File: `public/art/elders/ammi-roti-puffed.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti puffed (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer made a perfect round roti. Ammi gives grudging praise: one eyebrow raised, proud but trying not to show it, mouth open saying 'not bad, beta', 'not bad, for a first try' body language. Ammi sits cross-legged on a small deep red floor cushion, full figure, turned three-quarters toward the viewer's right (where her speech cloud will be placed in the app), MOUTH CLEARLY OPEN mid-sentence as if talking, one hand gesturing toward the right. No tawa, no roti and no plate in the picture: the app draws the pan separately above her. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Roti cloud-shaped
- File: `public/art/elders/ammi-roti-cloud.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti cloud-shaped (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer made a lumpy cloud-shaped roti. Ammi taunts with a flat deadpan stare and a sarcastic smirk, mouth open mid-taunt, the blue-and-white chappal resting on her knee. Ammi sits cross-legged on a small deep red floor cushion, full figure, turned three-quarters toward the viewer's right (where her speech cloud will be placed in the app), MOUTH CLEARLY OPEN mid-sentence as if talking, one hand gesturing toward the right. No tawa, no roti and no plate in the picture: the app draws the pan separately above her. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Roti burnt
- File: `public/art/elders/ammi-roti-burnt.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti burnt (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer burnt the roti. Ammi is dramatically outraged, eyes wide, mouth wide open mid-scold, chappal raised (never thrown) in her other hand, a little smoke wisp behind her. Ammi sits cross-legged on a small deep red floor cushion, full figure, turned three-quarters toward the viewer's right (where her speech cloud will be placed in the app), MOUTH CLEARLY OPEN mid-sentence as if talking, one hand gesturing toward the right. No tawa, no roti and no plate in the picture: the app draws the pan separately above her. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Speech cloud (Gol Roti, Ammi's comments)
- File: `public/art/roti/speech-cloud.webp`
- Generate: 1536x1024 | Final: 440x300, WebP-a (transparent)
- Used: Gol Roti screen, to the RIGHT of Ammi; the app writes her line inside it (max 80 characters, 4 lines)

```text
A single empty comic-style speech cloud, puffy cumulus-cloud outline made of 9 to 11 soft round bumps, warm cream white #FFFAF0 fill, thin soft warm-brown outline #3A2418 at 20% opacity, gentle inner shading on the lower bumps, a subtle soft drop shadow under it. Its tail is a trail of two small round puffs leading out of the LOWER-LEFT edge, getting smaller toward the bottom-left corner (pointing at a person sitting to the left of the cloud). The cloud body is a wide oval, about 3:2, with a large calm flat centre: the middle 70% width and 60% height must be plain, even cream with no bumps, texture or details, because text is placed there. Hand-painted, illustrated-realistic finish matching a warm Peshawari app set. Centred, the cloud fills 92% of the frame. Fully transparent background, no text, no letters.
```

Negative: `text, letters, words, scribbles, faces, characters, sky, background, blue, harsh outline, thick black outline, comic dots, tail on the right`

#### Ammi: Leaderboard top
- File: `public/art/elders/ammi-board-top.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard top (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer is near the top of the leaderboard. Ammi proudly holds her phone screen outward toward an unseen neighbour (the screen is a plain warm glow, no text), chin high, chappal on her hip, bragging 'that is MY child'. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Leaderboard bottom
- File: `public/art/elders/ammi-board-bottom.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard bottom (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. The viewer is near the bottom of the leaderboard. Ammi holds up her phone showing a photo of a beaming neighbour's child holding a shiny trophy (no text), one eyebrow raised at the viewer. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Ammi: Idle
- File: `public/art/elders/ammi-idle.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Idle (beside Ammi's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Ammi, a Peshawari mother in her late 40s with sharp dark eyes, dark hair in a neat bun, medium-brown skin, wearing a teal shalwar kameez with small embroidery at the neckline, a maroon dupatta over her shoulders and thin gold bangles, with a blue-and-white rubber house chappal always within reach. Ammi sits upright sipping chai, the chappal resting on her knee, sharp watchful eyes scanning the table for misbehaviour. Ammi sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

### 2.7a Chacha: rig prompts

#### Chacha: A, reference
- File: `public/art/elders/chacha/_reference.png (working file, not shipped)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for cutting the rig parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch, sitting cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, neutral calm face with eyes open and mouth closed, personality: loves giving lectures nobody asked for. Centred, the whole figure fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Chacha: B, parts sheet
- File: `public/art/elders/chacha/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into the parts in 2.2, PNG-a
- Used: Extra arm poses and props

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the upper arms alone; forearms with hands in these poses: resting on a knee, back of the hand on the forehead, index finger raised to lecture, palm up as if saying 'see?', fist on hip; tapping a wristwatch; the reading glasses alone. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Chacha: C, face sheet
- File: `public/art/elders/chacha/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Same face as the reference, front view. Isolated features in a grid, each on a small patch of her or his own skin tone, all at the same scale: pairs of eyes open, half-closed, closed, side-eye glance, narrowed, rolled up; pairs of eyebrows neutral, raised, angry, sad; mouths neutral, smile, open talking, half-open, shocked 'O', frown, one-sided smirk, wide dramatic wail. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 2.7b Chacha: situation pictures

#### Chacha: Both offered, kabab split
- File: `public/art/elders/chacha-split.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both offered, kabab split (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Both guests shared the last kabab. Chacha strokes his moustache, satisfied, lifting one finger as if about to begin a very long speech about the economics of sharing. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: One grabbed: grabber's side
- File: `public/art/elders/chacha-grab-grabber.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: grabber's side (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer grabbed the last kabab. Chacha raises his lecturing index finger high, eyes closed in self-importance, the other hand gripping his waistcoat lapel, mid-speech, a tiny cup of chai balanced on his knee. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: One grabbed: victim's side
- File: `public/art/elders/chacha-grab-victim.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: One grabbed: victim's side (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer offered and someone else grabbed. Chacha reaches out to pat the viewer's shoulder with a wise, solemn look, the other finger raised as if saying 'let this be a lesson in trust'. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Both grabbed, kabab fell
- File: `public/art/elders/chacha-fell.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Both grabbed, kabab fell (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Both guests grabbed and the kabab fell. Chacha points at a fresh grease stain on a deep red printed cloth with his pen like a teacher at a blackboard, eyebrows high, clearly explaining the physics of two people pulling one kabab. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Welcome, guest sits down
- File: `public/art/elders/chacha-welcome.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Welcome, guest sits down (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. A guest has just sat down. Chacha gestures grandly to a cushion, half rising from his seat, mouth already open to start a long story, while glancing at his wristwatch. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Empty seat opposite
- File: `public/art/elders/chacha-empty-seat.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Empty seat opposite (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Nobody is sitting opposite yet. Chacha is mid-lecture, hand gesturing earnestly at an empty floor cushion opposite him, completely unbothered that nobody is listening. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Guest opposite is offline
- File: `public/art/elders/chacha-offline.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Guest opposite is offline (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The guest opposite is away. Chacha taps his wristwatch and looks at the viewer over his reading glasses, unimpressed. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Roti puffed
- File: `public/art/elders/chacha-roti-puffed.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti puffed (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer made a perfect round roti. Chacha inspects a perfectly round golden puffed roti through a big magnifying glass, eyebrows raised, genuinely impressed for once. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Roti cloud-shaped
- File: `public/art/elders/chacha-roti-cloud.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti cloud-shaped (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer made a lumpy cloud-shaped roti. Chacha holds a lumpy cloud-shaped roti up against the sky like a cloud-spotter, pointing at it and explaining what shape it resembles, amused. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Roti burnt
- File: `public/art/elders/chacha-roti-burnt.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Roti burnt (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer burnt the roti. Chacha holds a charcoal-black roti up with steel tongs (chimta) as evidence, glasses pushed up, lecturing finger raised. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Leaderboard top
- File: `public/art/elders/chacha-board-top.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard top (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer is near the top of the leaderboard. Chacha claps politely but holds one finger up mid-clap, as if to say 'now do not let it go to your head'. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Leaderboard bottom
- File: `public/art/elders/chacha-board-bottom.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Leaderboard bottom (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. The viewer is near the bottom of the leaderboard. Chacha rolls up his sleeves, holding a pen and a small notebook with blank pages, ready to coach the viewer whether they want it or not. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

#### Chacha: Idle
- File: `public/art/elders/chacha-idle.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Idle (beside Chacha's line)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Chacha, a Pashtun uncle in his late 50s with a thick grey-black moustache, reading glasses perched on the tip of his nose, light-brown skin, wearing a brown wool pakol cap, a cream shalwar kameez under a dark brown waistcoat with a pen in the chest pocket, and a steel wristwatch. Chacha sits cross-legged holding a small cup of green qehwa, a bowl of dried fruit at his knee, glancing sideways at the table over his reading glasses. Chacha sits cross-legged on a small deep red floor cushion, full figure, front view from about 20° above eye level, expressive face and clear readable pose at small size. Tone: affectionate, sarcastic Peshawari family teasing, warm underneath, never mean. Centred, figure and props fill 90% of a square frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, religious symbols, weapons, throwing`

---

## 3. Guest characters 0-11

Guest index `i` (0-11) is picked per guest in code (for example `hash(guest_id) % 12`, with index 10 preferred for guests whose country is not Pakistan). Rig standard: section 2. Same scale and style as the elders.

### 3.1 How to make each guest

Per guest: A (reference), B (parts sheet), C (face sheet), D (back view). Cut parts as described in section 2 "How to make the parts". Keep the reference image attached for B, C and D.

### 3.2 Guest part list (26 files per guest, same names in every folder `public/art/guests/gNN/`)

| Part | Files |
|---|---|
| Body | `head.png`, `torso.png`, `legs.png`, `upper-arm-l.png`, `upper-arm-r.png` |
| Forearms + hands | `forearm-l-rest.png`, `forearm-r-rest.png`, `forearm-l-offer.png` (palm up, open), `forearm-r-offer.png`, `forearm-l-grab.png` (fingers curled, reaching), `forearm-r-grab.png`, `forearm-l-hold.png` (fingers under a plate rim), `forearm-r-hold.png` |
| Eyes | `eyes-open.png`, `eyes-half.png`, `eyes-closed.png` |
| Mouths | `mouth-neutral.png`, `mouth-smile.png`, `mouth-open.png` (talk), `mouth-shocked.png` |
| Brows | `brows-neutral.png`, `brows-raised.png`, `brows-angry.png` |
| Back view | `head-back.png`, `torso-back.png`, `legs-back.png` |

Sizes, pivots and anchors: the rig standard table in section 2. Final: PNG with alpha, pngquant'd. Shown at about 110 px wide on a phone.

### 3.3 Guest 0 (`g00`)

Who: a cheerful Pashtun man in his mid-20s with short black hair and a neat short beard, medium-brown skin, wearing a crisp white shalwar kameez, a black waistcoat, a brown wool pakol cap and brown Peshawari chappals.

#### Guest 0: A, reference
- File: `public/art/guests/g00/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a cheerful Pashtun man in his mid-20s with short black hair and a neat short beard, medium-brown skin, wearing a crisp white shalwar kameez, a black waistcoat, a brown wool pakol cap and brown Peshawari chappals, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 0: B, parts sheet
- File: `public/art/guests/g00/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a cheerful Pashtun man in his mid-20s with short black hair and a neat short beard, medium-brown skin, wearing a crisp white shalwar kameez, a black waistcoat, a brown wool pakol cap and brown Peshawari chappals. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 0: C, face sheet
- File: `public/art/guests/g00/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a cheerful Pashtun man in his mid-20s with short black hair and a neat short beard, medium-brown skin, wearing a crisp white shalwar kameez, a black waistcoat, a brown wool pakol cap and brown Peshawari chappals. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 0: D, back view
- File: `public/art/guests/g00/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a cheerful Pashtun man in his mid-20s with short black hair and a neat short beard, medium-brown skin, wearing a crisp white shalwar kameez, a black waistcoat, a brown wool pakol cap and brown Peshawari chappals, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.4 Guest 1 (`g01`)

Who: a dignified Pashtun man in his late 60s with a short trimmed grey beard and warm wrinkled eyes, light-brown skin, wearing a grey shalwar kameez, a brown wool chador shawl over one shoulder, a grey wool pakol cap and brown Peshawari chappals.

#### Guest 1: A, reference
- File: `public/art/guests/g01/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a dignified Pashtun man in his late 60s with a short trimmed grey beard and warm wrinkled eyes, light-brown skin, wearing a grey shalwar kameez, a brown wool chador shawl over one shoulder, a grey wool pakol cap and brown Peshawari chappals, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 1: B, parts sheet
- File: `public/art/guests/g01/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a dignified Pashtun man in his late 60s with a short trimmed grey beard and warm wrinkled eyes, light-brown skin, wearing a grey shalwar kameez, a brown wool chador shawl over one shoulder, a grey wool pakol cap and brown Peshawari chappals. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 1: C, face sheet
- File: `public/art/guests/g01/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a dignified Pashtun man in his late 60s with a short trimmed grey beard and warm wrinkled eyes, light-brown skin, wearing a grey shalwar kameez, a brown wool chador shawl over one shoulder, a grey wool pakol cap and brown Peshawari chappals. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 1: D, back view
- File: `public/art/guests/g01/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a dignified Pashtun man in his late 60s with a short trimmed grey beard and warm wrinkled eyes, light-brown skin, wearing a grey shalwar kameez, a brown wool chador shawl over one shoulder, a grey wool pakol cap and brown Peshawari chappals, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.5 Guest 2 (`g02`)

Who: a lively Pakistani woman in her mid-20s with long dark hair, wheat-brown skin, wearing a mustard-yellow shalwar kameez and a printed teal dupatta loosely over her head and one shoulder, small gold earrings.

#### Guest 2: A, reference
- File: `public/art/guests/g02/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a lively Pakistani woman in her mid-20s with long dark hair, wheat-brown skin, wearing a mustard-yellow shalwar kameez and a printed teal dupatta loosely over her head and one shoulder, small gold earrings, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 2: B, parts sheet
- File: `public/art/guests/g02/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a lively Pakistani woman in her mid-20s with long dark hair, wheat-brown skin, wearing a mustard-yellow shalwar kameez and a printed teal dupatta loosely over her head and one shoulder, small gold earrings. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 2: C, face sheet
- File: `public/art/guests/g02/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a lively Pakistani woman in her mid-20s with long dark hair, wheat-brown skin, wearing a mustard-yellow shalwar kameez and a printed teal dupatta loosely over her head and one shoulder, small gold earrings. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 2: D, back view
- File: `public/art/guests/g02/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a lively Pakistani woman in her mid-20s with long dark hair, wheat-brown skin, wearing a mustard-yellow shalwar kameez and a printed teal dupatta loosely over her head and one shoulder, small gold earrings, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.6 Guest 3 (`g03`)

Who: a warm Pakistani aunty in her mid-50s with greying hair under a cream chador wrapped around her head and shoulders, rectangular glasses, medium-brown skin, wearing a maroon kameez with a finely embroidered neckline.

#### Guest 3: A, reference
- File: `public/art/guests/g03/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a warm Pakistani aunty in her mid-50s with greying hair under a cream chador wrapped around her head and shoulders, rectangular glasses, medium-brown skin, wearing a maroon kameez with a finely embroidered neckline, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 3: B, parts sheet
- File: `public/art/guests/g03/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a warm Pakistani aunty in her mid-50s with greying hair under a cream chador wrapped around her head and shoulders, rectangular glasses, medium-brown skin, wearing a maroon kameez with a finely embroidered neckline. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 3: C, face sheet
- File: `public/art/guests/g03/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a warm Pakistani aunty in her mid-50s with greying hair under a cream chador wrapped around her head and shoulders, rectangular glasses, medium-brown skin, wearing a maroon kameez with a finely embroidered neckline. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 3: D, back view
- File: `public/art/guests/g03/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a warm Pakistani aunty in her mid-50s with greying hair under a cream chador wrapped around her head and shoulders, rectangular glasses, medium-brown skin, wearing a maroon kameez with a finely embroidered neckline, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.7 Guest 4 (`g04`)

Who: a cheeky Pakistani teenage boy of about 14 with messy black hair, light-brown skin, wearing a plain royal-blue shalwar kameez that is a little too big, white sneakers, a mobile phone poking out of his chest pocket.

#### Guest 4: A, reference
- File: `public/art/guests/g04/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a cheeky Pakistani teenage boy of about 14 with messy black hair, light-brown skin, wearing a plain royal-blue shalwar kameez that is a little too big, white sneakers, a mobile phone poking out of his chest pocket, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 4: B, parts sheet
- File: `public/art/guests/g04/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a cheeky Pakistani teenage boy of about 14 with messy black hair, light-brown skin, wearing a plain royal-blue shalwar kameez that is a little too big, white sneakers, a mobile phone poking out of his chest pocket. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 4: C, face sheet
- File: `public/art/guests/g04/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a cheeky Pakistani teenage boy of about 14 with messy black hair, light-brown skin, wearing a plain royal-blue shalwar kameez that is a little too big, white sneakers, a mobile phone poking out of his chest pocket. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 4: D, back view
- File: `public/art/guests/g04/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a cheeky Pakistani teenage boy of about 14 with messy black hair, light-brown skin, wearing a plain royal-blue shalwar kameez that is a little too big, white sneakers, a mobile phone poking out of his chest pocket, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.8 Guest 5 (`g05`)

Who: a bright Pakistani teenage girl of about 15 with a long dark braid over one shoulder, wheat-brown skin, wearing a pink kameez with white churidar trousers and a light white dupatta around her neck.

#### Guest 5: A, reference
- File: `public/art/guests/g05/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a bright Pakistani teenage girl of about 15 with a long dark braid over one shoulder, wheat-brown skin, wearing a pink kameez with white churidar trousers and a light white dupatta around her neck, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 5: B, parts sheet
- File: `public/art/guests/g05/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a bright Pakistani teenage girl of about 15 with a long dark braid over one shoulder, wheat-brown skin, wearing a pink kameez with white churidar trousers and a light white dupatta around her neck. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 5: C, face sheet
- File: `public/art/guests/g05/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a bright Pakistani teenage girl of about 15 with a long dark braid over one shoulder, wheat-brown skin, wearing a pink kameez with white churidar trousers and a light white dupatta around her neck. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 5: D, back view
- File: `public/art/guests/g05/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a bright Pakistani teenage girl of about 15 with a long dark braid over one shoulder, wheat-brown skin, wearing a pink kameez with white churidar trousers and a light white dupatta around her neck, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.9 Guest 6 (`g06`)

Who: a friendly Pakistani man in his mid-40s with a thick black moustache and short side-parted hair, medium-brown skin, wearing a sky-blue shalwar kameez, a navy waistcoat and a steel wristwatch.

#### Guest 6: A, reference
- File: `public/art/guests/g06/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a friendly Pakistani man in his mid-40s with a thick black moustache and short side-parted hair, medium-brown skin, wearing a sky-blue shalwar kameez, a navy waistcoat and a steel wristwatch, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 6: B, parts sheet
- File: `public/art/guests/g06/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a friendly Pakistani man in his mid-40s with a thick black moustache and short side-parted hair, medium-brown skin, wearing a sky-blue shalwar kameez, a navy waistcoat and a steel wristwatch. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 6: C, face sheet
- File: `public/art/guests/g06/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a friendly Pakistani man in his mid-40s with a thick black moustache and short side-parted hair, medium-brown skin, wearing a sky-blue shalwar kameez, a navy waistcoat and a steel wristwatch. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 6: D, back view
- File: `public/art/guests/g06/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a friendly Pakistani man in his mid-40s with a thick black moustache and short side-parted hair, medium-brown skin, wearing a sky-blue shalwar kameez, a navy waistcoat and a steel wristwatch, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.10 Guest 7 (`g07`)

Who: a confident Pakistani woman in her mid-40s with dark hair in a low bun, medium-brown skin, wearing a bottle-green embroidered kameez, a black dupatta over her shoulders and thin gold bangles.

#### Guest 7: A, reference
- File: `public/art/guests/g07/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a confident Pakistani woman in her mid-40s with dark hair in a low bun, medium-brown skin, wearing a bottle-green embroidered kameez, a black dupatta over her shoulders and thin gold bangles, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 7: B, parts sheet
- File: `public/art/guests/g07/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a confident Pakistani woman in her mid-40s with dark hair in a low bun, medium-brown skin, wearing a bottle-green embroidered kameez, a black dupatta over her shoulders and thin gold bangles. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 7: C, face sheet
- File: `public/art/guests/g07/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a confident Pakistani woman in her mid-40s with dark hair in a low bun, medium-brown skin, wearing a bottle-green embroidered kameez, a black dupatta over her shoulders and thin gold bangles. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 7: D, back view
- File: `public/art/guests/g07/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a confident Pakistani woman in her mid-40s with dark hair in a low bun, medium-brown skin, wearing a bottle-green embroidered kameez, a black dupatta over her shoulders and thin gold bangles, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.11 Guest 8 (`g08`)

Who: a relaxed Pashtun man in his early 20s with a short fade haircut and light stubble, light-brown skin, wearing a navy puffer jacket over a beige shalwar kameez and brown Peshawari chappals.

#### Guest 8: A, reference
- File: `public/art/guests/g08/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a relaxed Pashtun man in his early 20s with a short fade haircut and light stubble, light-brown skin, wearing a navy puffer jacket over a beige shalwar kameez and brown Peshawari chappals, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 8: B, parts sheet
- File: `public/art/guests/g08/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a relaxed Pashtun man in his early 20s with a short fade haircut and light stubble, light-brown skin, wearing a navy puffer jacket over a beige shalwar kameez and brown Peshawari chappals. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 8: C, face sheet
- File: `public/art/guests/g08/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a relaxed Pashtun man in his early 20s with a short fade haircut and light stubble, light-brown skin, wearing a navy puffer jacket over a beige shalwar kameez and brown Peshawari chappals. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 8: D, back view
- File: `public/art/guests/g08/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a relaxed Pashtun man in his early 20s with a short fade haircut and light stubble, light-brown skin, wearing a navy puffer jacket over a beige shalwar kameez and brown Peshawari chappals, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.12 Guest 9 (`g09`)

Who: a thoughtful Pakistani university student woman in her early 20s with shoulder-length dark hair and round black glasses, wheat-brown skin, wearing a white kameez with a denim-blue dupatta, a canvas tote bag beside her.

#### Guest 9: A, reference
- File: `public/art/guests/g09/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a thoughtful Pakistani university student woman in her early 20s with shoulder-length dark hair and round black glasses, wheat-brown skin, wearing a white kameez with a denim-blue dupatta, a canvas tote bag beside her, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 9: B, parts sheet
- File: `public/art/guests/g09/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a thoughtful Pakistani university student woman in her early 20s with shoulder-length dark hair and round black glasses, wheat-brown skin, wearing a white kameez with a denim-blue dupatta, a canvas tote bag beside her. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 9: C, face sheet
- File: `public/art/guests/g09/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a thoughtful Pakistani university student woman in her early 20s with shoulder-length dark hair and round black glasses, wheat-brown skin, wearing a white kameez with a denim-blue dupatta, a canvas tote bag beside her. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 9: D, back view
- File: `public/art/guests/g09/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a thoughtful Pakistani university student woman in her early 20s with shoulder-length dark hair and round black glasses, wheat-brown skin, wearing a white kameez with a denim-blue dupatta, a canvas tote bag beside her, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.13 Guest 10 (`g10`)

Who: a delighted foreign traveller from Europe in his early 30s with curly ginger hair and a short ginger beard, fair skin, wearing a borrowed olive shalwar kameez with sleeves a bit too long and a brown wool pakol cap a size too big, a small backpack beside him.

#### Guest 10: A, reference
- File: `public/art/guests/g10/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a delighted foreign traveller from Europe in his early 30s with curly ginger hair and a short ginger beard, fair skin, wearing a borrowed olive shalwar kameez with sleeves a bit too long and a brown wool pakol cap a size too big, a small backpack beside him, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 10: B, parts sheet
- File: `public/art/guests/g10/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a delighted foreign traveller from Europe in his early 30s with curly ginger hair and a short ginger beard, fair skin, wearing a borrowed olive shalwar kameez with sleeves a bit too long and a brown wool pakol cap a size too big, a small backpack beside him. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 10: C, face sheet
- File: `public/art/guests/g10/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a delighted foreign traveller from Europe in his early 30s with curly ginger hair and a short ginger beard, fair skin, wearing a borrowed olive shalwar kameez with sleeves a bit too long and a brown wool pakol cap a size too big, a small backpack beside him. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 10: D, back view
- File: `public/art/guests/g10/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a delighted foreign traveller from Europe in his early 30s with curly ginger hair and a short ginger beard, fair skin, wearing a borrowed olive shalwar kameez with sleeves a bit too long and a brown wool pakol cap a size too big, a small backpack beside him, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

### 3.14 Guest 11 (`g11`)

Who: a stylish Pakistani man in his early 30s with swept-back black hair and sunglasses pushed up on his head, medium-brown skin, wearing a black shalwar kameez, a grey chador shawl over one shoulder and black Peshawari chappals.

#### Guest 11: A, reference
- File: `public/art/guests/g11/_reference.png (working file)`
- Generate: 1024x1536 | Final: working file, PNG-a
- Used: Source for the front-view parts

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a stylish Pakistani man in his early 30s with swept-back black hair and sunglasses pushed up on his head, medium-brown skin, wearing a black shalwar kameez, a grey chador shawl over one shoulder and black Peshawari chappals, sitting cross-legged on the floor, full figure, front view from about 20° above eye level, arms relaxed with hands resting on the knees, friendly neutral face with eyes open and mouth closed. Centred, the figure fills 90% of a tall frame. Fully transparent background, no floor, no cushion, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 11: B, parts sheet
- File: `public/art/guests/g11/_parts-sheet.png (working file)`
- Generate: 1024x1536 | Final: cut into parts (3.2), PNG-a
- Used: Hand poses and clean limbs

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Character parts sheet for a stylish Pakistani man in his early 30s with swept-back black hair and sunglasses pushed up on his head, medium-brown skin, wearing a black shalwar kameez, a grey chador shawl over one shoulder and black Peshawari chappals. Same character as the reference. Separate pieces laid out in a clean grid with space between them, all at the same scale: the head with neutral face; the torso from neck to hips with the arms removed; the cross-legged seated legs alone; the two upper arms alone; forearms with hands in these poses: resting on a knee, palm up and open offering something, fingers curled and reaching to grab, fingers curled under as if holding a plate rim. Each limb piece has a rounded end at the joint. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 11: C, face sheet
- File: `public/art/guests/g11/_face-sheet.png (working file)`
- Generate: 1024x1024 | Final: cut into eyes/brows/mouths, PNG-a
- Used: Face overlays

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. Facial feature sheet for a stylish Pakistani man in his early 30s with swept-back black hair and sunglasses pushed up on his head, medium-brown skin, wearing a black shalwar kameez, a grey chador shawl over one shoulder and black Peshawari chappals. Same face as the reference, front view. Isolated features in a grid, each on a small patch of the same skin tone, all at the same scale: pairs of eyes open, half-closed, closed; pairs of eyebrows neutral, raised, angry; mouths neutral closed, smile, open talking, shocked 'O'. Fully transparent background, no text, no labels.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

#### Guest 11: D, back view
- File: `public/art/guests/g11/_back.png (working file)`
- Generate: 1024x1536 | Final: cut into head-back, torso-back, legs-back, PNG-a
- Used: Guests on the bottom row (seen from behind)

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a stylish Pakistani man in his early 30s with swept-back black hair and sunglasses pushed up on his head, medium-brown skin, wearing a black shalwar kameez, a grey chador shawl over one shoulder and black Peshawari chappals, seen from behind, sitting cross-legged on the floor, back view from about 20° above, arms relaxed at the sides with elbows slightly out, knees just visible at both sides. Same character and clothes as the reference. Centred, fills 90% of a tall frame. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light`

---

## 4. Table pieces

All top-down, same light. Cloth and border are opaque and seamless; everything else is a cut-out with no baked shadow (code adds the shared drop-shadow).

#### Cloth tile (seamless)
- File: `public/art/table/cloth-tile.webp`
- Generate: 1024x1024 | Final: 512x512, WebP opaque, q78, seamless on all four sides
- Used: Background of the whole table, `background-repeat: repeat`

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. Seamless repeating texture of a traditional Pakistani dastarkhwan: hand block-printed cotton cloth in deep red (#8E1B1F), with an evenly spaced print of small cream (#F3E3C3) five-petal flowers with mustard (#D9A441) centres and tiny leaf-green (#3E6B48) leaves, slightly irregular hand-printed edges, faint natural cotton weave, very subtle soft creases, evenly lit with no hotspots or vignette. The pattern must tile perfectly on all four sides. Flat fabric filling the whole frame, no objects, no text.
```

Negative: `text, objects, plates, food, seams, vignette, uneven lighting, perspective, folds, large wrinkles`

Tip: if edges do not tile, use Photopea Filter > Other > Offset (50%), fix the cross seam with the healing brush, or ask the model to "make this texture tileable" with the image attached.

#### Border strip (seamless left-right)
- File: `public/art/table/border-strip.webp`
- Generate: 1536x256 (or 1536x1024 then crop a 6:1 strip) | Final: 1024x128, WebP opaque, q80, seamless left-right
- Used: Along the top long edge; the same image flipped vertically (`scaleY(-1)`) along the bottom edge

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. Seamless horizontal border band of a block-printed Pakistani dastarkhwan, for the long edge of the cloth: a dark red (#6A1216) band with a repeating row of mustard and cream paisley and small flower motifs, framed by thin near-black (#1E1414) and indigo (#2B3A67) lines along the top and bottom edges, hand-printed slightly irregular, faint cotton weave. The band runs left to right and must tile seamlessly at the left and right ends. Fills the whole frame, no text.
```

Negative: `text, objects, food, perspective, gaps at ends, vignette`

#### Dish plate (empty)
- File: `public/art/table/plate.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a
- Used: Empty plate while a dish picture loads; base for custom dishes (emoji drawn on top in code)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A single empty round cream-white (#F7F0E3) ceramic dinner plate with a thin deep red (#8E1B1F) rim line, seen exactly from above, clean glaze with a soft highlight at the upper left, centred and filling 90% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, food`

#### Kabab plate (shared plate)
- File: `public/art/table/kabab-plate.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a
- Used: The plate between two facing guests that holds the last chapli kabab

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A single empty round steel thaal-style serving plate with a low rolled rim, brushed stainless steel (#B8BEC4 with #7D848B shading), small light scratches from years of use, soft highlight at the upper left, seen exactly from above, centred and filling 90% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, food, reflections of people`

#### Upside-down steel bowl (katori dome)
- File: `public/art/table/steel-bowl.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a
- Used: Covers the kabab; lifted on reveal

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A stainless steel bowl turned upside down (like a katori or small serving bowl placed dome-up as a cover), seen exactly from above so it reads as a round polished dome with a small flat foot ring at the centre top, a soft bright highlight at the upper left curving across the dome, gentle reflections of warm red tones from the cloth around its lower edge, centred and filling 80% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, food, reflections of people, side view`

#### Chai cup
- File: `public/art/table/chai-cup.webp`
- Generate: 1024x1024 | Final: 128x128, WebP-a
- Used: Decoration next to some plates

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A small white ceramic cup of milky Pakistani doodh patti chai on a matching white saucer, the tea a creamy caramel colour with a thin skin of malai at the edge, seen exactly from above, centred and filling 90% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background`

#### Qehwa cup
- File: `public/art/table/qehwa-cup.webp`
- Generate: 1024x1024 | Final: 128x128, WebP-a
- Used: Decoration next to some plates

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A small handle-less glass cup of Peshawari green qehwa, clear pale golden-green tea with one green cardamom pod floating, on a tiny brass-edged saucer, seen exactly from above, centred and filling 90% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background`

#### Chapli kabab (whole, the last one)
- File: `public/art/table/kabab-whole.webp`
- Generate: 1024x1024 | Final: 192x192, WebP-a
- Used: On the kabab plate under the bowl

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. One single Peshawari chapli kabab on its own: a large, thin, round, flat minced-meat patty about the size of a hand, deep brown and crisp with lacy, uneven, slightly frilly fried edges, a round slice of tomato pressed into the centre, flecks of green chilli, coriander and crushed pomegranate seeds visible, glossy with a little fat, seen exactly from above, centred and filling 85% of a square frame, no plate. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate, multiple kababs`

#### Chapli kabab, half A
- File: `public/art/table/kabab-half-a.webp`
- Generate: 1024x1024 | Final: 192x192, WebP-a
- Used: Split result (the half that slides toward the top guest)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. The left half of a single Peshawari chapli kabab torn in two by hand: a half-moon of deep brown crisp minced-meat patty with lacy fried edges, half a tomato slice pressed in, flecks of green chilli and coriander, the torn straight edge rough and juicy showing the inside of the meat, seen exactly from above, placed in the left half of a square frame, no plate. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate`

#### Chapli kabab, half B
- File: `public/art/table/kabab-half-b.webp`
- Generate: 1024x1024 | Final: 192x192, WebP-a
- Used: Split result (the half that slides toward the bottom guest)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. The right half of a single Peshawari chapli kabab torn in two by hand: a half-moon of deep brown crisp minced-meat patty with lacy fried edges, half a tomato slice pressed in, flecks of green chilli and coriander, the torn straight edge rough and juicy showing the inside of the meat, seen exactly from above, placed in the right half of a square frame, no plate. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate`

Tip: easier and always matching: cut `kabab-whole` in two in Photopea along a jagged line instead of generating the halves.

#### Fallen chapli kabab
- File: `public/art/table/kabab-fallen.webp`
- Generate: 1024x1024 | Final: 192x192, WebP-a
- Used: Lands on the cloth after the double grab, then slides off the edge

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. One Peshawari chapli kabab that has just fallen: the round brown patty landed upside down, slightly broken at one edge with a crack across it, a few crumbs and a dislodged tomato slice beside it, a little sad and comic, seen exactly from above, centred and filling 85% of a square frame, no plate. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate`

#### Grease stain 1
- File: `public/art/table/stain-1.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a, partly transparent (draw with `mix-blend-mode: multiply`)
- Used: Permanent mark on the cloth after a double grab; one variant picked at random and rotated randomly

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. An oil and grease stain soaked into cotton fabric, isolated: a roughly round blot with two small splash drops to one side, translucent dark golden-brown (#5A3A12) with a darker ring at the edge where the oil spread and a lighter centre, the fabric weave faintly visible through it, the stain itself only (no cloth colour around it), seen exactly from above, centred. Fully transparent background outside the stain and the stain itself semi-transparent, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, cloth pattern, red background, food`

#### Grease stain 2
- File: `public/art/table/stain-2.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a, partly transparent (draw with `mix-blend-mode: multiply`)
- Used: Permanent mark on the cloth after a double grab; one variant picked at random and rotated randomly

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. An oil and grease stain soaked into cotton fabric, isolated: an elongated smear as if something slid, ending in a small round blot, translucent dark golden-brown (#5A3A12) with a darker ring at the edge where the oil spread and a lighter centre, the fabric weave faintly visible through it, the stain itself only (no cloth colour around it), seen exactly from above, centred. Fully transparent background outside the stain and the stain itself semi-transparent, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, cloth pattern, red background, food`

#### Grease stain 3
- File: `public/art/table/stain-3.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a, partly transparent (draw with `mix-blend-mode: multiply`)
- Used: Permanent mark on the cloth after a double grab; one variant picked at random and rotated randomly

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. An oil and grease stain soaked into cotton fabric, isolated: a cluster of one larger and three smaller overlapping round blots, translucent dark golden-brown (#5A3A12) with a darker ring at the edge where the oil spread and a lighter centre, the fabric weave faintly visible through it, the stain itself only (no cloth colour around it), seen exactly from above, centred. Fully transparent background outside the stain and the stain itself semi-transparent, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, cloth pattern, red background, food`

#### Crumbs (cluster)
- File: `public/art/table/crumbs.webp`
- Generate: 1024x1024 | Final: 128x128, WebP-a
- Used: Scattered next to plates after kabab rounds

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A small loose scatter of chapli kabab crumbs and a few tiny bread crumbs: brown crisp meat bits, a speck of green chilli, two or three pale naan crumbs, spread over an area about the size of a coin, seen exactly from above, centred. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate`

#### Crumbs (six single crumbs, in a row)
- File: `public/art/table/crumbs-sheet.webp`
- Generate: 1536x256 | Final: 384x64 (six 64x64 cells), WebP-a
- Used: Particles for the split and the crash (code picks a cell with `background-position`)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. Six single crumbs of a chapli kabab, each different in shape, evenly spaced in one horizontal row with equal empty space between them, each about the same small size: four brown crisp meat crumbs, one fleck with green chilli, one tiny piece of tomato. Seen exactly from above. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, plate`

---

## 5. Gol Roti

Flow: dough ball → the player draws on `dough-flat` → the code clips `roti-cooked` to the drawn path → puff (`roti-puffed`) or fail (`roti-cloud` / `roti-burnt`). For better realism the code can also clip `roti-puffed` and `roti-burnt` to the drawn path. Ammi's reactions use `art/elders/ammi-roti-puffed.webp`, `ammi-roti-cloud.webp`, `ammi-roti-burnt.webp` (section 2) and the Ammi rig.

#### Tawa
- File: `public/art/roti/tawa.webp`
- Generate: 1024x1024 | Final: 768x768, WebP-a
- Used: The Gol Roti board, under the dough

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A round black cast-iron Pakistani tawa (flat, very slightly concave griddle, no long handle), well seasoned, matte charcoal-black (#2A2522) with a soft worn sheen in the middle and a faint ring of old flour dust near the rim, seen exactly from above, centred and filling 95% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, handle, food, stove, flames`

#### Raw dough ball
- File: `public/art/roti/dough-ball.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a
- Used: Before the player starts drawing

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. One smooth ball of raw whole-wheat roti dough (atta), soft pale beige (#EAD9B8), lightly dusted with dry flour, slight finger dents, seen exactly from above, centred and filling 70% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background`

#### Flattened raw dough
- File: `public/art/roti/dough-flat.webp`
- Generate: 1024x1024 | Final: 640x640, WebP-a
- Used: The surface the player draws a circle on

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A large sheet of raw whole-wheat dough rolled out flat, pale beige (#EAD9B8), its outline deliberately uneven and wobbly (not round), dusted with dry flour, faint rolling-pin marks, seen exactly from above, centred and filling 95% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, rolling pin, perfect circle`

#### Roti, cooked flat
- File: `public/art/roti/roti-cooked.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Texture clipped to the drawn shape, before puffing

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A cooked whole-wheat chapati roti lying flat, perfectly round, warm golden (#D8A15A) with scattered light-brown and a few darker brown (#8A5427) toasted spots, faint flour dust, soft matte surface, seen exactly from above, centred and filling 95% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, tawa, plate`

#### Roti, puffed perfect
- File: `public/art/roti/roti-puffed.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Good result

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A perfectly round whole-wheat roti fully puffed up like a balloon, smooth dome with a soft glossy highlight at the upper left, golden (#D8A15A) with evenly scattered brown toasted spots (#8A5427), the edge slightly lighter, a wisp of flour dust, seen exactly from above, centred and filling 95% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, tawa, plate, burnt`

#### Roti, cloud-shaped
- File: `public/art/roti/roti-cloud.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Bad result: not round

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A cooked whole-wheat roti with a comically lumpy outline shaped like a puffy cloud (several round bulges, nothing like a circle), golden with brown toasted spots, partly puffed in uneven bumps, seen exactly from above, centred and filling 90% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, tawa, plate, round`

#### Roti, burnt
- File: `public/art/roti/roti-burnt.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a
- Used: Bad result: burnt

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A round whole-wheat roti badly burnt: large charcoal-black (#3A2416) scorched patches with cracked crisp edges, some areas still golden-brown, ash-grey blisters, seen exactly from above, centred and filling 95% of a square frame. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, tawa, plate, flames`

#### Flour dust overlay
- File: `public/art/roti/flour-dust.webp`
- Generate: 1024x1024 | Final: 512x512, WebP-a, partly transparent
- Used: Over the dough and the tawa edges

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A loose ring-shaped scatter of fine white wheat flour dust, soft powdery specks and a few small clumps, denser at the outer edge and nearly empty in the middle, isolated white powder only, seen exactly from above. Fully transparent background, the dust semi-transparent, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, dough, tawa`

#### Smoke wisp
- File: `public/art/roti/smoke-wisp.webp`
- Generate: 1024x1536 | Final: 128x192, WebP-a, partly transparent
- Used: Rises from a burnt roti (moved up and faded in code)

```text
Soft realistic grey-white smoke wisp rising in a gentle S-curve from a narrow base at the bottom centre to a wide soft top, semi-transparent and feathery, soft warm daylight from the upper left, warm palette. Fully transparent background, no text, nothing else in the frame.
```

Negative: `text, fire, flames, background, hard edges`

---

## 6. Poster, board headers, icons, favicon, link preview

No text in any of these pictures: the title, "How generous is Peshawar?", the live % and buttons are drawn in code on top. Keep the marked areas calm.

#### Main poster, portrait
- File: `public/art/poster/poster-portrait.webp`
- Generate: 1024x1536 (gpt-image) or 9:16 (Midjourney `--ar 9:16`, Flux 768x1344), then upscale x2 and crop | Final: 1080x1920, WebP opaque, q78, under 300 KB
- Used: Main page on phones, full screen behind the title, question, live % and Sit down button

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. Inside a warm Peshawari home, a long deep red block-printed dastarkhwan with cream flower print on the floor. In the middle, a young guest in a white shalwar kameez sits cross-legged, buried up to his chin under a wobbling tower of full plates (Kabuli pulao, mutton karahi, chapli kabab, naan, kheer), only his face and one hand poking out, waving a small white napkin in polite surrender with a helpless smile. Around him the hosts keep adding more with loving, relentless smiles: an aunty in a maroon kameez spooning more pulao onto the top plate, an uncle with a moustache hovering with yet another plate of chapli kababs, a grandmother in a white chador pushing a tall glass of lassi toward him, a little boy running in with another basket of naan. A steel bowl and a few grease stains on the cloth. Comedy of unstoppable hospitality, warm and affectionate, sarcastic in spirit, never mean. Tall portrait composition, camera at a 3/4 high angle. The top 35% of the frame is calm and uncluttered: a plain warm cream plaster wall with soft window light, no objects, no people, for a title overlay. The bottom 12% is calm plain red cloth for a button. All the action sits in the middle band. No text anywhere.
```

Negative: `text, letters, signs, posters on wall, watermark, logo, religious symbols, clutter in the top third, dark, mean expressions, mocking body size`

#### Main poster, landscape
- File: `public/art/poster/poster-landscape.webp`
- Generate: 1536x1024 or 16:9, upscale and crop | Final: 1920x1080, WebP opaque, q78, under 350 KB
- Used: Main page on wide screens

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. Inside a warm Peshawari home, a long deep red block-printed dastarkhwan with cream flower print on the floor. In the middle, a young guest in a white shalwar kameez sits cross-legged, buried up to his chin under a wobbling tower of full plates (Kabuli pulao, mutton karahi, chapli kabab, naan, kheer), only his face and one hand poking out, waving a small white napkin in polite surrender with a helpless smile. Around him the hosts keep adding more with loving, relentless smiles: an aunty in a maroon kameez spooning more pulao onto the top plate, an uncle with a moustache hovering with yet another plate of chapli kababs, a grandmother in a white chador pushing a tall glass of lassi toward him, a little boy running in with another basket of naan. A steel bowl and a few grease stains on the cloth. Comedy of unstoppable hospitality, warm and affectionate, sarcastic in spirit, never mean. Wide landscape composition, camera at a 3/4 high angle. The scene sits in the right 60% of the frame; the left 40% is calm and uncluttered: a plain warm cream plaster wall above an empty stretch of red cloth, for the title, question, live % and button. No text anywhere.
```

Negative: `text, letters, signs, posters on wall, watermark, logo, religious symbols, clutter on the left, dark, mean expressions`

#### Points board header
- File: `public/art/board/points-header.webp`
- Generate: 1536x1024 (crop to 1536x512) | Final: 1080x360, WebP opaque, q78
- Used: Top of the points board

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. On a deep red block-printed dastarkhwan seen from a high angle, a smug young guest holds the last chapli kabab high above his head like a cricket trophy, eyes closed in triumph, while two other guests beside him stare open-mouthed with outstretched empty hands, and an empty steel bowl lies tipped on its side. Sarcastic, playful Peshawari family comedy, never mean. Wide banner composition. The left 45% of the frame is calm: plain warm deep red printed cloth with no objects, for the board title. The action sits on the right. Crop to 3:1 later, so keep everything important inside the middle horizontal band. No text anywhere.
```

Negative: `text, letters, numbers, watermark, logo, trophy with text, religious symbols`

#### Best host board header
- File: `public/art/board/host-header.webp`
- Generate: 1536x1024 (crop to 1536x512) | Final: 1080x360, WebP opaque, q78
- Used: Top of the best host board

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. On a deep red block-printed dastarkhwan seen from a high angle, a guest offers the last chapli kabab across the cloth with both hands and a serene, saintly smile, a soft warm glow around them, while the guest opposite politely waves it away with one hand but stares at the kabab with huge hungry eyes. Sarcastic, playful Peshawari family comedy, never mean. Wide banner composition. The left 45% of the frame is calm: plain warm deep red printed cloth with no objects, for the board title. The action sits on the right. Crop to 3:1 later, so keep everything important inside the middle horizontal band. No text anywhere.
```

Negative: `text, letters, numbers, watermark, logo, halo, religious symbols`

#### Roundest roti board header
- File: `public/art/board/roti-header.webp`
- Generate: 1536x1024 (crop to 1536x512) | Final: 1080x360, WebP opaque, q78
- Used: Top of the Gol Roti board

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. Seen from a high angle on a deep red block-printed cloth, a neat row of six rotis runs from right to left: a charcoal-burnt one, a lumpy cloud-shaped one, a square-ish one, an oval one, a nearly round one, and one perfectly round golden puffed roti glowing softly, with a small steel ruler beside it as if it was measured. At the far right edge, Ammi in a teal shalwar kameez and maroon dupatta sits with arms crossed and one eyebrow raised, a rubber chappal on her knee. Sarcastic, playful, never mean. Wide banner composition. The left 45% of the frame is calm: plain warm deep red printed cloth with no objects, for the board title. The action sits on the right. Crop to 3:1 later, so keep everything important inside the middle horizontal band. No text anywhere.
```

Negative: `text, letters, numbers, ruler markings, watermark, logo`

#### App icon (master)
- File: `public/art/icon/icon-1024.png`
- Generate: 1024x1024 | Final: 1024x1024 PNG opaque; export 512, 192, maskable-512 (same art scaled to fit 80% safe circle on the cloth red), apple-touch 180, PNG opaque
- Used: Home screen icon, web app manifest

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. App icon: centred on a deep red (#8E1B1F) block-printed cloth with small cream flowers, one round steel plate holding a chapli kabab, with a polished upside-down steel bowl lifted slightly and tilted to one side so the brown crispy kabab with its tomato slice peeks out from under it. Bold, simple, instantly readable at 48 px, the plate filling about 70% of the square, strong clear silhouette, cloth filling the full square to the edges (no transparent corners). No text.
```

Negative: `text, letters, watermark, rounded corners, border, frame, multiple objects, small details, perspective`

#### Favicon (SVG-friendly)
- File: `public/art/icon/favicon-64.png`
- Generate: 1024x1024 | Final: 64x64 PNG-a; 32x32 PNG-a; trace to `favicon.svg`, PNG-a + SVG
- Used: Browser tab

```text
Flat minimal vector-style icon, exactly top-down: a deep red (#8E1B1F) filled circle as the background, a smaller cream (#F7F0E3) circle as a plate, and on it a brown (#7A4A24) round kabab disc with a lighter orange-red (#D2553A) small circle in the middle for the tomato slice. Only four flat colours, no gradients, no texture, no outlines thinner than 1/16 of the width, perfectly centred, readable at 16 px. Fully transparent background outside the red circle, no text.
```

Negative: `text, gradients, texture, shadows, fine detail, photo, 3D`

Tip: the favicon is three circles; hand-writing the SVG is faster than tracing: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#8E1B1F"/><circle cx="32" cy="32" r="23" fill="#F7F0E3"/><circle cx="32" cy="32" r="15" fill="#7A4A24"/><circle cx="32" cy="32" r="6" fill="#D2553A"/></svg>`.

#### Link preview (Open Graph)
- File: `public/art/og/og-image.jpg`
- Generate: 1536x1024, crop to 1.91:1 | Final: 1200x630, JPG q85 (crawlers handle JPG best), under 250 KB, **no text baked in**
- Used: `og:image` and `twitter:image` when the link is shared

```text
Illustrated-realistic: realistic proportions, painted textures, soft brush shading like a still from a high-end animated film, soft warm daylight from a window at the upper left, warm palette, gentle soft shadows. A long deep red block-printed dastarkhwan on the floor of a Peshawari home, seen from a high wide angle, two rows of guests in shalwar kameez facing each other across it, plates of food along the cloth. In the exact centre two guests opposite each other both lunge for the last chapli kabab as a steel bowl flies up off the plate, the kabab tumbling in mid-air. Behind them three elders react: a grandmother in a white chador with the back of her hand on her forehead in theatrical despair, a mother in a teal kameez raising a rubber house chappal (not throwing it), and an uncle with a grey moustache raising a lecturing finger. Comedy, warm, sarcastic, never mean. Wide 1.91:1 composition with the key action in the centre third and nothing important near the edges. No text anywhere.
```

Negative: `text, letters, logo, watermark, religious symbols, weapons, dark, violence`

---

## 7. Extras

#### Empty seat cushion
- File: `public/art/extra/cushion-empty.webp`
- Generate: 1024x1024 | Final: 256x192, WebP-a
- Used: An empty place at the cloth edge

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a rectangular Pakistani floor cushion (gaddi) with a block-printed cover in deep red and mustard with cream flowers and a thin dark piping edge, plump, with a slight dent in the middle as if someone just got up, seen from the front from about 20° above (the same view as the seated guests). Centred, filling 90% of the frame width. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, people`

#### Share cushion (seat waiting for a friend)
- File: `public/art/extra/cushion-share.webp`
- Generate: 1024x1024 | Final: 256x192, WebP-a
- Used: Empty seat opposite you, with the 'come and sit opposite me' button drawn in code

```text
Illustrated-realistic character art: realistic proportions, painted skin and fabric textures, soft brush shading and clean edges like a still from a high-end animated film, soft warm daylight from the upper left, warm palette, gentle soft shading, no cast shadow. a rectangular Pakistani floor cushion (gaddi) with a block-printed cover in deep red and mustard with cream flowers and a thin dark piping edge, plump and inviting, with a small white cup of steaming chai on a saucer waiting on the cloth just in front of it and a neatly folded cream napkin on the cushion, as if someone is expected any minute. Seen from the front from about 20° above. Centred, filling 90% of the frame width. Fully transparent background, no floor, no shadow, no text.
```

Negative: `text, letters, watermark, logo, extra fingers, extra limbs, deformed hands, floor, background scenery, cast shadow, cropped body, harsh light, people`

#### Profile header
- File: `public/art/extra/profile-header.webp`
- Generate: 1536x1024 (crop to 1536x569) | Final: 1080x400, WebP opaque, q78
- Used: Top of the profile page (name, place and points drawn in code over the calm centre)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. Close top-down view of one guest's corner of a deep red block-printed dastarkhwan with cream flowers: on the right a steel plate with half a chapli kabab, a white cup of chai with a saucer, a few crumbs; on the left one old grease stain like a badge of honour and a folded cream napkin. The centre of the frame is calm empty cloth for a name. Wide banner. No text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, perspective tilt, angled view, cast shadow, busy background`

#### Cloth end
- File: `public/art/extra/cloth-end.webp`
- Generate: 1024x1536 | Final: 256x1024, WebP-a
- Used: Left end of the table (flip horizontally for the right end)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. The short end of a long deep red block-printed cotton dastarkhwan with cream flowers, seen exactly from above: the cloth runs off the left edge of the frame and ends on the right in a neat hand-hemmed edge with a short cream cotton fringe and one soft fold, tall vertical strip. Everything to the right of the fringe is fully transparent. No text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, perspective tilt, angled view, cast shadow, busy background`

#### Dust puff
- File: `public/art/extra/dust-puff.webp`
- Generate: 1536x1024 | Final: 256x128, WebP-a, partly transparent
- Used: Puffs out from the cushion when a guest sits down (scaled and faded in code)

```text
Soft cartoon-realistic puff of light beige dust spreading out low and wide to both sides, as if someone just sat down heavily on a floor cushion, wispy semi-transparent edges, warm soft daylight from the upper left, warm palette. Fully transparent background, nothing else, no text.
```

Negative: `text, smoke column, fire, background, people`

#### Steam wisp
- File: `public/art/extra/steam-wisp.webp`
- Generate: 1024x1536 | Final: 96x160, WebP-a, partly transparent
- Used: Rises over hot dishes and chai (moved up and faded in code, 2-3 per dish)

```text
Soft white steam wisp rising in a gentle curl from a narrow base at the bottom centre to a soft fading top, very light and semi-transparent, warm soft daylight from the upper left. Fully transparent background, nothing else, no text.
```

Negative: `text, smoke, grey, background, hard edges`

#### Sparkle
- File: `public/art/extra/sparkle.webp`
- Generate: 1024x1024 | Final: 96x96, WebP-a
- Used: Perfect roti, a generous offer, top of a board (scaled and spun in code)

```text
A single warm golden four-pointed sparkle star with a soft glow, mustard and cream (#D9A441, #F3E3C3), clean shape, centred. Fully transparent background, nothing else, no text.
```

Negative: `text, multiple stars, background`

#### Fly (optional)
- File: `public/art/extra/fly.webp`
- Generate: 1024x1024 | Final: 48x48, WebP-a
- Used: Now and then a fly visits an old grease stain (moved in code)

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. One small common housefly seen exactly from above, wings spread and slightly blurred as if buzzing, comic and harmless, centred and filling 70% of the square. Fully transparent background, nothing else in the frame, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background`

#### Chai ring (optional)
- File: `public/art/extra/chai-ring.webp`
- Generate: 1024x1024 | Final: 256x256, WebP-a, partly transparent (multiply)
- Used: Faint cup ring on the cloth, decoration

```text
Realistic high-detail photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm palette, no cast shadow outside the object. A faint ring-shaped tea stain left by the bottom of a cup on cotton fabric, a thin uneven translucent light-brown ring with a slight break on one side, the stain only. Fully transparent background, the stain semi-transparent, no text.
```

Negative: `text, letters, watermark, logo, hands, cutlery, tablecloth, perspective tilt, angled view, cast shadow, busy background, cup, cloth pattern`

Skipped on purpose (cheaper in code): speech bubbles, buttons, score chips, the country label, name slips, the face-down answer marker, loading shimmer.

---

## 8. The 100 dishes

All: generate 1024x1024, final **256x256 WebP with transparency** (`cwebp -q 82 -alpha_q 90 -resize 256 256`), shown on the guest's plate on the cloth (about 70 px) and in the dish picker (about 96 px). Generate `chapli-kabab` first and use it as the style reference for the rest. Background fallback for models without transparency: magenta `#FF00FF`, or cyan `#00B3FF` for the pink/red items marked below.

### Meat

#### Chapli kabab

- File: `public/art/dish/chapli-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Two large, thin, round Peshawari chapli kababs: flat minced-beef patties fried in fat until deep brown with crisp, lacy, frilly edges, each with a round slice of tomato pressed into the centre, flecked with green chilli, coriander and crushed dried pomegranate seeds, glistening with a little fat; a few raw onion rings, a lemon wedge and a small dab of green chutney at the side. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mutton karahi

- File: `public/art/dish/mutton-karahi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Peshawari mutton karahi in a small black iron karahi (round wok with two loop handles): bone-in lamb pieces in a thick, glossy red-orange gravy of tomato and lamb fat, oil pooling at the edges, a few whole green chillies and a little julienned ginger on top; simple and rustic. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mutton tikka

- File: `public/art/dish/mutton-tikka.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Peshawari mutton tikka: chunks of lamb and small cubes of white lamb fat threaded alternately on one long flat steel skewer lying across the plate, seasoned only with salt, charcoal-grilled with charred golden-brown edges and glistening fat; raw onion slices and a lemon wedge beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Patta tikka

- File: `public/art/dish/patta-tikka.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Peshawari patta tikka: about ten small pieces of lamb liver, each wrapped in a lacy layer of white lamb fat, threaded on one long flat steel skewer lying across the plate, charcoal-grilled until the fat is golden and crisp and the liver dark brown, seasoned only with salt; a lemon wedge and onion slices beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Dum pukht

- File: `public/art/dish/dum-pukht.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Peshawari dum pukht: large pieces of bone-in lamb slow-cooked in their own fat and juices with only salt, pale golden-brown and falling-off-the-bone tender, sitting in a shallow pool of clear golden broth in a wide shallow bowl, a few whole black peppercorns, no red spices. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Rosh

- File: `public/art/dish/rosh.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Rosh, a Pashtun lamb stew in a deep bowl: large bone-in lamb pieces with a few chunks of potato and onion in a thin, clear, pale golden broth with droplets of fat on the surface, almost no spice colour; very plain and hearty. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### White gosht

- File: `public/art/dish/white-gosht.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
White gosht: bone-in lamb pieces in a creamy, pale ivory gravy of yoghurt and cream speckled with black pepper, a swirl of cream, julienned ginger and a few slit green chillies, served in a small steel karahi with two handles. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Painda

- File: `public/art/dish/painda.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Painda, a Waziri dish: a wide shallow steel platter of torn pieces of flatbread soaked in a rich red-brown lamb and tomato shorba, topped with a few large chunks of bone-in lamb and glistening pools of fat; rustic and generous. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Siri paye

- File: `public/art/dish/siri-paye.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Siri paye: lamb trotters and head meat in a thick, glossy, gelatinous golden-brown curry with a layer of red oil on top, in a deep bowl, garnished with julienned ginger, sliced green chillies, chopped coriander and a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Tawa fish

- File: `public/art/dish/tawa-fish.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Tawa fish: four boneless fish pieces coated in a red chilli, ajwain and gram-flour spice crust, shallow-fried on a tawa until crisp and reddish-orange, with lemon wedges and onion rings. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken karahi

- File: `public/art/dish/chicken-karahi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Chicken karahi in a small black iron karahi with two loop handles: bone-in chicken pieces in a thick, glossy red tomato gravy with oil at the edges, topped with julienned ginger, slit green chillies and fresh coriander. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken tikka

- File: `public/art/dish/chicken-tikka.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Pakistani chicken tikka: one whole chicken leg quarter marinated in red-orange spices and charcoal-grilled with blackened char spots, with raw onion rings, a lemon wedge and a small bowl of mint raita. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Shami kabab

- File: `public/art/dish/shami-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Shami kababs: five small, smooth, round flat patties of minced meat and chana daal, shallow-fried until evenly golden-brown, with raw onion rings and a small dab of green chutney. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Seekh kabab

- File: `public/art/dish/seekh-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Seekh kababs: four long cylindrical minced-meat kababs off the skewer, reddish-brown with charred grill marks and a hollow at each end, flecked with green chilli and coriander; onion rings, a lemon wedge and green chutney beside them. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Qeema

- File: `public/art/dish/qeema.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Qeema: minced meat cooked dry with tomato and spices, reddish-brown and crumbly with a sheen of oil, mixed with green peas, topped with julienned ginger, green chillies and coriander, in a small shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Nihari

- File: `public/art/dish/nihari.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Nihari: a deep bowl of slow-cooked beef shank stew in a thick, glossy, dark reddish-brown gravy with a layer of red oil on top and a large piece of shank meat, garnished with julienned ginger, sliced green chillies, fried onions, coriander and a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Haleem

- File: `public/art/dish/haleem.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Haleem: a deep bowl of thick, smooth, porridge-like stew of wheat, lentils and shredded meat, brownish-beige, topped with a swirl of oil, crispy fried onions, julienned ginger, chopped green chillies, coriander and a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken korma

- File: `public/art/dish/chicken-korma.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Chicken korma: bone-in chicken pieces in a smooth, light orange-brown gravy of yoghurt and fried onion with a layer of oil on top, a few whole green cardamoms, cloves and a bay leaf, thin ginger strips, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mutton korma

- File: `public/art/dish/mutton-korma.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Mutton korma: bone-in lamb pieces in a deep brown, glossy yoghurt and fried-onion gravy with red oil floating on top, a few whole cardamoms, cloves and a bay leaf, crispy fried onions on top, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Aloo gosht

- File: `public/art/dish/aloo-gosht.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Aloo gosht: lamb pieces and halved potatoes in a thin, red-orange, oily curry with a few whole green chillies and chopped coriander, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Palak gosht

- File: `public/art/dish/palak-gosht.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Palak gosht: tender lamb pieces in a thick, dark green spinach gravy with a little oil at the edges, topped with julienned ginger and a slit green chilli, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken jalfrezi

- File: `public/art/dish/chicken-jalfrezi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Chicken jalfrezi: boneless chicken strips stir-fried with chunky pieces of green capsicum, onion and tomato in a thick, glossy red-orange sauce; colourful. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken malai boti

- File: `public/art/dish/chicken-malai-boti.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Chicken malai boti: creamy pale ivory boneless chicken cubes marinated in cream and grilled with light golden char spots, off the skewer, with onion rings, a lemon wedge and mint chutney. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Reshmi kabab

- File: `public/art/dish/reshmi-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Reshmi kababs: three soft, smooth, pale creamy-white minced chicken kababs, long and cylindrical, with light golden grill marks and a butter glaze, with onion rings and a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Bihari kabab

- File: `public/art/dish/bihari-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Bihari kabab: thin, tender, dark brown strips of marinated beef with smoky charred edges, piled loosely, with raw onion rings, green chillies and a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Sajji

- File: `public/art/dish/sajji.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Chicken sajji: a whole chicken slow-roasted by an open fire, skin golden-brown, glistening and lightly charred, salt-crusted, split open to show a stuffing of pale rice, with a lemon wedge. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Maghaz

- File: `public/art/dish/maghaz.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Maghaz masala: soft, pale creamy-grey pieces of lamb brain cooked in a thick reddish-brown tomato and onion masala, with green chillies, coriander and julienned ginger, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Kaleji

- File: `public/art/dish/kaleji.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Kaleji: small cubes of lamb liver stir-fried in a dry tawa masala, dark brown and glossy, with sliced onions, tomato, green chillies and coriander. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Kofta curry

- File: `public/art/dish/kofta-curry.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Meat)

```text
Kofta curry: five round minced-meat balls in a thick, glossy, red-orange gravy with oil on top, garnished with coriander, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Rice

#### Kabuli pulao

- File: `public/art/dish/kabuli-pulao.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Kabuli pulao: a generous mound of long-grain rice tinted light brown, topped with thin strips of caramelised orange carrot, dark raisins and slivered almonds, with a large tender piece of bone-in lamb partly buried in the rice. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Bannu pulao

- File: `public/art/dish/bannu-pulao.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Bannu pulao: a generous mound of glossy long-grain rice cooked in rich meat stock, pale golden with a sheen of fat, topped with very large pieces of slow-cooked bone-in meat; simple, no vegetables. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chana mewa pulao

- File: `public/art/dish/chana-mewa-pulao.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Chana mewa pulao: light brown long-grain rice mixed with whole chickpeas and dried fruit and nuts (raisins, almonds, pistachio slivers, dried apricots), with a few pieces of lamb. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mota chawal

- File: `public/art/dish/mota-chawal.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Mota chawal: a mound of plump, short, thick-grained local rice (much fatter than basmati), glossy and slightly sticky, cooked plainly with a drizzle of melted desi ghee on top. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken pulao

- File: `public/art/dish/chicken-pulao.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Chicken pulao: golden-tan long-grain rice cooked in chicken stock with whole spices visible (cardamom, cloves, cinnamon stick, black peppercorns), with bone-in chicken pieces and crispy fried onions on top, a little raita at the side. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mutton pulao

- File: `public/art/dish/mutton-pulao.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Mutton yakhni pulao: light brown, fragrant long-grain rice with tender bone-in lamb pieces, a few whole spices, and crispy fried onions on top. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Biryani

- File: `public/art/dish/biryani.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Pakistani biryani: long-grain rice in streaks of white, yellow and orange, with bone-in chicken pieces in red masala, half a potato, a dried plum (aloo bukhara), fried onions, mint leaves and coriander. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Daal chawal

- File: `public/art/dish/daal-chawal.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Rice)

```text
Daal chawal: a mound of plain white basmati rice beside yellow daal with a tarka of fried garlic, cumin and dried red chillies, a little kachumber salad (onion, tomato, cucumber) and a spoon of mango achar. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Bread

#### Naan

- File: `public/art/dish/naan.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Naan: two tandoor-baked naans, teardrop-oval, soft and puffy, with golden-brown blisters and charred bubbles, slightly overlapping, lightly brushed with butter. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Roghni naan

- File: `public/art/dish/roghni-naan.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Roghni naan: one round, thick, soft tandoor naan with a shiny egg-and-milk glaze, deep golden-brown, sprinkled with white sesame seeds, with a pattern of finger-pressed dimples. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Pateeri roti

- File: `public/art/dish/pateeri-roti.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Pateeri roti: one large, round, thin, flaky layered flatbread cooked with ghee, golden with crisp brown spots, thin spiral layers visible at the torn edge, folded once. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Paratha

- File: `public/art/dish/paratha.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Paratha: two flaky layered whole-wheat parathas, golden-brown with crisp brown spots, glistening with ghee, layers visible at the edges, one folded into quarters. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Aloo paratha

- File: `public/art/dish/aloo-paratha.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Aloo paratha: one round stuffed paratha, golden-brown and crisp with ghee, cut into four wedges showing spiced mashed-potato filling with green chilli and coriander, a pat of melting butter on top, a small bowl of yoghurt and a little achar. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Makki roti

- File: `public/art/dish/makki-roti.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Makki ki roti: two thick round yellow cornmeal flatbreads with brown toasted spots and cracked edges, a big pat of white butter melting on top, a small piece of jaggery at the side. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Halwa puri

- File: `public/art/dish/halwa-puri.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Bread)

```text
Halwa puri: two puffed, golden deep-fried puris, a small bowl of bright orange-yellow suji halwa with almond slivers, a small bowl of spiced chickpea curry, and a little achar. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Snack

#### Mantu

- File: `public/art/dish/mantu.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Afghan mantu: six steamed dumplings with pleated tops, filled with spiced minced meat, topped with white garlic yoghurt and a red-brown split-lentil and tomato sauce, sprinkled with dried mint and red chilli. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Kachalu chaat

- File: `public/art/dish/kachalu-chaat.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Peshawari kachalu chaat: cubes of boiled potato in a little tangy brown tamarind water, dusted with chaat masala and red chilli, with sliced onion, green chilli and coriander, in a small steel bowl with a few toothpicks. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Lobia

- File: `public/art/dish/lobia.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Peshawari lobia: a bowl of black-eyed beans and chickpeas in a light, tangy, spiced tomato-tamarind sauce, topped with chopped onion, tomato, green chilli, coriander and chaat masala. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chana chaat

- File: `public/art/dish/chana-chaat.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Chana chaat: chickpeas mixed with diced boiled potato, onion, tomato, cucumber, green chilli and coriander, drizzled with brown tamarind chutney and green chutney, dusted with chaat masala, a few crisp papri on top, in a bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Fruit chaat

- File: `public/art/dish/fruit-chaat.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Fruit chaat: diced apple, banana, guava, orange segments, pomegranate seeds and grapes, glistening and dusted with red-brown chaat masala, in a bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Samosa

- File: `public/art/dish/samosa.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Samosas: three crisp, golden-brown triangular samosas with bubbly pastry, one broken open to show spiced potato and pea filling, with small dabs of green chutney and red tamarind chutney. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Pakora

- File: `public/art/dish/pakora.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Pakoras: a pile of crisp, golden-orange gram-flour fritters (onion, potato slices and spinach), irregular crunchy shapes, with a small bowl of green chutney. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Gol gappay

- File: `public/art/dish/gol-gappay.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Gol gappay: six small round hollow crisp puris, golden, tops cracked open and filled with chickpeas and potato, next to a small steel bowl of dark green tangy tamarind-mint water with boondi. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Dahi bhalla

- File: `public/art/dish/dahi-bhalla.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Snack)

```text
Dahi bhallay: soft lentil dumplings under thick white yoghurt, drizzled with brown tamarind chutney and green chutney, sprinkled with red chilli, chaat masala and coriander, with a few chickpeas and papri, in a bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Fast food

#### Afghani burger

- File: `public/art/dish/afghani-burger.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Peshawari Afghani burger: a long flat naan rolled into a fat wrap and cut in half, stuffed with French fries, shredded cabbage and carrot, white mayo sauce and red ketchup sauce, a strip of plain paper around one end. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Anday wala burger

- File: `public/art/dish/anday-wala-burger.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Pakistani street anday wala burger: a soft round bun with a thin patty fried inside an egg omelette (the egg frilly at the edges), raw onion slices, shredded cabbage, ketchup and green chutney, the top bun tilted open beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Bun kabab

- File: `public/art/dish/bun-kabab.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Bun kabab: a small soft round bun toasted with butter, a fried lentil-and-meat patty dipped in egg, raw onion rings, green chutney and red tamarind chutney, the top bun tilted open beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Zinger burger

- File: `public/art/dish/zinger-burger.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Zinger burger: a thick, crunchy deep-fried spicy chicken fillet with a jagged golden crust, iceberg lettuce and white mayo in a soft sesame bun, the top bun tilted open beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Pizza

- File: `public/art/dish/pizza.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Desi pizza: a whole round pizza cut into eight slices, bubbling melted mozzarella, chunks of red tikka chicken, green capsicum, onion and black olives, golden crust. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Pasta

- File: `public/art/dish/pasta.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Pakistani-style pasta: penne in a creamy, slightly orange spicy sauce with chicken pieces and capsicum, a sprinkle of chilli flakes and herbs, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Broast

- File: `public/art/dish/broast.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Chicken broast: three pressure-fried chicken pieces with a very craggy, crunchy golden-brown crust, a small bun, a few fries and a small cup of garlic mayo sauce. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Fried chicken wings

- File: `public/art/dish/fried-chicken-wings.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Fried chicken wings: a pile of crispy wings tossed in a glossy red-orange spicy sauce, sprinkled with sesame seeds, with a small cup of white dip. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Nuggets

- File: `public/art/dish/nuggets.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Chicken nuggets: eight golden crumbed nuggets with a small cup of ketchup. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Shawarma

- File: `public/art/dish/shawarma.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Chicken shawarma: a pita rolled tightly around shredded spiced chicken, cabbage, cucumber and garlic mayo, plain paper around the bottom, cut diagonally to show the inside. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Roll paratha

- File: `public/art/dish/roll-paratha.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Chicken roll paratha: a flaky paratha rolled around chicken tikka chunks, onion, green chutney and mayo, plain paper around one end, cut to show the filling. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chicken sandwich

- File: `public/art/dish/chicken-sandwich.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Club chicken sandwich: toasted white-bread triangles layered with chicken mayo, fried egg, lettuce, tomato and cheese, held with toothpicks, a few fries beside them. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Fries

- File: `public/art/dish/fries.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Fast food)

```text
Fries: a heap of golden crispy French fries sprinkled with red masala salt, with a small cup of ketchup. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Sweet

#### Kulfi falooda

- File: `public/art/dish/kulfi-falooda.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet) | Fallback background: cyan #00B3FF

```text
Kulfi falooda in a wide glass bowl: slices of creamy kulfi on thin white falooda noodles, pink rose syrup, black basil seeds, chopped pistachios and almonds. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Peshawari ice cream

- File: `public/art/dish/peshawari-ice-cream.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Peshawari hand-churned ice cream: two rough scoops of pale ivory milk ice cream, dense and slightly icy, topped with chopped pistachios and a little falooda vermicelli, in a small steel bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Thuthi kheer

- File: `public/art/dish/thuthi-kheer.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Peshawari kheer: a small round clay bowl of thick, creamy, velvety rice kheer, ivory with a light skin, topped with crushed pistachios, slivered almonds and a few cardamom seeds. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Doodh jalebi

- File: `public/art/dish/doodh-jalebi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Peshawari doodh jalebi: a bowl of hot creamy milk with several bright orange crisp jalebi spirals soaking in it, a few floating on the surface. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Rajjar methai

- File: `public/art/dish/rajjar-methai.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Rajjar methai from Charsadda: a pile of crisp, golden-brown, jaggery-sweetened fried pieces glistening with sugar syrup, rustic and crunchy-looking. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mardani pera

- File: `public/art/dish/mardani-pera.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Mardani pera: eight small round flattened milk-fudge sweets (khoya pera), caramel-brown with a slightly grainy texture, each pressed with a thumb dimple. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Ghunzakhe

- File: `public/art/dish/ghunzakhe.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Ghunzakhe: a pile of traditional Pashtun fried cookies, golden-brown oval pieces with ridged patterned tops, crisp, lightly glazed with jaggery, a few fennel seeds visible. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Gajar halwa

- File: `public/art/dish/gajar-halwa.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet) | Fallback background: cyan #00B3FF

```text
Gajar halwa: a mound of grated carrots slow-cooked in milk and ghee, deep orange-red and glossy, topped with crumbled khoya, slivered almonds and pistachios, in a small bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Sheer khurma

- File: `public/art/dish/sheer-khurma.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Sheer khurma: a bowl of thin roasted vermicelli in sweet creamy milk with sliced dates, pistachios, almonds and raisins. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Zarda

- File: `public/art/dish/zarda.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Zarda: a mound of sweet long-grain rice coloured bright yellow and orange, glossy with ghee, mixed with raisins, almonds, pistachios and small coloured candied fruit pieces. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Barfi

- File: `public/art/dish/barfi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet) | Fallback background: cyan #00B3FF

```text
Barfi: eight square pieces of milk barfi in plain cream, pistachio green and pale pink, topped with chopped pistachio. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Jalebi

- File: `public/art/dish/jalebi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Jalebi: a pile of crisp bright orange spirals glistening with sugar syrup. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Sohan halwa

- File: `public/art/dish/sohan-halwa.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Sohan halwa: a round, dark brown, dense and glossy ghee-rich slab studded with whole almonds and pistachios, broken into a few wedges. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Gulab jamun

- File: `public/art/dish/gulab-jamun.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet) | Fallback background: cyan #00B3FF

```text
Gulab jamun: five dark brown glossy round sweets in sugar syrup in a small bowl, one cut open to show the soft pale inside. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Ras malai

- File: `public/art/dish/ras-malai.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Ras malai: four flat white soft cheese patties soaked in thick saffron-yellow sweet milk, topped with chopped pistachios and almonds, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Rabri

- File: `public/art/dish/rabri.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Rabri: thick reduced sweet milk with flaky layers of cream, pale ivory with golden flecks, topped with pistachio and a few saffron strands, in a small clay bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Suji halwa

- File: `public/art/dish/suji-halwa.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Suji halwa: a mound of glossy golden semolina halwa with a sheen of ghee, topped with slivered almonds, raisins and cardamom. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Custard

- File: `public/art/dish/custard.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Sweet)

```text
Fruit custard: thick bright yellow vanilla custard with chopped banana, apple, grapes and pomegranate seeds, in a glass bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Drink

#### Qehwa

- File: `public/art/dish/qehwa.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink)

```text
Peshawari qehwa: a small handle-less glass cup of pale golden-green tea with one green cardamom pod floating, beside a tiny dish of two small pieces of jaggery (gur). Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Sheer chai

- File: `public/art/dish/sheer-chai.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink) | Fallback background: cyan #00B3FF

```text
Sheer chai (pink tea): a cup of creamy pale pink milky tea with a thick velvety surface, topped with crushed pistachios and almonds. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Chai

- File: `public/art/dish/chai.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink)

```text
Chai: a white cup of milky doodh patti tea, caramel-tan with a thin skin of cream, with two rusks beside it. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Lassi

- File: `public/art/dish/lassi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink)

```text
Lassi: a tall steel tumbler of thick, frothy white sweet lassi with a layer of malai cream on top. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Cold drink

- File: `public/art/dish/cold-drink.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink)

```text
Cold drink: a tall glass of dark brown fizzy cola with ice cubes and a straw, bubbles on the surface, no bottle, no brand. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Rooh Afza

- File: `public/art/dish/rooh-afza.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink) | Fallback background: cyan #00B3FF

```text
Rose sharbat: a tall glass of bright red-pink rose syrup drink with ice cubes and a few black basil seeds, no bottle, no brand. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mint margarita

- File: `public/art/dish/mint-margarita.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Drink)

```text
Mint margarita: a tall glass of slushy bright green frozen mint and lemon drink with crushed ice, fresh mint leaves and a lemon slice on top, a straw. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

### Vegetable and daal

#### Daal mash

- File: `public/art/dish/daal-mash.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Daal mash: dry, separate, creamy-white urad lentils cooked with ghee, topped with julienned ginger, sliced green chillies, fried garlic and coriander, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Daal chana

- File: `public/art/dish/daal-chana.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Daal chana: split chickpea lentils in a thick yellow gravy with whole grains visible, topped with a tarka of fried onions, cumin and dried red chillies, in a bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Mix sabzi

- File: `public/art/dish/mix-sabzi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Mix sabzi: potatoes, carrots, peas, cauliflower, green beans and capsicum cooked dry in a light tomato masala, colourful, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Aloo palak

- File: `public/art/dish/aloo-palak.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Aloo palak: potato cubes in a dark green spinach gravy with a little oil and fried garlic, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Bhindi

- File: `public/art/dish/bhindi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Bhindi masala: okra cut into rounds and fried with sliced onions and tomato, green with brown crispy edges, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Saag

- File: `public/art/dish/saag.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Saag: thick, dark green mashed mustard greens in a clay bowl, a big pat of white butter melting on top. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Karela

- File: `public/art/dish/karela.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Karela: bitter-gourd rounds stir-fried with onions until dark green and browned, the crinkled ridged skin visible, in a shallow bowl. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Aloo gobi

- File: `public/art/dish/aloo-gobi.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Aloo gobi: cauliflower florets and potato cubes cooked dry in a turmeric-yellow masala with cumin seeds, ginger and coriander. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

#### Kari pakora

- File: `public/art/dish/kari-pakora.webp` | Generate 1024x1024 | Final 256x256 WebP-a | Used: plate on the cloth, dish picker (Vegetable and daal)

```text
Kari pakora: a bowl of thick yellow yoghurt and gram-flour kadhi with soft round pakoras floating in it, topped with a tarka of dried red chillies, cumin and curry leaves. Realistic high-detail food photograph look, camera exactly overhead (perfect top-down, no perspective tilt), soft warm daylight from the upper left, rich natural textures, warm appetising palette. Served on a round cream-white ceramic plate with a thin deep red rim line; any bowl, karahi, glass or cup sits centred on that plate as an underplate. The plate is centred and fills 90% of a square frame. Fully transparent background, no cast shadow, no tablecloth, no hands, no cutlery unless named, no text.
```

Negative: `text, letters, logo, brand names, watermark, hands, tablecloth, angled view, perspective, cast shadow, food spilling off the plate, extra plates`

---

## 9. Animation

### 9.1 Conventions

- Units: pixels on the **figure canvas** (256 x 384, section 2 rig) for characters; pixels at 1x CSS size for table items. Rotation in degrees, positive = clockwise, always around the part's **pivot** (set `transform-origin` to the pivot).
- Nest the DOM so children follow parents: `figure > legs`, `figure > torso-group > [torso img, upper-arm-l > forearm-l, upper-arm-r > forearm-r, head > (eyes, brows, mouth)]`. Front view: torso img z 0, arms z 1, head z 2. Back view: arms z 0, torso-back img z 1, head-back z 2.
- `d` = direction toward the middle of the cloth: `+1` (down the screen) for the top row, `−1` for the bottom row. Every y offset marked "·d" is multiplied by it. The bottom row uses back-view parts; face changes are skipped for them.
- "Rest pose": upper-arm-l +12°, forearm-l −30°, upper-arm-r −12°, forearm-r +30°. Which arm gestures: the one nearer the kabab plate (default R for top row, L for bottom row; mirror signs for L).
- Easing: "out" = `cubic-bezier(.2,.8,.3,1)`, "in" = `cubic-bezier(.6,0,.9,.4)`, "io" = `ease-in-out`, "spring" = out with 8% overshoot. Times are starting points; keep them in one `TIMING` object so they can be tuned on a real phone.
- Swap = change the `src` of a part (or toggle one of several pre-loaded images) at that moment, no fade.
- `D` = distance from the kabab plate centre to each guest's dish plate (about 150 px on a phone); `L` = landing point of a fallen kabab.

### 9.2 Reduced motion

With `@media (prefers-reduced-motion: reduce)` (and `matchMedia` in JS): no loops, no movement, no scale or rotation. Every animation jumps straight to its **Static** frame (listed in each table). Opacity crossfades up to 150 ms are allowed so changes are still noticed. Elders show their situation picture (`art/elders/<elder>-<situation>.webp`) instead of the talking rig.

### A1. Idle breathing + blinking (loops, every seated guest and idle elders)

Parts: torso-group, upper arms, eyes. Random start offset per guest (0-3600 ms) so the table does not breathe in sync.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-1800 (io) | torso-group scaleY 1 → 1.012 around torso pivot (80, 142); upper-arm-l +12° → +12.5°, upper-arm-r −12° → −12.5° |
| F2 | 1800-3600 (io) | back to scaleY 1, arms back to rest. Loop. |
| Blink B1 | every 2800-5200 ms (random) | eyes-open → eyes-half (60 ms) → eyes-closed (80 ms) → eyes-half (60 ms) → eyes-open. 15% chance of a double blink |
| Glance G1 | every 6-9 s (random) | head rotate 0 → ±3° (300 ms, io), hold 900 ms, back 300 ms |

Loops: yes. Static: F1 start, eyes-open, no blink.

### A2. Sitting down (once, 900 ms)

Parts: whole figure, torso-group, upper arms, mouth, brows, `art/extra/dust-puff.webp`.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-200 (out) | figure translateY −48 → −40, opacity 0 → 1; upper-arm-l +35°, upper-arm-r −35° (arms out for balance); forearms 0° |
| F2 | 200-380 (in) | figure translateY −40 → +4 (drops onto the seat); mouth-open, brows-raised |
| F3 | 380-460 | squash: torso-group scaleY 0.94, scaleX 1.03; dust-puff appears centred at figure (128, 330), scale 0.4 → 1, opacity 0 → 0.9 |
| F4 | 460-620 (out) | rebound: torso-group scaleY 1.03 → 1, figure y +4 → 0; dust scale 1 → 1.4, opacity 0.9 → 0.4; arms ease toward rest |
| F5 | 620-900 (io) | rest pose; mouth-smile, brows-neutral; dust opacity → 0 and removed |

Loops: no. Static: F5 (rest pose, smile), no dust.

### A3. Putting the dish down (once, 1100 ms, after choosing a dish)

Parts: torso-group, head, upper arms, forearm-*-hold, dish sprite. The dish (256 sprite shown at about 70 px) is a child of the figure while held.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-250 (out) | swap forearms to `hold`; upper-arm-l −20°, upper-arm-r +20°, forearm-l −60°, forearm-r +60° (hands meet in front of the chest); dish fades in at figure (128, 245), scale 0.8 |
| F2 | 250-650 (io) | lean in: torso-group scaleY 0.96, translateY +4·d; head translateY +6·d; upper-arm-l −35°, upper-arm-r +35°, forearm-l −20°, forearm-r +20°; dish moves to its plate spot (figure (128, 372)·d side), scale 0.8 → 1.0 |
| F3 | 650-750 (spring) | dish lands: scale 1.04 → 1; reparent dish to the cloth; at 700 swap forearms to `rest`; 2 steam wisps start (A14) on hot dishes |
| F4 | 750-1100 (io) | back to rest pose; mouth-smile; head nod +2° → 0 |

Loops: no. Static: dish on its plate, rest pose, smile.

### A4. Offer gesture (in 450 ms, hold loop, out 400 ms)

Parts: gesturing upper arm + `forearm-*-offer`, torso-group, head, eyes, brows, mouth. Values for the R arm; mirror signs for L.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-150 (out) | anticipation: upper-arm-r −12° → −18°; head −2° |
| F2 | 150-450 (spring) | at 150 swap `forearm-r-offer`; upper-arm-r → +30°, forearm-r → −10° (palm up toward the kabab plate); torso-group rotate +2°; head +6° (generous tilt); eyes-half, brows-raised, mouth-smile |
| F3 (hold) | loop 1200 | hand bob: forearm-r −10° → −12° → −10° (io) while waiting |
| F4 (out) | 400 (io) | back to rest, swap `forearm-r-rest` at the end, mouth-neutral |

Loops: only F3. Static: F2 end pose.

### A5. Grab gesture (550 ms)

Parts: gesturing upper arm + `forearm-*-grab`, torso-group, head, eyes, brows, mouth.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-120 (out) | anticipation: torso-group rotate −3°; upper-arm-r −22°; eyes-half, brows-angry |
| F2 | 120-260 (in, fast) | swap `forearm-r-grab`; upper-arm-r → +45°, forearm-r → −25°; torso-group rotate +4°, translateY +4·d; mouth-open |
| F3 | 260-360 | hold on the kabab: forearm-r shake ±1° every 50 ms |
| F4 | 360-550 (out) | pull back: upper-arm-r → +10°, forearm-r → +60° (hand to chest); torso back to 0; mouth-smile (smug), brows-raised |

Loops: no. Static: F2 end pose.

### A6. Bowl lifting + plate turning (the reveal, 1000 ms, then A7, A8 or A9)

Parts: `steel-bowl`, `kabab-plate`, `kabab-whole`, the two guests, each guest's answer chip (drawn in code).

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-200 | suspense: bowl rotate +2° → −2° → 0 (two 100 ms wiggles) |
| F2 | 200-550 (out) | lift: bowl scale 1 → 1.18, translate (−8, −24); its drop-shadow offset 6 → 18 px, blur 6 → 14 px, opacity .35 → .2 (it is rising toward the camera) |
| F3 | 550-800 (io) | bowl moves aside to (−90, −30) from the plate centre, rotate −20°, scale 1.18 → 1.05 |
| F4 | 650-950 | plate turning: each guest's answer chip flips: rotateY 0 → 90° (150 ms, in), swap face (offer / grab), 90° → 0 (150 ms, out). The kabab plate turns a quarter wobble: rotate 0 → −8° → 0 |
| F5 | 800-1000 | bowl opacity 1 → 0, removed. At 800 both guests start their gesture: A4 (offer) or A5 (grab) |
| → | 1000 | result: A7 (both offered), A8 (one grabbed), A9 + A10 (both grabbed) |

Loops: no. Static: bowl hidden, chips face up, final result state of A7/A8/A10.

### A7. Kabab splitting (both offered, 1300 ms)

Parts: `kabab-whole`, `kabab-half-a`, `kabab-half-b`, `crumbs-sheet`, `sparkle`, both guests' faces. The halves are drawn with a base rotation of +90° so the left half becomes the top half and the right half the bottom half.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-200 (io) | both offer hands hover (A4 F3); kabab-whole scale 1 → 1.06 |
| F2 | 200-300 | crack: swap kabab-whole → half-a + half-b at the same spot; 6 crumbs burst from the centre to radius 30 px, random rotation, opacity 1 → 0 over 500 ms |
| F3 | 300-700 (out) | half-a translate (0, −28), rotate +90° − 8°; half-b translate (0, +28), rotate +90° + 8° |
| F4 | 700-1200 (io) | half-a slides to the top guest's plate (0, −D), half-b to the bottom guest's plate (0, +D), both scale → 0.8; both guests: eyes-closed, mouth-smile, head nod +3° (900-1200); offer hands return (A4 F4) |
| F5 | 1200-1300 | halves settle (scale 0.82 → 0.8); sparkle at the plate centre scale 0 → 1 → 0, rotate 0 → 45° |

Loops: no. Static: halves on both plates, both guests smiling.

### A8. Kabab sliding to the grabber (one grabbed, 1100 ms)

Parts: `kabab-whole`, `crumbs`, both guests. `G` = +1 if the grabber is the bottom guest, −1 if the top guest.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-150 | grabber's hand arrives over the kabab (A5 F2); the offerer's hand is still out (A4 F3) |
| F2 | 150-600 (io) | kabab translate (0, 0) → (0, G·D) with 6% overshoot, rotate 0 → +25°; drop 3 crumbs along the path at 250, 380 and 500 ms (they stay and fade over 2 s) |
| F3 | 600-750 (spring) | kabab lands on the grabber's plate: scale 1 → 0.9 → 0.85 |
| F4 | 300-1100 | offerer: mouth-shocked (300-700), at 450 swap forearm to `rest` and let the arm drop slowly (300 ms), at 800 brows-angry + eyes-half + mouth-neutral, head rotate 5° toward the grabber |
| F5 | 600-1100 | grabber: A5 F4 (smug), eyes-half, brows-raised, mouth-smile |

Loops: no. Static: kabab on the grabber's plate; offerer annoyed face, grabber smug face.

### A9. Both grabbing, kabab flies (900 ms, then A10)

Parts: both guests (grab arms), `kabab-whole`, its drop-shadow. `Δx` = random ±(60-120) px; `L` = (Δx, random ±20).

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-150 | both guests' hands arrive (A5 F2) |
| F2 | 150-300 | tug of war: kabab scaleX 1.1, scaleY 0.92; kabab x shake ±3 px every 50 ms; both mouth-open, brows-angry |
| F3 | 300-420 (out) | slip: both upper arms jerk back 15° outward; kabab launches: scale 1 → 1.35, rotate 0 → 200°, translate to (Δx/2, −40); shadow offset 6 → 30 px, blur 6 → 20 px, opacity .35 → .12 |
| F4 | 420-650 (out) | apex: scale 1.35 → 1.5, rotate → 420° |
| F5 | 650-900 (in) | falls: scale 1.5 → 1.0, rotate → 560°, translate to L; shadow back to normal. Both guests: mouth-shocked, brows-raised, head rotate ±6° following the kabab; arms back to rest |

Loops: no. Static: skip to the A10 static frame.

### A10. Falling + stain spreading (1500 ms, right after A9)

Parts: `kabab-whole` → `kabab-fallen`, `stain-1/2/3`, `crumbs-sheet`, both guests. The stain is saved (position, variant, rotation, scale) and drawn forever.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-80 | impact: swap to `kabab-fallen`; squash scaleX 1.18, scaleY 0.82; 8 crumbs burst to radius 40 px |
| F2 | 0-700 (out) | stain (random variant 1-3, random rotation 0-360°, random scale 0.9-1.15) at L under the kabab, `mix-blend-mode: multiply`: scale 0.2 → 1.0, opacity 0 → 0.85 |
| F3 | 80-300 (spring) | kabab un-squash to scale 1, small hop translateY −6 → 0 |
| F4 | 600-1300 (in) | kabab slides off the nearest long edge onto the "floor": translate past the border + 60 px, rotate +40°, opacity 1 → 0 in the last 200 ms; then removed |
| F5 | 100-1500 | both guests: mouth-shocked until 900, then mouth-neutral + brows-angry + eyes-half, heads rotate 4° toward each other (glare). At 400 the elder appears (A11) |

Loops: no. Static: stain at full size, no kabab, both guests with angry brows.

### A11. Elders talking (loops while the line is shown)

Parts: elder rig (section 2), mouth-small / open / neutral / smile, gesture forearms, props.

Entry: the elder's panel slides up 16 px and fades in (200 ms, out). Exit: fades out 200 ms.

Mouth cycle (all elders, loops while the text is typing): small 100 → open 120 → small 90 → neutral 80 → open 140 → small 100 → neutral 160 (= 790 ms). Shuffle two neighbours each loop so it does not look mechanical. When the text finishes, hold the expression's mouth from 2.3.

| Elder / gesture | Frames |
|---|---|
| Dadi, dramatic despair | F1 0-250 (out): swap `forearm-l-forehead`, upper-arm-l −95°, head −10°, torso-group rotate −4°, eyes-closed, brows-sad, mouth-wail. F2 loop 1400 ms (io): torso −4° ↔ −6°, head −10° ↔ −13°. Every second loop swap forearm-r to `chador` for 600 ms (dabs her eyes) |
| Dadi, disappointed | F1 0-300: eyes-half, brows-sad, head +8°. F2 loop 1600 ms: head shake +5° ↔ +11° (io), mouth-frown between phrases |
| Ammi, sharp with chappal | F1 0-200 (spring): swap `forearm-r-chappal`, upper-arm-r −70°, forearm-r +40°, eyes-narrow, brows-angry, torso-group rotate +3°. F2 loop: forearm-r +40° → +52° → +40° (260 ms each, io) x3, then hold 600 ms; `chappal` prop rotates ±10° around its grip pivot (20, 60), 80 ms behind the forearm (follow-through). The chappal is never thrown |
| Ammi, smug comparison | eyes-side, brows-raised, mouth-smirk, `forearm-l-hip` with upper-arm-l +25°; loop 2000 ms: head +5° ↔ +2° |
| Chacha, lecturing finger | F1 0-250 (out): swap `forearm-r-finger`, upper-arm-r −60°, forearm-r +70°, brows-raised. F2 loop: forearm-r +62° ↔ +78° every 180 ms, 4 wags, then pause 500 ms; head nods ±2° on every second wag; eyes-closed on every fourth wag (self-important) |
| Chacha, smug | eyes-side, mouth-smirk, `glasses` translateY 0 → +3 (slides down the nose, 300 ms), `forearm-l-watch` taps: forearm-l −5° ↔ 0° every 250 ms |

Which gesture per situation (default; the situation pictures in section 2 match):

| Situation | Dadi | Ammi | Chacha |
|---|---|---|---|
| split | proud | smug | lecturing |
| grab, grabber's side | disappointed | sharp with chappal | lecturing |
| grab, victim's side | disappointed (kind) | sharp (at the grabber) | lecturing |
| fell | dramatic despair | sharp with chappal | lecturing |
| welcome / empty seat / offline | disappointed | smug | smug (watch) |
| roti puffed | proud | smug | proud |
| roti cloud | disappointed | smug | lecturing |
| roti burnt | dramatic despair | sharp with chappal | lecturing |
| board top / bottom | proud / disappointed | smug / smug | proud / lecturing |

Loops: yes while talking. Static: the matching situation picture, no rig.

### A12. Roti puffing (good roti, 1600 ms)

Parts: `dough-flat`, `roti-cooked`, `roti-puffed` (all clipped to the drawn path with `clip-path: path()` or canvas), `flour-dust`, `sparkle`, `steam-wisp`, Ammi.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-300 (io) | crossfade dough → `roti-cooked` (opacity 0 → 1); flour-dust opacity 1 → 0.4 |
| F2 | 300-700 | 3-5 small bubbles (code: radial gradients) appear at random points, scale 0 → 1, staggered 80 ms |
| F3 | 700-1100 (out) | crossfade → `roti-puffed`; whole roti scale 1 → 1.08; drop-shadow offset 4 → 10 px (it lifts) |
| F4 | 1100-1250 | balloon jiggle: scale 1.08 → 1.05 → 1.07 |
| F5 | 1250-1600 | sparkle at the edge scale 0 → 1 → 0, rotate 45°; 1-2 steam wisps (A14). From 1200 Ammi reacts (`ammi-roti-puffed`, rig: smug) |

Loops: no. Static: `roti-puffed` at scale 1.06, no sparkle.

### A13. Roti burning (2000 ms)

Parts: `roti-cooked`, `roti-burnt`, `smoke-wisp` x3, Ammi.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-300 (io) | as A12 F1 |
| F2 | 300-1200 (linear) | crossfade `roti-cooked` → `roti-burnt` (opacity 0 → 1) |
| F3 | 600-2000 | smoke wisps spawn at 600, 900, 1200 ms at random points on the roti: translateY 0 → −80, scale 0.6 → 1.3, opacity 0 → 0.7 → 0 over 1400 ms, x drift ±10 px (sine) |
| F4 | 1200-1400 (io) | roti curls: scale 1 → 0.97, rotate 0 → −2° |
| F5 | 1000-2000 | Ammi: `ammi-roti-burnt` + rig "sharp with chappal" (fanning) |

Loops: no. Static: `roti-burnt`, one smoke wisp at 50% opacity.

### A13b. Roti cloud (1200 ms)

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-300 | as A12 F1 |
| F2 | 300-800 (spring) | crossfade → `roti-cloud` clipped to the drawn path; scale 1 → 1.05 → 1 with skewX ±2° wobble |
| F3 | 800-1200 | flour-dust puff: opacity 0 → 0.6 → 0, scale 1 → 1.15. Ammi: `ammi-roti-cloud` |

Loops: no. Static: `roti-cloud` at scale 1.

### A14. Steam over hot dishes and chai (loops)

Parts: `steam-wisp` x2 per dish. Period 2400 ms, second wisp offset 1200 ms: translateY 0 → −40, scaleX 1 → 1.3, opacity 0 → 0.6 → 0, x sine ±4 px. Hot dishes: karahis, nihari, haleem, paye, chai, qehwa, sheer chai, doodh jalebi, daals and curries.

Loops: yes. Static: no steam.

### A15. Changing seats (walking along the table)

Parts: whole figure, torso-group, upper arms, `dust-puff`.

| Frame | Time (ms) | What happens |
|---|---|---|
| F1 | 0-150 | crouch: torso-group scaleY 0.95 |
| F2 | 150 + 300 per hop | hops along x toward the new seat (one hop per 60 px): each hop translateY 0 → −18 → 0 (sine), rotate +3° / −3° alternating; arms out ±15° |
| F3 | last 150 | land: A2 F3-F5 shortened to 300 ms (squash, dust, settle) |

If the new seat is more than 3 places away: fade out 200 ms, the table scrolls smoothly to the new seat, then play A2 there. Loops: no. Static: figure appears at the new seat.

### A16. Guest reactions (reusable, 400 ms each)

| Reaction | Parts |
|---|---|
| Happy | eyes-closed, mouth-smile, head nod +3° twice (200 ms each) |
| Shocked | mouth-shocked, brows-raised, eyes-open, head −3°, torso-group translateY −2 |
| Annoyed | brows-angry, eyes-half, mouth-neutral, head rotate 4° toward the other guest |

Static: the end expression.

### A17. Empty seat invite (loops)

`cushion-share` scale 1 → 1.03 → 1 every 2000 ms (io), its chai steams (A14). Static: no pulse.

### A18. Fly visits an old stain (optional, loops rarely)

Every 20-40 s one stain older than a day gets a visit: `fly` follows a random curvy path (3 s), lands on the stain (2 s, tiny ±2° jitter), leaves off-screen (1 s). Static: never shown.
