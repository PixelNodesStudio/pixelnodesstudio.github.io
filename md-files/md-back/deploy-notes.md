# Canlıya çıxış planı (YALNIZ PLAN — icra olunmur)
Son yeniləmə: 2026-11-27, nə dəyişdi: tarixçə yenidən yazıldı: force push lazımdır
Əhatə etdiyi fayllar: `CNAME`, `code/`, `docs/`, `code/js/config.js`
Xülasə: Yeni saytı canlıya çıxarmaq üçün iki məsələ həll olunmalıdır: (1) faylların düzülüşü, (2) əlaqə formasının canlıda işləməsi. Bunu istifadəçi deyəndə edəcəyik. Push və deploy yalnız istifadəçinin icazəsi ilə.

## Mühüm xəbərdarlıq
`CNAME` faylı saytın **GitHub Pages**-də olduğunu göstərir. GitHub Pages `index.html`-i repo kökündə axtarır. İndi isə sayt `code/` qovluğundadır, şəkillər `docs/`-dadır. **Bu branch-ı olduğu kimi push etsək canlı sayt sınar** (boş səhifə və ya 404). Ona görə əvvəl "yayım addımı" lazımdır.

## 0. Tarixçə yenidən yazılıb (2026-11-27) — push zamanı diqqət
Biletlər bütün git tarixçəsindən silindiyi üçün lokal `main` və `redesign/2026-11` GitHub-dakı versiyadan ayrılıb.
- `main`-də **"Pull origin" BASMA** — köhnə tarixçəni (biletlərlə) geri qaytarar.
- `main` üçün **force push** lazımdır (GitHub Desktop: Repository menyusu → "Force push origin"). `main`-in məzmunu dəyişməyib (yalnız biletlər çıxıb) → canlı sayt sınmır.
- `redesign/2026-11` yeni branch kimi "Publish branch" ilə göndərilir (canlı sayt `main`-dən işləyir, ona təsir etmir).
- Komandada kimsə repo-nu klonlayıbsa, yenidən klonlamalıdır. Fork-larda köhnə nüsxə qala bilər; GitHub-da köhnə commit-lər kodla bir müddət açıla bilər — tam silinmə üçün GitHub Support-a müraciət etmək olar.
- Ehtiyat nüsxə (bundle, biletlər daxil) Claude-un müvəqqəti qovluğundadır; push uğurlu olandan sonra lazım deyil.

## 1. Yayım addımı (faylların birləşdirilməsi)
Canlı saytda URL-lər belə olmalıdır: `/` → `code/`, `/images` → `docs/images`, `/fonts` → `docs/fonts`, `/video` → `docs/video`. Variantlar:
- **A. GitHub Actions ilə avtomatik yığım (tövsiyə).** Hər push-da GitHub özü `code/` + `docs/images|fonts|video` + `CNAME`-i bir `dist/` qovluğuna yığıb Pages-ə qoyur. Pulsuz. Bir dəfə Pages ayarında "Source: GitHub Actions" seçmək lazımdır. Risk: az; ilk dəfə 10-15 dəqiqəlik qurulum.
- **B. Əl ilə yığım skripti.** Lokal `npm run build` `dist/` yaradır, onu ayrıca `gh-pages` branch-ına qoyuruq. Pulsuz, amma hər dəfə əl ilə.
- **C. Hosting dəyişmək (Netlify/Cloudflare Pages).** Qovluq yönləndirmələri və form/serverless dəstəyi var. Pulsuz planları var, amma yeni hesab və domen DNS dəyişikliyi lazımdır.
Diqqət: `.nojekyll` faylı lazım ola bilər; `resource/` və `md-files/` sayta yüklənməməlidir.

## 2. Əlaqə formu canlıda
GitHub Pages server kodu işlətmir. `config.js` → `CONTACT_ENDPOINT` canlıda xarici ünvana dəyişməlidir. Hazırda xidmət olmasa form xəta verir və istifadəçiyə hazır e-poçt linki göstərir (sayt sınmır).
- **A. Hazır form xidməti (Formspree, Web3Forms, Getform və s.)** — ən sadəsi: 10-15 dəqiqəlik qurulum, pulsuz planda ayda məhdud mesaj (adətən 50-250), hesab lazımdır. Mesajları xidmət saxlayır → Privacy Policy-də adı yazılmalıdır. Honeypot dəstəklənir. **Tövsiyə: başlanğıc üçün bu.**
- **B. Öz serverless funksiyamız (Cloudflare Workers / Netlify Functions / Vercel)** — `contact-handler.js` olduğu kimi işlənir, tam nəzarət, rate limit; e-poçt üçün SMTP və ya e-poçt API (məs. Resend). Pulsuz planlar kifayətdir, qurulum 1-2 saat, hesab + açar lazımdır.
- **C. Yalnız mailto** — heç bir xidmət yox, form e-poçt proqramını açır (köhnə sayt kimi). Pulsuz, amma istifadəçi təcrübəsi zəif.
Hər seçim A3-ə görə istifadəçi ilə razılaşdırılmalıdır.

## 3. Yayımdan əvvəl yoxlama siyahısı
Hüquqi mətnlər hüquqşünasdan keçib (istəyə görə); `resource/` 116MB videosu repoya düşmür (`.gitignore`); silinmiş biletlərin git tarixçəsində qalması barədə qərar; `resource/` və `md-files/` sayta yüklənmir; Lighthouse ölçülüb; canlı form test olunub; `CNAME` dəyişməyib.
