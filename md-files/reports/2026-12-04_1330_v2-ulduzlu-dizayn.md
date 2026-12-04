# Hesabat: v2 dizayn — ulduzlu sayt (lokal)
Tarix: 2026-12-04, 13:30 · Branch: `redesign/2026-12` (canlı sayt dəyişməyib)

## Nə etdim
- **Ulduzlu arxa plan** bütün saytda: üç dərinlikdə ulduzlar, scroll edəndə uzaqdakılar yavaş, yaxındakılar sürətli hərəkət edir (dərinlik hissi). Parıldayırlar, arabir axan ulduz keçir.
- **Siçana reaksiya:** siçanı ulduzların üstündən aparanda ətrafdakı ulduzlar yumşaq dalğa kimi yana çəkilir, sonra yerinə qayıdır. Siçana yaxın ulduzlar arasında nazik qızılı xətlər yaranır — "node"-lar birləşir, PixelNodes adına uyğun.
- **Rəng keçidləri:** qara → bənövşəyi (Our Games) → qara (About) → qızılı-qəhvəyi (Team, Contact) → qara. Keçidlər yumşaq əyri ilə, pilləsiz.
- **Ayırıcılar:** ortada parıldayan sarı ulduz, iki tərəfdə sönən xətlər.
- **Header:** yeni loqo (yalnız bürc) + yanında "PIXELNODES" yazısı.
- **Giriş:** artıq Card Kingdom videosu. "Wishlist now!" dolu sarı (üstünə gələndə qalxır, altında sarı parıltı), "Watch trailer" və aşağıda yavaş üzən yumru ox — ikisi də trailer bölməsinə aparır.
- **Trailer bölməsi:** hələ video yoxdur, səliqəli "Trailer coming soon" görünür (sual aşağıda).
- **Our Games:** Card Kingdom böyük kartda ("Coming soon" etiketi, Wishlist), digər 6 oyun "Game jam & prototypes" altında.
- **About:** sənin dəqiq cümlələrin, yanında bürc və "Every connection creates a world".
- **Team + Follow the development:** Discord düyməsi sənin verdiyin yeni linklə.
- **Get in touch:** tünd form, sarı Send, Follow us-a LinkedIn əlavə olundu.
- Hamısı EN/AZ işləyir.

## Özüm verdiyim qərarlar
- Konseptdəki "COMMING SOON" → "COMING SOON".
- Yeni Discord linki Contact-dakı Discord ikonunda da işlədildi (köhnə link fərqli idi).
- Rəngləri konseptdən bir az tünd seçdim ki, kartlar və mətnlər rahat oxunsun.
- Footer konseptdəki kimi köhnə tam loqo ilə qaldı.

## Yoxlama
- 69 avtomatik brauzer yoxlaması: 68 keçdi; 1-i test səhvi (video artıq 2-ci hissəyə keçmişdi — bu düzgündür).
- Telefon (390px) və planşet (1024px) görünüşü baxıldı, üfüqi sürüşmə yoxdur.
- Ulduzların siçan effekti real brauzerdə ekran şəkli ilə yoxlandı.

## Sual: trailer videosunu necə yerləşdirək?
Orijinal trailer 116MB-dır, çünki çox yüksək keyfiyyətdə (2560x1440, 60 kadr) yazılıb. Sayt üçün bu lazım deyil.
1. **Sıxılmış video saytın özündə (tövsiyə):** 1080p, səsli, təxminən 15-20MB. GitHub limiti (100MB) problem deyil, bölmək lazım deyil. Pulsuz, hesab yoxdur, reklam yoxdur.
2. **YouTube:** ən rahat oynatma, amma YouTube kanalı lazımdır, saytda YouTube cookie-ləri olur (cookie banner/siyasət dəyişməlidir).
3. **Bölüb yerləşdirmək:** tövsiyə etmirəm — izləyici üçün hissələr arası kəsinti riski var və lazımsız mürəkkəblikdir; sıxma problemi onsuz da həll edir.

Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib.
