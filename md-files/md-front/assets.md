# Assets
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: yeni loqo faylları
Əhatə etdiyi fayllar: `docs/images/`, `docs/fonts/`, `docs/video/`, `resource/` (yalnız oxumaq)
Xülasə: Saytın işlətdiyi hər şəkil, font və video; haradan gəldiyi və vəziyyəti. `resource/`-dakı orijinallara toxunulmayıb, surətlər `docs/`-dadır.

## v2 assetləri (2026-12-04)
| `docs/images/brand/pixelnodes-mark.png` (512, qara fon) + `-160.png` | istifadəçinin söhbətdə göndərdiyi şəkil (bürc, qara fonda) | var (header) |
| `docs/images/brand/pixelnodes-mark-white.png` (512, şəffaf fon) | istifadəçinin göndərdiyi ağ bürc | var (About) |

## Yeni assetlər
| Saytdakı yol (`docs/...`) | Mənbə | Vəziyyət |
|---|---|---|
| images/brand/pixelnodes-logo.png (512) | resource/favicon-512x512.png | var |
| images/brand/pixelnodes-logo-160.png | yuxarıdakından kiçildilib | var (header/footer) |
| `code/favicon.ico` (kök, /favicon.ico) + images/brand/favicon.ico — 16/32/48 bir faylda | favicon-512x512.png-dən | var (Google ilk olaraq /favicon.ico axtarır) |
| images/brand/favicon-32.png, favicon-96.png, favicon-192.png | favicon-512x512.png-dən | var (Google 48-in qatı ölçü tövsiyə edir) |
| images/brand/apple-touch-icon.png (180) | resource/favicon-180x180.png | var |
| images/brand/og-image.jpg (1200x630) | ck-video-part-1.mp4, 9-cu saniyə | var (ixtiyari) |
| images/home/constellation.png (625x556) | resource/big-pixel-nodes-constellation.png | var, tələbdən kiçik (min 1040x920) |
| images/games/card-kingdom/logo.png (562x199) | resource/card-kingdom-text-and-crown.png | var, tələbdən kiçik (min 1200 en) |
| images/games/card-kingdom/cover.webp (642x367, q80 yenidən sıxılıb 27KB) + cover.jpg | resource/card-kingdom-header-capsule.webp | var |
| images/games/legend-of-the-simurg/cover.webp, images/games/truth-or-dare/cover.webp (960w) | köhnə main_capsule.png, truthOrDare.jpeg | var (köhnələr fallback kimi qalır) |
| images/games/card-kingdom/hero-poster(-1280/-1920/-2560).webp, hero-poster.jpg | ck-video-part-1.mp4, 9.0s kadr | var (kadrda siçan oxu var) |
| video/card-kingdom/hero-trailer-part-1(-720).mp4 | resource/ck-video-part-1.mp4 | var, sıxılıb, səssiz |
| video/card-kingdom/hero-trailer-part-2(-720).mp4 | resource/ck-video-part-2.mp4 | var, sıxılıb, səssiz |
| images/team/nurlan-osmanov.png, tahir-yaqubov.png, qazanfar-seferov.png, nijat-aliyev.png | köhnə images/profile/ (nurlan, tahir, qezenfer, nicat) | var, 855x779 (kvadrat deyil) |
| images/team/amina-islam.png, riad-veliyev.png | köhnə profile/ami.png, roroma.png | var (gizli üzvlər) |
| fonts/inter/*.woff2/.woff (400/500/600/700, latin+latin-ext) + OFL.txt | @fontsource/inter 5.1.1 (SIL OFL) | var |
| fonts/oswald/*.woff2/.woff (400) + OFL.txt | resource/Oswald/ (eyni font; woff2 @fontsource/oswald 5.1.1) | var (menyu) |
| fonts/saira-extra-condensed/*.woff2/.woff (800) + OFL.txt | resource/Saira_Extra_Condensed/ (ExtraBold; woff2 @fontsource 5.1.1) | var (başlıqlar) |
| video/card-kingdom/hero-trailer.webm | — | yoxdur (ixtiyari) |

## Köhnə assetlər
Saxlanılan (hələ işlənir): `docs/images/` — rhytmQardas.png, error404.png, towerOfSeveb.png, snakeOnTheLine.png, main_capsule.png və truthOrDare.jpeg (WebP örtüklərin fallback-i).
2026-11-27-də silindi (istifadəçi icazəsi): istifadəsiz şəkillər (steering*, smoke*, Nouvelle-France…, anim_1.gif, xsolla bannerləri və s.), `bilet.pdf`, `biletGANJA.pdf`, köhnə loqo `pixelnodes.png`, `images/profile/` (surətlər `team/`-da), Font Awesome (`fa-*`, `all.min.css`), Oswald 700, `hero-poster.webp` dublikatı. Diqqət: git tarixçəsində qalırlar.

## resource/-da olub istifadə olunmayan
ck-trailer-20.11.2026-5.mp4 (116MB, `.gitignore`-da; əvəzinə part-1/part-2 istifadə olunub), pixel-nodes-website.pdf (yalnız istinad), Oswald.zip və Saira_Extra_Condensed.zip (açılmış versiyaları da var).

## Gözlənilən fayllar
Heç biri məcburi deyil. İstəyə görə: daha böyük constellation, CK loqosu, kvadrat portretlər, yazısız poster.
