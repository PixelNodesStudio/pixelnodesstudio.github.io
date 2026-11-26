# Yekun hesabat: saytın yeni dizaynı
Tarix: 2026-11-26, 20:46 · Branch: `redesign/2026-11` (8 lokal commit, push yoxdur)

## Nə hazır oldu (açıb baxanda nə görəcəksən)
- Qara fonda yeni sayt, PDF-dəki kimi: yuxarıda həmişə görünən menyu, basdığın bölmənin altında sürüşən sarı xətt; səhifəni əl ilə sürüşdürəndə də xətt özü yerini dəyişir.
- "CONNECT TO OUR WORLDS" girişi, iki düymə (üstünə gələndə sarı olur, bir az qalxır) və sağda bürc şəkli.
- Card Kingdom bölməsi: fonda oyunun trailer videosu oynayır (səssiz). Birinci hissə bitəndə ikinci başlayır, sonra qısa qaralma ilə yenidən birinciyə qayıdır. Bölmədən çıxanda video dayanır (batareya qənaəti). Telefonda daha yüngül versiya yüklənir.
- "FEATURED GAMES": Card Kingdom birinci, sonra köhnə saytın 6 oyununun hamısı, ağ kartlarda.
- "PIXELNODES TEAM / ABOUT US": PDF-dəki gizli ağ mətnləri tapıb yerləşdirdim; altında 4 komanda kartı.
- "GET IN TOUCH": e-poçt, Instagram, Discord və form. Form səhifəni yeniləmədən göndərir, səhv sahələri qırmızı yazı ilə göstərir.
- Footer, 3 hüquqi səhifə (qaralama), 404 səhifəsi.
- Kursor artıq heç yerdə yox olmur.

## Özüm verdiyim qərarlar
- EN/AZ dil düyməsini saxladım (PDF-də yox idi), seçim yadda qalır.
- Köhnə LinkedIn şirkət linki və "Website" sətri əlaqə hissəsindən çıxdı (yeni dizaynda yoxdur). PDF-də e-poçt iki dəfə yazılmışdı, bir dəfə saxladım.
- Oyun filtri (All/Mobile/PC/Console) görünmür, amma məlumat saxlanıb, istəsən qaytarmaq asandır.
- Card Kingdom-da mətn bloku videonun öz yazılarının ("Wake up my Prince!", "Defend by Night") üstünə düşməsin deyə bir az yuxarıdadır. PDF-də üst-üstə düşürdü.
- Video posteri (video yüklənənə qədər görünən şəkil) yazısız kadrdan götürüldü.
- Send düyməsi ağ kartın üstündədir, ona görə çərçivəsi ağ yox, tünd-bozdur (ağ çərçivə görünməzdi). Üstünə gələndə yenə sarı olur.
- Menyu və footer-də "Team" yerinə "About". Köhnə "#team" linkləri About-a aparır.
- Düymə çərçivəsi tapşırıqdakı kimi 2px (PDF-də bir az qalın görünür).
- Cookie banneri lazım olmadı: sayt cookie, analitika, kənar skript işlətmir.

## Qalan işarələr (gizlətmirəm)
- **Steam linki yoxdur**: "Wishlist now!" və Card Kingdom kartındakı "Learn more" hələlik boz və basılmır.
- **Gill Sans fontları**: bu kompüterdə Gill Sans quraşdırılıb (Office ilə gəlir), ona görə sən PDF-dəki kimi görürsən. Gill Sans olmayan kompüterlərdə ehtiyat font (Oswald) görünür — səliqəlidir, amma PDF-dən bir az fərqlidir. Veb üçün lisenziyalı fayllar lazımdır.
- **Düymə faylları** (Send, Instagram, Discord) gəlmədi — müvəqqəti versiya qoydum.
- **About AZ tərcüməsi** mənimdir, yoxlamaq lazımdır. Oyun təsvirləri və hüquqi səhifələr hələ yalnız ingiliscədir.
- **Adların yazılışı** (Tahir Yaqubov, Qazanfar Seferov, Nijat Aliyev) PDF-dən götürülüb, təsdiqini gözləyirəm.
- **Hüquqi səhifələr qaralamadır**: hüquqşünas yoxlamalıdır. Qanun, yurisdiksiya, məsuliyyət, şirkət rekvizitləri, saxlanma müddəti kimi yerlər boş saxlanılıb.
- Bəzi şəkillər tələbdən kiçikdir (bürc şəkli, Card Kingdom loqosu, portretlər kvadrat deyil). Ekranda yaxşı görünür.
- Köhnə şəkillər qovluğunda iki bilet faylı var (`bilet.pdf`, `biletGANJA.pdf`). Şəxsi məlumat ola bilər və repo açıqdırsa hamı görə bilər.

## Yoxlamalar və nəticə
- Brauzerdə 58 avtomatik yoxlama (menyu, sarı xətt, sürüşmə istiqaməti, düymə və ikon rəngləri, kursor, dil, form, video ardıcıllığı və pauza, telefon menyusu, 5 ekran eni, hüquqi səhifələr, 404 olmaması, kənar sorğu olmaması): hamısı keçdi.
- Form serveri: 7 avtomatik test + əl ilə sınaq (düzgün, səhv, spam tələsi, çox mesaj limiti, böyük mesaj): hamısı gözlənildiyi kimi.
- START-LOCAL.bat sıfırdan (paketlər silinmiş halda) yoxlandı: paketləri qurdu, sayt açıldı.
- Lighthouse (telefon rejimi): Sürət 91, Əlçatanlıq 100, Best practices 100, SEO 100 (hədəf 85/95/95).
- 1920, 1440, 1024, 768, 390 enlərində ekran görüntüləri çəkildi, PDF ilə müqayisə olundu, üfüqi sürüşmə yoxdur.
- Ən böyük fayl 6MB (limit 25MB). Heç bir sirr, şəxsi məlumat və ya lisenziyasız font commit olunmayıb. `resource/` və `CNAME` dəyişməyib. Push edilməyib.

## Yoxlanmayanlar
- Safari/iOS və Firefox-da real cihazda yoxlanmayıb (yalnız Edge/Chromium). Video bu brauzerlər üçün düzgün formatda hazırlanıb, amma özüm baxa bilmədim.
- Real e-poçt göndərmə yoxlanmayıb (qaydaya görə).
- Lighthouse yalnız lokal serverdə ölçülüb; canlıda sıxılma (gzip) olacağı üçün nəticə daha yaxşı ola bilər.

## Sənin növbəti addımın
1. Saytı aç: START-LOCAL.bat-a iki dəfə kliklə və bax.
2. Card Kingdom-un Steam linkini mənə yaz.
3. Adların yazılışını təsdiq et.
4. Gill Sans fontunun veb lisenziyası varsa, faylları `resource/`-a at (əvvəl lisenziyanı yoxla).
5. Düymə fayllarını (send-button.html və s.) göndərəcəksənsə `resource/`-a at.
6. Bilet PDF-ləri barədə qərar ver.
7. Canlıya çıxmağa hazır olanda de — əvvəlcə form xidmətini birlikdə seçəcəyik.

Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib.
