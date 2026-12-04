# PROJECT STATE
Son yeniləmə: 2026-12-04, nə dəyişdi: v2 dizayn canlıya çıxdı
Əhatə etdiyi fayllar: bütün repo
Xülasə: PixelNodes studiyasının tək səhifəli saytı (statik HTML/CSS/JS, framework yoxdur) Figma PDF-inə görə yenidən quruldu. Lokalda kiçik Node serveri ilə açılır. Canlı sayta (GitHub Pages, `CNAME` = www.pixelnodesgames.com) heç nə göndərilməyib.

## Qovluq xəritəsi
```
.github/workflows/deploy.yml GitHub Pages-ə avtomatik yayım
CNAME, README.md            kökdə, toxunulmur
CLAUDE.md                   Claude üçün qısa qaydalar
START-LOCAL.bat             iki klik: paketlər + server + brauzer
package.json / -lock        npm (yalnız nodemailer asılılığı)
.env.example                SMTP nümunəsi (.env commit olunmur)
.gitignore / .gitattributes node_modules, .env, local-data, dist, .claude, böyük orijinal video
code/                       saytın kodu (URL kökü "/")
  index.html                ana səhifə
  css/style.css, fonts.css  dizayn + font bəyannamələri
  js/main.js                bütün davranış
  js/config.js              CONTACT_ENDPOINT
  js/contact-validation.js  form qaydaları (brauzer + server ortaq)
  content/*.json            oyunlar, komanda, About mətni
  backend/                  dev-server.js, contact-handler.js, test-contact.js, build.js (kənardan açılmır, sayta düşmür)
  privacy-policy/ terms-of-service/ cookies-policy/  hüquqi səhifələr (qaralama)
  404.html, sitemap.xml, robots.txt
docs/                       incəsənət (URL: /images, /fonts, /video)
  images/ (brand/ home/ team/ games/ + işlənən köhnə oyun örtükləri)
  fonts/ (saira-extra-condensed/, oswald/, inter/)
  video/card-kingdom/       sıxılmış trailer (2 hissə x 1080p/720p)
resource/                   istifadəçinin materialları (yalnız oxumaq; git-dədir, 116MB orijinal video xaric)
md-files/                   sənədlər
local-data/                 dry-run mesajları (gitignore)
dist/                       yığılmış canlı sayt (gitignore; build.js yaradır)
```

## resource/ siyahısı (2026-11-27)
pixel-nodes-website.pdf (dizayn), big-pixel-nodes-constellation.png, card-kingdom-header-capsule.webp, card-kingdom-text-and-crown.png, favicon-180x180.png, favicon-512x512.png, ck-video-part-1.mp4 (44MB), ck-video-part-2.mp4 (35MB), Saira_Extra_Condensed/ (+zip), Oswald/ (+zip), ck-trailer-20.11.2026-5.mp4 (116MB, `.gitignore`-da, commit olunmur). Düymə faylları yoxdur — istifadəçi indiki düymələri təsdiqlədi.

## Hazırkı vəziyyət
Hazır: header (sabit, sarı indikator, scroll-spy, mobil menyu, EN/AZ), Home, Card Kingdom video hero, Featured Games (JSON-dan, CK birinci), About + komanda (JSON-dan, gizlət/göstər), Contact (validasiya, dry-run backend, honeypot, rate limit), footer, 3 hüquqi səhifə, 404, SEO meta, sitemap, robots, kursor düzəlişi.
Yoxlanıb (2026-11-27): 62 avtomatik brauzer yoxlaması (Steam, adlar EN/AZ, fontlar, LinkedIn daxil) + 7 backend testi; Lighthouse mobil 92/100/100/100. Əvvəlki: curl testləri, START-LOCAL.bat sıfırdan (bax `reports/`).

