# Hesabat: "PixelNodes" yazılışı və biletlərin tarixçədən silinməsi
Tarix: 2026-11-27, 16:40

## Nə etdim
1. **Ad hər yerdə bitişik "PixelNodes"-dir.** "Pixel Nodes" ayrı yazılan 4 yer düzəldildi (About mətni, ingiliscə və azərbaycanca).
2. **Böyük hərflə "PIXELNODES", "PİXELNODES" yox.** Azərbaycanca rejimdə sayt böyük hərfə çevirəndə "i"-ni "İ" edirdi (Azərbaycan sözləri üçün düzgündür, ad üçün yox). İndi ad avtomatik qorunur: "PIXELNODES KOMANDASI", "PIXELNODES BAKIDA, AZƏRBAYCANDA YERLƏŞƏN VİDEO OYUN STUDİYASIDIR." Digər sözlərdə "İ" düzgün qalır.
3. **Biletlər git tarixçəsindən silindi.** Əvvəlcə bütün tarixçənin ehtiyat nüsxəsini götürdüm. Sonra iki bilet faylını (köhnə tarixçədə iki fərqli qovluqda) bütün keçmiş versiyalardan çıxardım. Saytın heç bir faylı dəyişməyib, bunu müqayisə ilə yoxladım.

## Nə yoxladım
- Brauzerdə ingiliscə və azərbaycanca rejimdə adın görünüşü: düzgündür.
- 62 avtomatik yoxlama: hamısı keçdi.
- Yenidən yazılmış tarixçədə bilet faylı qalmadı. Saytın son versiyası əvvəlki ilə eynidir.

## Vacib: GitHub-da da silinməsi üçün sənin addımın
Biletlər indi yalnız GitHub-dakı köhnə nüsxədə qalıb. Onu yalnız sən göndərəndə (push) silmək olar. Tarixçə dəyişdiyi üçün adi "Push" işləməyəcək, "Force push" lazımdır.
1. GitHub Desktop-u aç.
2. Yuxarıda "Current branch" düyməsindən **main** seç.
3. **"Pull origin" düyməsini BASMA.** O, biletləri geri gətirər.
4. Yuxarı menyuda **Repository → Force push origin** seç və təsdiqlə.
5. Sonra branch-ı **redesign/2026-11**-ə dəyiş və **Publish branch** bas.
GitHub Desktop-un bəzi versiyalarında "Force push" seçimi menyuda görünmür. Belə olsa, heç nə basma və mənə de, başqa təhlükəsiz yolu göstərərəm.
main-in məzmunu dəyişməyib, ona görə canlı sayt olduğu kimi qalır. Sadəcə biletlər oradan da yox olur. Yeni dizayn ayrıca branch-da gedir və canlı sayta hələ təsir etmir.
Qeyd: komandada kimsə layihəni öz kompüterinə köçürübsə, yenidən köçürməlidir. Köhnə fork-larda (məsələn, başqasının hesabındakı surətdə) biletlər qala bilər.

Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib.
