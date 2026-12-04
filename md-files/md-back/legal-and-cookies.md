# Hüquqi səhifələr və cookie
Son yeniləmə: 2026-12-04, nə dəyişdi: YouTube treyleri əlavə olundu
Əhatə etdiyi fayllar: `code/privacy-policy/index.html`, `code/terms-of-service/index.html`, `code/cookies-policy/index.html`, `code/sitemap.xml`
Xülasə: Üç hüquqi səhifənin QARALAMASI hazırdır. Onlar yalnız saytın həqiqətən etdiyini yazır. Hüquqşünas yoxlamalıdır; hüquqi qərar tələb edən yerlər boş saxlanılıb.

## Cookie auditi (2026-11-26, kod yoxlanılıb)
- Cookie: **yoxdur**. Analitika, reklam, izləmə: **yoxdur**.
- Üçüncü tərəf yükləmələri: **yoxdur** (köhnə saytdakı Google Fonts və particles.js CDN çıxarıldı; fontlar özümüzdə). Avtomatik test bunu təsdiqləyir ("no third-party requests").
- Brauzerdə saxlanan: yalnız `localStorage['pn-lang']` (dil seçimi, düyməyə basanda). Funksionaldır → razılıq banneri lazım deyil, Cookies Policy-də cədvəldə yazılıb.
- Nəticə: **cookie banner əlavə olunmadı.** Gələcəkdə analitika əlavə olunsa, banner (Accept/Decline, razılıqsız skript yüklənməsin) lazım olacaq.

## YouTube (2026-12-04)
Treyler YouTube-dan klik-sonra-yüklə (facade) + `youtube-nocookie.com` ilə. Klikdən əvvəl heç bir YouTube sorğusu yoxdur (avtomatik test). Privacy (EN/AZ) "Gameplay trailer (YouTube)" bölməsi, Cookies (EN/AZ) "YouTube trailer" bölməsi əlavə olundu; "we do not use cookies" → "our website does not set cookies itself". Play düyməsinin altında qısa qeyd var. Cookie banner hələ yoxdur — TODO(legal): klik + qeyd AB üçün kifayət edirmi, hüquqşünas təsdiqləsin.

## Rekvizitlər
"Pixelnodes Studio" MMC, pixelnodesofficial@gmail.com.

## TODO(legal) siyahısı (hüquqşünas qərar verməlidir)
Privacy: qeydiyyat ünvanı/nömrəsi və məlumat qoruma kontaktı; canlıda form xidmətinin adı; hosting provayderi (ehtimal GitHub Pages) və onun siyasəti; mesajların saxlanma müddəti; tətbiq olunan qanun (AR fərdi məlumatlar qanunu, AB ziyarətçiləri üçün GDPR) və şikayət hüququ.
Terms: ekran görüntüləri/trailerin mətbuat/fan istifadəsi; məsuliyyətin məhdudlaşdırılması; tətbiq olunan hüquq və yurisdiksiya.
Cookies: razılıq tələbləri barədə ifadənin təsdiqi.

## Görünüş qaydası (istifadəçi, 2026-11-27)
Saytda şablon/boş hissə görünməsin. Ona görə Liability və Governing law bölmələri, qeydiyyat rekvizitləri, hosting adı, form xidməti və qanun bəndləri hələlik yalnız `<!-- TODO(legal) -->` şərhləridir. Qərar veriləndə mətn həmin şərhlərin yerinə yazılır.

## Digər
- Hər səhifənin HTML başında görünməz "DRAFT: hüquqşünas tərəfindən yoxlanmalıdır" şərhi var.
- Hər səhifədə iki versiya var: `<article lang="en" data-lang-block="en">` və `<article lang="az" data-lang-block="az" hidden>`. EN/AZ düyməsi onları dəyişir (`main.js` → `applyLanguage`), səhifə başlığı da `data-title`-dan dəyişir. Hər blokun öz `lang`-ı var: EN-də böyük hərf "I", AZ-da "İ". **Mətni dəyişəndə hər iki versiyanı birlikdə dəyiş.** TODO(legal) şərhləri EN blokundadır, eyni bəndlər AZ-a da aiddir.
- Hər üçü footer-də və `sitemap.xml`-dədir.
- Form canlı xidmətə bağlananda Privacy Policy-də həmin xidmətin adı yazılmalıdır.