## Placeholder / qalan işlər (gizlətmə!)
- TODO(legal): hüquqi səhifələrdə hüquqşünas qərarı tələb edən bəndlər yalnız HTML şərhi kimi qalır, saytda görünmür (istifadəçi: "səliqəli olsun, şablon görünməsin").
- Oyun təsvirlərinin AZ versiyası yoxdur (EN göstərilir; böyük hərflə yazılmır, ona görə I/İ problemi yaratmır). Hüquqi səhifələr EN + AZ (2026-11-27).
- Komanda portretləri 855x779 (kvadrat deyil), constellation 625x556, CK loqosu 562px — ekranda yaxşıdır, retina üçün böyük versiya yaxşı olardı.
- Poster kadrında oyunun siçan oxu görünür. WebM video yoxdur.
- Safari/iOS və Firefox real cihazda yoxlanmayıb (yalnız Edge/Chromium).
- **Biletlər git tarixçəsindən lokal silindi** (2026-11-27, istifadəçinin istəyi ilə, `main` və `redesign/2026-11` yenidən yazıldı). GitHub-dakı `origin/main`-də hələ var: istifadəçi `main`-i **force push** etməlidir (bax `md-back/deploy-notes.md`). Fork-larda/klonlarda köhnə nüsxə qala bilər.

## Həll olunanlar (2026-11-27)
Steam linki; adlar EN/AZ; Gill Sans əvəzinə Saira Extra Condensed (başlıq) + Oswald (menyu); düymələr olduğu kimi qalır; lazımsız fayllar silindi; About AZ tərcüməsi təsdiqləndi; resource/ commit olundu; LinkedIn əlavə olundu.

## v2 dizayn (2026-12-04)
**Canlıdadır** (2026-12-04, istifadəçinin icazəsi ilə `redesign/2026-12` → `main` fast-forward + push). Əvvəl: lokalda hazırlandı, branch `redesign/2026-12`. Yoxlama: 69 avtomatik test (68 keçdi, 1 test səhvi — video artıq 2-ci hissədə idi), telefon/planşet görünüşü baxılıb. Treyler YouTube-dan (klikdən sonra) qoşulub; video artıq açıqdır (oEmbed 200, 2026-12-04). Komanda `START-LOCAL-TEAM.bat` ilə şəbəkədən baxa bilər. Canlıya çıxış: `redesign/2026-12` → `main` merge + push (istifadəçinin icazəsi ilə).

## Canlıya çıxış (2026-11-27)
**Sayt canlıdadır** (2026-11-27, 18:15): www.pixelnodesgames.com. Pages Source = GitHub Actions (Claude istifadəçinin icazəsi ilə dəyişdi), custom domain toxunulmayıb. `main` force push olundu (tarixçə yenidən yazılmışdı); sonrakı push-lar adi. Form canlıda mailto. Canlı Lighthouse 100/100/100/100. Canlı yoxlama: 60/62 (2 fərq mailto rejimindən), hüquqi səhifələr hamısı keçdi.

## Açıq suallar istifadəçiyə
1. Gələcəkdə form xidməti qoşulsunmu (indi mailto).

## Dizayndan əvvəlki vəziyyət (2026-11-26, commit d35aa74)
- Stack: statik `index.html` + `css/style.css` + `js/script.js`, Font Awesome (lokal), Poppins (Google Fonts CDN), particles.js (jsdelivr CDN, yüklənirdi amma heç vaxt işə salınmırdı). `package-lock.json` boş idi. Hosting: GitHub Pages (`CNAME`).
- Bölmələr: Home (bənövşəyi "Crafting Epic Gaming Experiences", Explore/Get in Touch), Games (Portfolio, All/Mobile/PC/Console filtri, 6 oyun JS içində hardcode), Team (6 nəfər, JS-də hardcode), Contact (e-poçt, LinkedIn, Website kartları; Instagram, Discord; form `mailto:` açırdı), Footer (Legal linkləri `#`-a gedirdi).
- Funksiyalar: EN/AZ dəyişmə (`data-en`/`data-az`, yadda saxlanmırdı), mobil hamburger, scroll-da aktiv link, animasiyalar.
- Kursor bug-ı: `a, button, .filter-btn, .menu-toggle, .lang-switcher { cursor: none }` + CSS-i olmayan `.cursor` div-ləri → kursor yox olurdu.
- Cookie/storage: heç biri (localStorage sətri şərhdə idi). Analitika yox.
- Xətalı linklər: Nurlan GitHub (`https://github.https://github.com/...`), Nijat LinkedIn (`hhttps://`) — yeni versiyada düzəldildi.
- Bu funksiyaların yeni yeri: dil → header; filtr → `platforms` sahəsi saxlanıb, vizual yoxdur; form → `/api/contact` (+ uğursuzluqda mailto linki); Amina Islam, Riad Veliyev → `team.json`-da `visible: false`.
