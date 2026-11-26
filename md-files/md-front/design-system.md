# Design system
Son yeniləmə: 2026-11-26, nə dəyişdi: ilk versiya
Əhatə etdiyi fayllar: `code/css/style.css` (bölmə 1-8, 17-18), `code/css/fonts.css`
Xülasə: Bütün rənglər, ölçülər və fontlar CSS dəyişənlərindədir. 1920px enində dəyərlər PDF-in piksel ölçülərinə bərabərdir, `clamp()` kiçik ekranlarda kiçildir.

## Rənglər (`:root`)
`--color-bg #000` · `--color-bg-alt #0a0a0a` (komanda zolağı, footer) · `--color-accent #FFB700` · `--color-text #FFF` · `--color-text-muted #858585` (nav default, ikinci dərəcəli mətn; qara fonda 5.9:1) · `--color-text-soft #c9c9c9` · `--color-card-dark #1f1f1f` · `--color-icon-btn #3a3a3a` · `--color-card-light #FFF` · `--color-ink #111` / `--color-ink-muted #4d4d4d` (ağ kartda mətn; #858585 ağda istifadə olunmur) · `--color-error #c62828` · `--color-success #1b7a3a`.

## Fontlar
- Başlıqlar: `--font-display` = 'Gill Sans MT Ext Condensed Bold', 'Oswald', 'Arial Narrow', sans-serif (700, `font-synthesis: none`).
- Menyu + footer başlıqları: `--font-nav` = 'Gill Sans MT Condensed', 'Oswald', ...
- Qalan hər şey: Inter 400/500/600/700 (self-host, latin + latin-ext → Azərbaycan hərfləri var).
- Gill Sans fayl yoxdur (TODO(asset)): `fonts.css` yalnız `local()` istifadə edir. Fayllar gələndə `src`-ə `url('/fonts/gill-sans/...woff2')` əlavə et, preload-u Oswald-dan Gill-ə dəyiş (`code/index.html` head). **Commit-dən əvvəl istifadəçiyə lisenziyanı xatırlat.**
- Oswald `size-adjust`: başlıq 66%, menyu 80% (ölçmə: Gill Ext Cond eni Oswald-ın ~55%-i, Gill Cond ~78%-i).
- Google Fonts yoxdur. Preload: `oswald-latin-700`, `inter-latin-400`.

## Ölçülər
`--fs-title` 96px · `--fs-statement` 128px · `--fs-nav` 32px · `--fs-btn` 32px · `--fs-lg` 24px · `--fs-md` 20px · `--fs-sm` 18px (hamısı @1920). `--header-h` clamp(64px, 5.6vw, 108px). `--gutter` clamp(16px, 6.25vw, 120px). `--container` 1470px (kartlar). Radius kart 16px, input 10px.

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
Gill Sans faylları; PDF-dəki düymə çərçivəsi qalınlığı (2px seçildi).
