# Contact (görünüş və brauzer tərəfi)
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: tünd form kartı, sarı Send, Discord yeni link, LinkedIn ikonu
Əhatə etdiyi fayllar: `code/index.html` (`#contact`), `code/js/main.js` (bölmə 5), `code/js/contact-validation.js`, `code/js/config.js`, `code/css/style.css` (bölmə 14)
Xülasə: Solda "GET IN TOUCH", qısa mətn, e-poçt, Instagram/Discord; sağda ağ form kartı (Name, Email, Subject, Message, Send). Form səhifəni yeniləmədən göndərir.

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- Mətn: "Have a question or want to work with us? Write to us, we reply within 2 business days."
- Form kartı tünd (`rgba(26,24,22,.94)`), inputlar qara (#0f0f10), ağ etiketlər; Name və Email yan-yana (`.field-row`, mobil tək sütun). Send = `.btn--primary` (dolu sarı, hover qalxma + parıltı).
- Follow us: Instagram, Discord (**yeni link** https://discord.gg/2etbrgey5C), LinkedIn.
- Fon: qızılı-qəhvəyi, footer-ə yaxın qaraya keçir.

## v1 qeydləri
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
