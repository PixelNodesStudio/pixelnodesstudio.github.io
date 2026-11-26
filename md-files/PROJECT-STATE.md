# PROJECT STATE
Son yeniləmə: 2026-11-26, nə dəyişdi: redesign tətbiq olundu (branch `redesign/2026-11`)
Əhatə etdiyi fayllar: bütün repo
Xülasə: PixelNodes studiyasının tək səhifəli saytı (statik HTML/CSS/JS, framework yoxdur) Figma PDF-inə görə yenidən quruldu. Lokalda kiçik Node serveri ilə açılır. Canlı sayta (GitHub Pages, `CNAME` = www.pixelnodesgames.com) heç nə göndərilməyib.

## Qovluq xəritəsi
```
CNAME, README.md            kökdə, toxunulmur
CLAUDE.md                   Claude üçün qısa qaydalar
START-LOCAL.bat             iki klik: paketlər + server + brauzer
package.json / -lock        npm (yalnız nodemailer asılılığı)
.env.example                SMTP nümunəsi (.env commit olunmur)
.gitignore / .gitattributes node_modules, .env, local-data, dist, .claude, böyük orijinal video
code/                       saytın kodu (URL kökü "/")
  index.html                ana səhifə
  css/style.css, fonts.css  dizayn + font bəyannamələri
  css/all.min.css           köhnə Font Awesome (artıq istifadə olunmur, silinməyib)
  js/main.js                bütün davranış
  js/config.js              CONTACT_ENDPOINT
  js/contact-validation.js  form qaydaları (brauzer + server ortaq)
  content/*.json            oyunlar, komanda, About mətni
  backend/                  dev-server.js, contact-handler.js, test-contact.js (kənardan açılmır)
  privacy-policy/ terms-of-service/ cookies-policy/  hüquqi səhifələr (qaralama)
  404.html, sitemap.xml, robots.txt
docs/                       incəsənət (URL: /images, /fonts, /video)
  images/ (köhnə şəkillər + brand/ home/ team/ games/card-kingdom/)
  fonts/ (köhnə fa-*, inter/, oswald/)
  video/card-kingdom/       sıxılmış trailer (2 hissə x 1080p/720p)
resource/                   istifadəçinin materialları (yalnız oxumaq; git-də deyil)
md-files/                   sənədlər
local-data/                 dry-run mesajları (gitignore)
```

## resource/ siyahısı (2026-11-26)
pixel-nodes-website.pdf (dizayn), big-pixel-nodes-constellation.png, card-kingdom-header-capsule.webp, card-kingdom-text-and-crown.png, favicon-180x180.png, favicon-512x512.png, ck-video-part-1.mp4 (44MB), ck-video-part-2.mp4 (35MB), ck-trailer-20.11.2026-5.mp4 (116MB, `.gitignore`-da). **Yoxdur:** send-button.html, instagram-button.html, discord-button.html, Gill Sans font faylları.

## Hazırkı vəziyyət
Hazır: header (sabit, sarı indikator, scroll-spy, mobil menyu, EN/AZ), Home, Card Kingdom video hero, Featured Games (JSON-dan, CK birinci), About + komanda (JSON-dan, gizlət/göstər), Contact (validasiya, dry-run backend, honeypot, rate limit), footer, 3 hüquqi səhifə, 404, SEO meta, sitemap, robots, kursor düzəlişi.
Yoxlanıb: 58 avtomatik brauzer yoxlaması + 7 backend testi + curl testləri; START-LOCAL.bat sıfırdan; Lighthouse mobil 91/100/100/100 (bax `reports/2026-11-26_2046_yekun-redesign.md`).

