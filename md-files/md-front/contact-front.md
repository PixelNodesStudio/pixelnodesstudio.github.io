# Contact (görünüş və brauzer tərəfi)
Son yeniləmə: 2026-11-27, nə dəyişdi: canlıda mailto rejimi
Əhatə etdiyi fayllar: `code/index.html` (`#contact`), `code/js/main.js` (bölmə 5), `code/js/contact-validation.js`, `code/js/config.js`, `code/css/style.css` (bölmə 14)
Xülasə: Solda "GET IN TOUCH", qısa mətn, e-poçt, Instagram/Discord; sağda ağ form kartı (Name, Email, Subject, Message, Send). Form səhifəni yeniləmədən göndərir.

## Davranış
- `novalidate` + öz yoxlamamız (`ContactValidation.validate`, serverlə eyni qaydalar): boş/səhv sahədə sahənin altında qırmızı mesaj, `aria-invalid`, ilk səhv sahəyə fokus. Yazmağa başlayanda mesaj silinir.
- Göndərmə: düymə `disabled` + "Sending…", `fetch(PN_CONFIG.CONTACT_ENDPOINT)` JSON ilə (`name, email, subject, message, website, lang`).
- Nəticə `role=status aria-live=polite` sahəsində: 200 → uğur + form sıfırlanır; 400 → sahə xətaları; 429 → "çox mesaj"; digər/şəbəkə xətası → üzr + hazır doldurulmuş `mailto:` linki (köhnə saytın mailto funksiyası itməsin deyə).
- **Canlı saytda** (`CONTACT_ENDPOINT` boş): yoxlamadan sonra ziyarətçinin e-poçt proqramı mesaj hazır şəkildə açılır, status sahəsində izah + e-poçt linki görünür, form sıfırlanmır. Lokalda server rejimi qalır.
- Honeypot: gizli `website` sahəsi (`.hp`, `tabindex=-1`, `aria-hidden`).
- Mesajlar EN/AZ.

## Görünüş
Kart: ağ, radius 16, yuxarıda daxili boz kölgə (PDF). Etiketlər #333 600; inputlar 62px, 1px #c9c9c9, radius 10; fokusda sarı çərçivə + halo. Send: `.btn--on-light` (tünd-boz çərçivə, hover sarı fon + qara yazı, qalxma yox).
Sol: e-poçt ikonu + "Email" + ünvan (`mailto:`); altında LinkedIn ikonu + "LinkedIn" + linkedin.com/company/pixelnodes (yeni tab); "Follow us" + 50px ikon düymələr. 1023px-dən aşağı tək sütun (ünvanlar bölünməsin).

## Düymələr
Send, Instagram, Discord düymələri bizim versiyadır; istifadəçi 2026-11-27-də "elə belə qalsın" dedi (düymə faylları gözlənilmir).

## Tez dəyişiklik üçün
E-poçt ünvanı → `index.html` (mailto) + `config.js` (`CONTACT_EMAIL`). LinkedIn → `index.html`, `.contact__list` ikinci `li`. Göndərmə ünvanı → `config.js` (`CONTACT_ENDPOINT`). Qaydalar → `contact-validation.js` (`LIMITS`).
