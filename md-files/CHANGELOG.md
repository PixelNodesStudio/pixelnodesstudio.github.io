# CHANGELOG
Son yeniləmə: 2026-11-26, nə dəyişdi: redesign jurnalı başladı
Əhatə etdiyi fayllar: bütün repo
Xülasə: Ən yeni yuxarıda. Hər dəyişiklik bir sətir: tarix — nə — harada.

- 2026-12-04 — **v2 dizayn canlıya çıxdı**: `redesign/2026-12` → `main` (fast-forward), push, GitHub Actions yayımı — GitHub
- 2026-12-04 — Oyun adları `lang="en"` (AZ-da da CARD KINGDOM, KİNGDOM yox); treyler play ikonu optik mərkəzə (əlavə sürüşmə silindi, ikon 42%) — `code/js/main.js`, `code/css/style.css`
- 2026-12-04 — Windows Firewall: Node.js üçün Private şəbəkədə TCP 3000 icazəsi (komanda linki bloklanırdı) — sistem ayarı, repoda fayl yoxdur
- 2026-12-04 — Komanda üçün şəbəkədə açılan server: `START-LOCAL-TEAM.bat`, `HOST=0.0.0.0` dəstəyi, IP-ləri göstərir — `START-LOCAL-TEAM.bat`, `code/backend/dev-server.js`
- 2026-12-04 — Treyler: YouTube (klikdən sonra, youtube-nocookie), play düyməsi işlək `<button>` oldu və mərkəzləndi; Privacy/Cookies YouTube bölməsi (EN/AZ) — `code/index.html`, `code/js/main.js`, `code/css/style.css`, `code/content/games.json`, hüquqi səhifələr
- 2026-12-04 — **v2 dizayn (lokal, branch `redesign/2026-12`)**: ulduzlu fon + parallax + siçan bürcü, bölmə rəng keçidləri, yeni header loqosu, CK hero əsas giriş (Watch trailer, üzən ox), trailer bölməsi (video gözləyir), featured + game jam kartları, yeni About, Team + Follow the development, tünd Contact — `code/js/sky.js`, `code/index.html`, `code/css/style.css`, `code/js/main.js`, `code/content/*.json`, `docs/images/brand/pixelnodes-mark*`
- 2026-11-27 — Favicon: kökdə /favicon.ico (16/32/48), 96 və 192px PNG, bütün səhifələrdə link-lər; Google axtarışındakı köhnə ikonun yenilənməsi üçün — `code/favicon.ico`, `docs/images/brand/`, `code/index.html`, hüquqi səhifələr, `code/404.html`
- 2026-11-27 — **Sayt canlıya çıxdı**: `main` force push, Pages Source → GitHub Actions, workflow uğurlu; canlı Lighthouse 100×4 — GitHub
- 2026-11-27 — Canlıya çıxış hazırlığı: `build.js` (code/+docs/ → dist/), GitHub Actions yayımı, `npm run build`; canlı form mailto rejimi; Privacy Policy formun real işləməsinə uyğunlaşdı — `.github/workflows/deploy.yml`, `code/backend/build.js`, `code/js/config.js`, `code/js/main.js`, `code/privacy-policy/`, `package.json`
- 2026-11-27 — Hüquqi səhifələr Azərbaycan dilinə tərcümə olundu (EN/AZ blokları, səhifə başlığı da dəyişir); 404 başlığı tərcümə olundu; EN-də "İ" problemi aradan qalxdı — `code/privacy-policy/`, `code/terms-of-service/`, `code/cookies-policy/`, `code/404.html`, `code/js/main.js`
- 2026-11-27 — Bilet PDF-ləri bütün lokal git tarixçəsindən silindi (`main` + `redesign/2026-11` yenidən yazıldı, commit kodları dəyişdi); GitHub üçün force push lazımdır — git tarixçəsi
- 2026-11-27 — "Pixel Nodes" → "PixelNodes"; AZ böyük hərfdə "PIXELNODES" (brend `<span lang="en">` ilə qorunur) — `code/content/about.json`, `code/index.html`, `code/js/main.js`
- 2026-11-27 — resource/ commit olundu (116MB orijinal xaric) — `resource/`
- 2026-11-27 — Silindi: köhnə istifadəsiz şəkillər, bilet PDF-ləri, `images/profile/` (surətlər `team/`-da), Font Awesome, Oswald 700, `hero-poster.webp` dublikatı — `docs/`, `code/css/all.min.css`
- 2026-11-27 — Hüquqi səhifələrdə görünən şablon cümlələri silindi (TODO şərhdə qalır) — `code/privacy-policy/`, `code/terms-of-service/`
- 2026-11-27 — Contact: LinkedIn e-poçtun altında; 1023px-dən aşağı tək sütun — `code/index.html`, `code/css/style.css`
- 2026-11-27 — Başlıqlar Saira Extra Condensed 800, menyu/footer başlıqları Oswald 400 (Gill Sans çıxarıldı), menyu 28px — `code/css/fonts.css`, `code/css/style.css`, `docs/fonts/saira-extra-condensed/`
- 2026-11-27 — Komanda adları dilə görə (en/az) — `code/content/team.json`, `code/js/main.js`
- 2026-11-27 — Card Kingdom Steam linki (Wishlist + Learn more) — `code/content/games.json`
- 2026-11-26 — Menyu indikatoru gec yüklənən fontda da düzgün yerində (ResizeObserver) — `code/js/main.js`
- 2026-11-26 — Böyük oyun örtükləri üçün yüngül WebP (köhnə fayllar fallback), "Learn more" linklərinə gizli oyun adı (SEO 100) — `docs/images/games/`, `code/content/games.json`, `code/js/main.js`, `code/css/style.css`
- 2026-11-26 — md-fayl sistemi, CLAUDE.md, hesabatlar yazıldı — `md-files/`, `CLAUDE.md`
- 2026-11-26 — Poster kadrı yazısız kadrla əvəz olundu; CK mətn bloku bir az yuxarı (videonun öz yazıları ilə üst-üstə düşməsin) — `docs/images/games/card-kingdom/`, `code/css/style.css`
- 2026-11-26 — Köhnə `#team` linki `#about`-a yönləndirilir (hashchange da) — `code/js/main.js`
- 2026-11-26 — Hüquqi səhifələr (qaralama), 404, sitemap, robots — `code/privacy-policy/`, `code/terms-of-service/`, `code/cookies-policy/`, `code/404.html`, `code/sitemap.xml`, `code/robots.txt`
- 2026-11-26 — Yeni dizayn: header/indikator/scroll-spy, Home, CK video hero, Featured Games, About+Team, Contact, Footer; kursor bug-ı düzəldi — `code/index.html`, `code/css/style.css`, `code/css/fonts.css`, `code/js/main.js` (köhnə `script.js` əvəzinə)
- 2026-11-26 — Oyunlar, komanda, About mətni JSON-a köçdü; form testləri — `code/content/`, `code/js/config.js`, `code/backend/test-contact.js`
- 2026-11-26 — Yeni assetlər: loqo, favicon, constellation, CK art, sıxılmış trailer, Inter/Oswald — `docs/images/*`, `docs/video/`, `docs/fonts/inter|oswald`
- 2026-11-26 — Qovluqlar köçdü (görünüş dəyişmədi), lokal server, START-LOCAL.bat, .gitignore, .env.example — `code/`, `docs/`, kök