## Placeholder / çatışmayanlar (gizlətmə!)
- TODO(steam-url): Card Kingdom Steam ünvanı yoxdur → "Wishlist now!" və CK kartında "Learn more" deaktivdir. Yer: `code/content/games.json` → `steamUrl`.
- TODO(asset): Gill Sans MT veb-font faylları yoxdur. Gill Sans quraşdırılmış kompüterdə (bu PC-də var, Office ilə gəlir) düzgün görünür, digərlərində Oswald ehtiyat fontu. Lisenziya yoxlanmalıdır.
- TODO(user-snippet): Send, Instagram, Discord düymələri müvəqqəti versiyadır (istifadəçi faylları gəlməyib).
- TODO(copy): About AZ tərcüməsi Claude-undur, yoxlanmalıdır. Oyun təsvirlərinin AZ versiyası yoxdur (EN göstərilir). Hüquqi səhifələr yalnız EN.
- TODO(legal): hüquqi səhifələrdə hüquqşünas qərarı tələb edən bəndlər (bax `md-back/legal-and-cookies.md`).
- Komanda adlarının yazılışı (Tahir Yaqubov, Qazanfar Seferov, Nijat Aliyev) PDF-dən götürülüb, təsdiq gözləyir.
- Komanda portretləri 855x779-dur (tələb: kvadrat, min 800x800) — kartda yaxşı görünür, amma yeni versiya istənə bilər.
- Constellation şəkli 625x556-dır (tələb min 1040x920), CK loqosu 562px endədir (tələb min 1200). Böyük ekranda kifayət edir, retina üçün böyük versiya yaxşı olar.
- Poster kadrında oyunun siçan oxu görünür (videodan götürülüb). Yazısız ayrıca poster istənə bilər.
- WebM video versiyası hazırlanmayıb (H.264 MP4 bütün brauzerlərdə işləyir).
- Safari/iOS və Firefox real cihazda yoxlanmayıb (yalnız Edge/Chromium).

## Açıq suallar istifadəçiyə
1. Card Kingdom Steam linki. 2. Gill Sans veb lisenziyası + fayllar. 3. Düymə fayllarını (`send-button.html` və s.) göndərəcəkmi. 4. Adların yazılışı. 5. Canlı form xidməti seçimi (`md-back/deploy-notes.md`). 6. `docs/images/bilet.pdf`, `biletGANJA.pdf` şəxsi bilet ola bilər — public repoda qalmasını istəyirmi.

## Dizayndan əvvəlki vəziyyət (2026-11-26, commit d35aa74)
- Stack: statik `index.html` + `css/style.css` + `js/script.js`, Font Awesome (lokal), Poppins (Google Fonts CDN), particles.js (jsdelivr CDN, yüklənirdi amma heç vaxt işə salınmırdı). `package-lock.json` boş idi. Hosting: GitHub Pages (`CNAME`).
- Bölmələr: Home (bənövşəyi "Crafting Epic Gaming Experiences", Explore/Get in Touch), Games (Portfolio, All/Mobile/PC/Console filtri, 6 oyun JS içində hardcode), Team (6 nəfər, JS-də hardcode), Contact (e-poçt, LinkedIn, Website kartları; Instagram, Discord; form `mailto:` açırdı), Footer (Legal linkləri `#`-a gedirdi).
- Funksiyalar: EN/AZ dəyişmə (`data-en`/`data-az`, yadda saxlanmırdı), mobil hamburger, scroll-da aktiv link, animasiyalar.
- Kursor bug-ı: `a, button, .filter-btn, .menu-toggle, .lang-switcher { cursor: none }` + CSS-i olmayan `.cursor` div-ləri → kursor yox olurdu.
- Cookie/storage: heç biri (localStorage sətri şərhdə idi). Analitika yox.
- Xətalı linklər: Nurlan GitHub (`https://github.https://github.com/...`), Nijat LinkedIn (`hhttps://`) — yeni versiyada düzəldildi.
- Bu funksiyaların yeni yeri: dil → header; filtr → `platforms` sahəsi saxlanıb, vizual yoxdur; form → `/api/contact` (+ uğursuzluqda mailto linki); Amina Islam, Riad Veliyev → `team.json`-da `visible: false`.
