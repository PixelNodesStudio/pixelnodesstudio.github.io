# Design system
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: düymə sistemi, divider, rənglər
Əhatə etdiyi fayllar: `code/css/style.css` (bölmə 1-8, 17-18), `code/css/fonts.css`
Xülasə: Bütün rənglər, ölçülər və fontlar CSS dəyişənlərindədir. 1920px enində dəyərlər PDF-in piksel ölçülərinə bərabərdir, `clamp()` kiçik ekranlarda kiçildir.

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- **Düymə sistemi:** `.btn--primary` = dolu sarı + qara yazı, hover/focus-da 4px qalxır və sarı parıltı (Wishlist, Send). `.btn` = şəffaf + 2px ağ çərçivə, hover-də sarı dolur (Watch trailer, Join our Discord). İkonlar `<svg><use>` ilə, mətn ayrıca `<span>`-da (dil dəyişəndə ikon itməsin).
- **Divider** (`.divider`): ortada parıldayan 4 guşəli sarı ulduz, iki tərəfdə kənara doğru sönən sarı xətlər.
- Konteyner 1600px, gutter clamp(20px, 4.2vw, 80px). Kartlar tünd yarımşəffaf, radius 20px.
- Ulduzlu fon və rəng keçidləri: `sky-background.md`.

## Rənglər (`:root`)
`--color-bg #000` · `--color-bg-alt #0a0a0a` (komanda zolağı, footer) · `--color-accent #FFB700` · `--color-text #FFF` · `--color-text-muted #858585` (nav default, ikinci dərəcəli mətn; qara fonda 5.9:1) · `--color-text-soft #c9c9c9` · `--color-card-dark #1f1f1f` · `--color-icon-btn #3a3a3a` · `--color-card-light #FFF` · `--color-ink #111` / `--color-ink-muted #4d4d4d` (ağ kartda mətn; #858585 ağda istifadə olunmur) · `--color-error #c62828` · `--color-success #1b7a3a`.

## Fontlar (hamısı SIL OFL, özümüzdə)
- Başlıqlar: `--font-display` = 'Saira Extra Condensed', 'Arial Narrow', sans-serif — **ExtraBold 800** (`.title`, `.about__statement`, `.legal h2`).
- Menyu + footer başlıqları + dil düyməsi: `--font-nav` = 'Oswald', 'Arial Narrow', sans-serif — **Regular 400**.
- Qalan hər şey: Inter 400/500/600/700.
- Hər font latin + latin-ext alt dəsti ilə (Azərbaycan hərfləri ə, ğ, ş, İ, ı — AZ rejimində yoxlanıb).
- Gill Sans MT istifadə olunmur (istifadəçi qərarı 2026-11-27: lisenziya + AZ hərfləri).
- Preload: `saira-extra-condensed-latin-800`, `inter-latin-400`. Google Fonts yoxdur.
- Mənbə: istifadəçi `resource/Saira_Extra_Condensed/` və `resource/Oswald/` verdi; woff2 versiyalar eyni fontun @fontsource paketlərindən.

## Ölçülər
`--fs-title` 96px · `--fs-statement` 128px · `--fs-nav` 28px · `--fs-btn` 32px · `--fs-lg` 24px · `--fs-md` 20px · `--fs-sm` 18px (hamısı @1920). `--header-h` clamp(64px, 5.6vw, 108px). `--gutter` clamp(16px, 6.25vw, 120px). `--container` 1470px (kartlar). Radius kart 16px, input 10px.

## Brend adı
Həmişə "PixelNodes" (bitişik). Böyük hərflə həm EN, həm AZ-da "PIXELNODES" — `protectBrand()` (`main.js`) bunu avtomatik təmin edir; yeni mətndə yalnız bitişik yazmaq kifayətdir.

## Başlıq üslubu
`.title` + son söz `<span class="accent">`. Nümunə: `Featured <span class="accent">Games</span>`. About-da istisna: `PIXELNODES` sarı, `TEAM` ağ (PDF).

## Düymələr (`.btn`)
Default: şəffaf, 2px ağ çərçivə, ağ qalın Inter, pill. Hover/focus-visible: fon + çərçivə #FFB700, yazı qara. `.btn--lift` (yalnız Home hero): əlavə `translateY(-4px)` + `0 10px 24px rgba(255,183,0,.35)`, `:active` -3px. `.btn--on-light` (Send): tünd-boz çərçivə. `[aria-disabled=true]`/`:disabled`: 55% şəffaflıq, hover yoxdur, `not-allowed`. Hover qaydaları `@media (hover: hover)` içindədir.

## İkon düymələri (`.icon-btn`)
44px dairə (`--lg` 50px), fon #3a3a3a, ikon ağ; hover/focus: fon #FFB700, ikon qara. İkonlar `index.html` başındakı SVG sprite-dandır (`<use href="#i-linkedin">`), `fill="currentColor"`.

## Kursor
Aydın seçicilər: bütün link/düymə/label[for]/ikon/nav → `pointer`; mətn inputları → `text`; disabled → `not-allowed`. `cursor: none` heç yerdə yoxdur (köhnə bug səbəbi idi).

## Fokus və hərəkət
`:focus-visible` → 2px #FFB700, offset 3px. Keçidlər 200-300ms `cubic-bezier(.22,.61,.36,1)`. `prefers-reduced-motion: reduce` → bütün keçidlər 0ms, smooth scroll yox, video yox.

## Breakpoint-lər
≥1200 desktop · 768-1199 tablet (oyunlar 2, komanda 2 sütun) · ≤960 hero və contact tək sütun · <768 mobil (hamburger, 1 sütun).

## Tez dəyişiklik üçün
Rəng → `:root`. Başlıq ölçüsü → `--fs-title`. Düymə görünüşü → `.btn` blokları (bölmə 7).

## Açıq məsələlər
PDF-dəki düymə çərçivəsi qalınlığı (2px seçildi; istifadəçi düymələri təsdiqlədi).
