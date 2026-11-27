# Canlıya çıxış (yayım)
Son yeniləmə: 2026-11-27, nə dəyişdi: GitHub Actions ilə yayım quruldu; form canlıda e-poçt rejimində
Əhatə etdiyi fayllar: `.github/workflows/deploy.yml`, `code/backend/build.js`, `code/js/config.js`, `CNAME`
Xülasə: Sayt GitHub Pages-də işləyir, domen (www.pixelnodesgames.com) artıq ona bağlıdır. Hər dəfə `main` branch-ına push olunanda GitHub saytı özü yığıb yayımlayır. Push yalnız istifadəçinin açıq icazəsi ilə.

## Necə işləyir
1. `main`-ə push → GitHub Actions "Deploy site to GitHub Pages" işə düşür.
2. Addımlar: form testi (`test-contact.js`) → `node code/backend/build.js` → `dist/` → Pages-ə yükləmə → yayım.
3. `build.js`: `code/` (backend-siz) → `dist/`, `docs/images|fonts|video` → `dist/images|fonts|video`, `CNAME` + `.nojekyll`, və `dist/js/config.js`-də `CONTACT_ENDPOINT: ''` (form canlıda e-poçt proqramını açır).
4. `resource/`, `md-files/`, `code/backend/` sayta düşmür.
Lokal yoxlama: `npm run build`, sonra `dist/` qovluğunu istənilən statik serverlə aç.

## Bir dəfəlik GitHub ayarı (istifadəçi edir)
Repo → Settings → Pages → "Build and deployment" → Source: **GitHub Actions**. "Custom domain" sahəsində `www.pixelnodesgames.com` qalmalıdır, "Enforce HTTPS" işarəli olsun.
Diqqət: Source hələ "Deploy from a branch" ikən yeni `main` push olunsa, sayt sınar (kökdə `index.html` yoxdur). Ona görə əvvəl ayar, sonra push.

## Tarixçə yenidən yazılıb (2026-11-27)
Biletlər tarixçədən silindiyi üçün ilk push `main` üçün **force push** olmalıdır (`git push --force-with-lease origin main`). Sonrakı push-lar adi olacaq. Komandada repo-nu klonlayanlar yenidən klonlamalıdır.

## Əlaqə formu canlıda
İstifadəçi seçimi (2026-11-27): **hələlik e-poçt proqramı açılsın** (mailto). Sayt serversiz işləyir; mesaj ziyarətçinin öz e-poçt hesabından gedir. Privacy Policy buna uyğun yazılıb.
Sonra xidmət qoşmaq istəsək:
- **A. Hazır form xidməti (Web3Forms, Formspree)** — 10-15 dəqiqə, pulsuz planda ayda məhdud mesaj, istifadəçi hesab/açar alır. Sonra `build.js`-də `LIVE_CONTACT_ENDPOINT` (və ya workflow-da env) və form göndərmə formatı uyğunlaşdırılır, Privacy Policy-də xidmət adı yazılır.
- **B. Öz serverless funksiyamız** — `contact-handler.js` təkrar istifadə olunur, 1-2 saat, hesab lazımdır.

## Yoxlama siyahısı (hər böyük yayımdan əvvəl)
`npm test` keçir; `npm run build` xətasız; `dist/` statik serverdə açılır; `CNAME` dəyişməyib; böyük fayllar <25MB; sirr yoxdur. Yayımdan sonra: canlı saytda ana səhifə, video, hüquqi səhifələr, EN/AZ.
