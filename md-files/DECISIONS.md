# DECISIONS
Son yeniləmə: 2026-11-26, nə dəyişdi: ilk qərarlar
Əhatə etdiyi fayllar: bütün repo
Xülasə: Verilən qərarlar və səbəbləri. "Soruşuldu" = istifadəçiyə verilən sual və onun cavabı.

## Soruşulan suallar (2026-11-26)
| Sual | Cavab | Nəticə |
|---|---|---|
| Node.js, FFmpeg quraşdırılsın, Inter/Oswald fontları yüklənsin? | "Hamısını qur" | winget ilə quruldu; fontlar npm (@fontsource) ilə alındı |
| PDF yoxdur, gözləyim? | "PDF-i yüklədim" | `resource/pixel-nodes-website.pdf` istifadə olundu |
| 6 nəfər var, dizaynda 4 | 2-si gizli, istədiyim vaxt aç/bağla, ad/şəkil əlavə/sil edə bilim, necə edəcəyimi izah et | `team.json`-da `visible` sahəsi; izah `md-back/content-data.md` |
| 116MB video GitHub-a sığmır | İki hissə (`ck-video-part-1/2`) verdim; birincidən sonra ikinci, dövrə ilə | İki hissə ayrıca sıxıldı, JS ardıcıl oynadır; 116MB fayl `.gitignore`-da |

## Özüm verdiyim qərarlar
- **Stack dəyişmədi**: statik HTML/CSS/JS, framework yoxdur. Yalnız lokal Node server (asılılıq: nodemailer, yalnız SMTP rejimi üçün).
- **Dil seçimi (EN/AZ)** saxlanıldı, menyunun sağ ucunda kiçik. Seçim brauzerdə yadda qalır (`pn-lang`). PDF-də yox idi.
- **Filtr (All/Mobile/PC/Console)** vizual çıxarıldı, `platforms` sahəsi JSON-da saxlanıldı (tapşırığa uyğun).
- **LinkedIn şirkət linki və "Website" kartı** Contact-dan çıxdı (yeni dizaynda yoxdur). PDF-dəki ikinci e-poçt sətri təkrar idi, bir dənə saxlanıldı.
- **"Team" → "About"** (menyu + footer). `#team` → `#about`.
- **Yeni About strukturu PDF-dən**: "PIXELNODES TEAM" (PIXELNODES sarı), "Connect. Create. Expand.", "ABOUT US", böyük cümlə, mətn — hamısı PDF-in görünməyən ağ mətnindən çıxarıldı (`about.json`).
- **Home başlığı** PDF-dəki kimi digər başlıqlarla eyni ölçüdədir (96px @1920), tapşırıqdakı "daha böyük" yerinə PDF-ə üstünlük verildi.
- **Düymə çərçivəsi 2px** (tapşırıqdakı kimi). PDF-də daha qalın görünür (~4-5px).
- **Send düyməsi ağ kartda tünd-boz çərçivəlidir**: ağ çərçivə ağ fonda görünməzdi. Hover qaydası eynidir (sarı fon, qara yazı, qalxma yox).
- **Contact sol sütunu** başlıqla eyni sol xətdə (PDF-də e-poçt/Follow us daha solda idi, maket səhvi kimi qəbul edildi).
- **Card Kingdom mətn bloku** ekranın aşağısından ~23% (telefonda 25%) yuxarıda: videonun öz yazıları ("Wake up my Prince!", "Defend by Night" və s. ~85% hündürlükdə) üstünə düşməsin. PDF-də blok banner üstünə düşürdü.
- **Video**: iki hissə ayrı fayllar, iki `<video>` üst-üstə, hissə 1 bitəndə hissə 2 (kəsintisiz), hissə 2 bitəndə 400ms qara keçid və yenidən hissə 1. Mənbələr JS ilə qoşulur ki, reduced-motion/Save-Data-da heç nə yüklənməsin. WebM yoxdur.
- **Poster** videonun 9-cu saniyəsindən yazısız kadrdır (ilk kadrda banner var idi).
- **Oswald ehtiyat fontu** `size-adjust` 66% (başlıq) və 80% (menyu): Gill Sans olmayan kompüterdə sətirlər çox enli olmasın.
- **Form canlıda işləməsə** (server yoxdur) istifadəçiyə hazır doldurulmuş e-poçt linki göstərilir — köhnə `mailto` funksiyası itmir.
- **Cookie banner yoxdur**: sayt cookie, analitika, üçüncü tərəf skripti işlətmir (Google Fonts və particles.js CDN çıxarıldı).
- **Xətalı köhnə linklər** (Nurlan GitHub, Nijat LinkedIn) düzəldildi.
- **Köhnə Font Awesome faylları** (`code/css/all.min.css`, `docs/fonts/fa-*`) artıq işlənmir, amma silinmədi (silmək A3-ə görə soruşulmalıdır).
