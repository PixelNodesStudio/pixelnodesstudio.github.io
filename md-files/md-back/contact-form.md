# Contact form (server tərəfi)
Son yeniləmə: 2026-11-27, nə dəyişdi: canlıda mailto
Əhatə etdiyi fayllar: `code/backend/contact-handler.js`, `code/backend/dev-server.js`, `code/js/contact-validation.js`, `code/backend/test-contact.js`, `.env.example`
Xülasə: Form mesajı lokal serverə gedir. Default rejimdə heç bir e-poçt getmir, mesaj yalnız `local-data/messages.log` faylına yazılır. Real göndərmə yalnız istifadəçi `.env` faylını doldurub istəsə.

## Endpoint: `POST /api/contact`
Body (JSON, ≤16KB): `name, email, subject, message, website (honeypot), lang`.
Ardıcıllıq (`handleContact`): obyekt yoxlaması → IP üzrə limit (saatda 5, hər sorğu sayılır) → honeypot doludursa `200 {ok:true}` amma heç nə göndərilmir → validasiya → göndərmə.
Cavablar: `200 {ok:true}` · `400 {ok:false, errors:{field:msg}}` · `413` çox böyük · `415` JSON deyil · `405` metod · `429` limit · `500` ümumi mesaj (daxili xəta brauzerə getmir, yalnız konsola qısa).

## Validasiya (brauzer + server eyni fayl)
trim; `name` 2-80, `email` ≤254 + format, `subject` 3-120, `message` 10-3000; tək sətirli sahələrdə CR/LF qadağan (başlıq inyeksiyası); e-poçtun HTML versiyasında hər şey escape olunur. Xəta mesajları EN/AZ.

## Göndərmə rejimləri
- **dry-run (default)**: konsola qısa qeyd + `local-data/messages.log` (JSON sətirlər; gitignore-dadır).
- **smtp**: `.env`-də `CONTACT_MODE=smtp` və `SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO` doludursa `nodemailer` ilə göndərir. Mövzu `[PixelNodes Contact] {subject}`, `Reply-To` = göndərənin e-poçtu. Nəsə çatışmırsa avtomatik dry-run.

## Gmail ilə real göndərmək (sadə dil, yalnız istəsən)
1. Google hesabında "2 addımlı yoxlama"nı aç.
2. Google hesabı → Təhlükəsizlik → "App passwords" (Tətbiq parolları) → yeni parol yarat (16 hərf). Bu sənin adi parolun DEYİL.
3. Layihə qovluğunda `.env.example` faylının surətini çıxar, adını `.env` qoy.
4. İçində: `CONTACT_MODE=smtp`, `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=` Gmail ünvanın, `SMTP_PASS=` 16 hərfli parol.
5. START-LOCAL.bat-ı yenidən aç. `.env` heç vaxt GitHub-a getmir.

## Test
`npm test` (7 qrup yoxlama, server lazım deyil). Curl ilə yoxlanılıb: düzgün → 200 + log; səhv → 400 + sahə xətaları; honeypot → 200, log yazılmır; 6-cı sorğu → 429; JSON olmayan → 415; 20KB → 413; GET → 405.

## Canlıda
GitHub Pages server kodu işlətmir. İstifadəçi seçimi: hələlik form e-poçt proqramını açır (mailto, `build.js` canlı `config.js`-i belə yazır). Xidmət variantları `deploy-notes.md`-də. `handleContact` saf funksiyadır, serverless funksiyada təkrar istifadə oluna bilər. Captcha yoxdur (əlavə etməzdən əvvəl istifadəçidən soruş).
