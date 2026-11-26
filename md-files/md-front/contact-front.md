# Contact (görünüş və brauzer tərəfi)
Son yeniləmə: 2026-11-26, nə dəyişdi: ilk versiya
Əhatə etdiyi fayllar: `code/index.html` (`#contact`), `code/js/main.js` (bölmə 5), `code/js/contact-validation.js`, `code/js/config.js`, `code/css/style.css` (bölmə 14)
Xülasə: Solda "GET IN TOUCH", qısa mətn, e-poçt, Instagram/Discord; sağda ağ form kartı (Name, Email, Subject, Message, Send). Form səhifəni yeniləmədən göndərir.

## Davranış
- `novalidate` + öz yoxlamamız (`ContactValidation.validate`, serverlə eyni qaydalar): boş/səhv sahədə sahənin altında qırmızı mesaj, `aria-invalid`, ilk səhv sahəyə fokus. Yazmağa başlayanda mesaj silinir.
- Göndərmə: düymə `disabled` + "Sending…", `fetch(PN_CONFIG.CONTACT_ENDPOINT)` JSON ilə (`name, email, subject, message, website, lang`).
- Nəticə `role=status aria-live=polite` sahəsində: 200 → uğur + form sıfırlanır; 400 → sahə xətaları; 429 → "çox mesaj"; digər/şəbəkə xətası → üzr + hazır doldurulmuş `mailto:` linki (köhnə saytın mailto funksiyası itməsin deyə).
- Honeypot: gizli `website` sahəsi (`.hp`, `tabindex=-1`, `aria-hidden`).
- Mesajlar EN/AZ.

## Görünüş
Kart: ağ, radius 16, yuxarıda daxili boz kölgə (PDF). Etiketlər #333 600; inputlar 62px, 1px #c9c9c9, radius 10; fokusda sarı çərçivə + halo. Send: `.btn--on-light` (tünd-boz çərçivə, hover sarı fon + qara yazı, qalxma yox).
Sol: e-poçt ikonu + "Email" + ünvan (`mailto:`), "Follow us" + 50px ikon düymələr.

## TODO(user-snippet)
`resource/send-button.html`, `instagram-button.html`, `discord-button.html` gəlməyib → müvəqqəti versiyalar. Gələndə strukturu olduğu kimi götür, yalnız 4.1-4.3 qaydalarını (kursor, hover, fokus, currentColor) üstünə tətbiq et.

## Tez dəyişiklik üçün
E-poçt ünvanı → `index.html` (mailto) + `config.js` (`CONTACT_EMAIL`). Göndərmə ünvanı → `config.js` (`CONTACT_ENDPOINT`). Qaydalar → `contact-validation.js` (`LIMITS`).
