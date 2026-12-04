# DECISIONS
Son yeniləmə: 2026-12-04, nə dəyişdi: YouTube treyleri, komanda serveri
Əhatə etdiyi fayllar: bütün repo
Xülasə: Verilən qərarlar və səbəbləri. "Soruşuldu" = istifadəçiyə verilən sual və onun cavabı.

## Soruşulan suallar (2026-11-26)
| Sual | Cavab | Nəticə |
|---|---|---|
| Node.js, FFmpeg quraşdırılsın, Inter/Oswald fontları yüklənsin? | "Hamısını qur" | winget ilə quruldu; fontlar npm (@fontsource) ilə alındı |
| PDF yoxdur, gözləyim? | "PDF-i yüklədim" | `resource/pixel-nodes-website.pdf` istifadə olundu |
| 6 nəfər var, dizaynda 4 | 2-si gizli, istədiyim vaxt aç/bağla, ad/şəkil əlavə/sil edə bilim, necə edəcəyimi izah et | `team.json`-da `visible` sahəsi; izah `md-back/content-data.md` |
| 116MB video GitHub-a sığmır | İki hissə (`ck-video-part-1/2`) verdim; birincidən sonra ikinci, dövrə ilə | İki hissə ayrıca sıxıldı, JS ardıcıl oynadır; 116MB fayl `.gitignore`-da |

## İstifadəçinin cavabları (2026-11-27)
| Mövzu | Cavab | Nəticə |
|---|---|---|
| Steam | https://store.steampowered.com/app/4115910/Card_Kingdom/ | `games.json` steamUrl + url |
| Adlar | EN: Tahir Yagubov, Gazanfar Safarov, Nijat Aliyev; AZ: Tahir Yaqubov, Qəzənfər Səfərov, Nicat Əliyev | `team.json` `name: {en, az}` |
| Fontlar | Gill Sans olmaz (lisenziya + AZ hərfləri). Başlıqlar: Saira Extra Condensed ExtraBold. Menyu: Oswald qalsın | Gill Sans tam çıxarıldı |
| Düymələr | İndiki düymələr qalsın | TODO(user-snippet) bağlandı |
| Təmizlik | Lazımsız hər şeyi sil, biletlər də | 31 fayl silindi (bax CHANGELOG) |
| About AZ | Düzgündür | — |
| Hüquqi | Səliqəli olsun, şablon görünməsin | Görünən "əlavə olunacaq" cümlələri silindi, TODO-lar HTML şərhində |
| resource/ | GitHub-a əlavə et, 116MB lazım deyil | commit olundu, 116MB `.gitignore`-da |
| LinkedIn | E-poçtun altına əlavə et (köhnə saytdakı kimi) | Contact-da ikinci sətir |

## İstifadəçinin cavabları (2026-11-27, ikinci tur)
| Mövzu | Cavab | Nəticə |
|---|---|---|
| Brend adı | Hər yerdə bitişik "PixelNodes"; böyük hərflə AZ-da da "PIXELNODES" (İ yox) | Mətnlər düzəldi; JS `protectBrand()` adı `<span lang="en" class="brand">` ilə qoruyur |
| Biletlər | Git tarixçəsindən sil | `git filter-branch` ilə `main` + `redesign/2026-11` yenidən yazıldı; ehtiyat bundle müvəqqəti qovluqda |

## İstifadəçinin cavabları (2026-11-27, üçüncü tur)
| Mövzu | Cavab | Nəticə |
|---|---|---|
| Hüquqi səhifələr AZ-a keçmirdi, ingiliscə başlıqlarda "İ" çıxırdı | Ya ingiliscə qalsın (I ilə), ya da tam düzgün tərcümə olunsun | Tam tərcümə olundu (rəsmi "siz" müraciəti); hər dilin öz bloku və `lang`-ı var |

## İstifadəçinin cavabları (2026-11-27, canlıya çıxış)
| Sual | Cavab | Nəticə |
|---|---|---|
| Yayım yolu | GitHub özü yığsın | `.github/workflows/deploy.yml` + `code/backend/build.js`; istifadəçi Pages Source-u "GitHub Actions" edir |
| Canlı form | Hələlik e-poçt proqramı açılsın | `build.js` canlı `config.js`-də `CONTACT_ENDPOINT: ''` edir → mailto; lokalda `/api/contact` qalır |
| Push kim etsin | Claude etsin, istifadəçi izləsin | Bu yayım üçün push-a açıq icazə (A1 istisnası, yalnız bu tapşırıq üçün) |

## v2 dizayn (2026-12-04) — istifadəçinin istəkləri və mənim qərarlarım
- Konsept: `website-concept-2.pdf` (istifadəçinin masaüstündə). Bütün bölmələr ona görə quruldu, layout daha dəqiq ölçülərlə (1600px konteyner, vahid boşluqlar).
- "Connect to our worlds" girişi çıxdı (konseptdə yoxdur), bürc + şüar About-a köçdü.
- Konseptdəki "COMMING SOON" yazım səhvi "COMING SOON" kimi düzəldildi.
- Discord: istifadəçinin verdiyi yeni link (discord.gg/2etbrgey5C) həm "Join our Discord", həm də Contact-dakı Discord ikonunda işlənir (köhnə link discord.gg/zfEabCmwTz idi) — bir səhifədə iki fərqli Discord linki olmasın deyə.
- Follow us-a LinkedIn ikonu əlavə olundu (konseptdə var).
- Siçan effekti: ulduzlar siçandan dalğa kimi çəkilir + yaxın ulduzlar arasında qızılı xətlər (brendə uyğun "node-lar"), üstəlik nadir axan ulduz.
- Rənglər: oyunlar bənövşəyi #3b2a73, team/contact qızılı-qəhvəyi #33260a (konseptdən bir az tünd, kart oxunaqlığı üçün).
- Footer-də köhnə tam loqo qaldı (konseptdə belədir).
- EN/AZ düyməsi saxlanıldı (konseptdə görünmür).

## 2026-12-04 (ikinci tur)
- Treyler: istifadəçi **YouTube** seçdi (https://youtu.be/9pjha0FE4EY). Mən klikdən sonra yüklənən (facade) + youtube-nocookie variantını seçdim: sayt sürətli qalır, play basılmayana qədər YouTube-a heç nə getmir, cookie banner hələ lazım olmur (hüquqi təsdiq TODO).
- Komanda üçün: standart server təhlükəsiz qalsın deyə (yalnız bu PC) ayrıca `START-LOCAL-TEAM.bat` yaradıldı.

## Özüm verdiyim qərarlar
- **Stack dəyişmədi**: statik HTML/CSS/JS, framework yoxdur. Yalnız lokal Node server (asılılıq: nodemailer, yalnız SMTP rejimi üçün).
- **Dil seçimi (EN/AZ)** saxlanıldı, menyunun sağ ucunda kiçik. Seçim brauzerdə yadda qalır (`pn-lang`). PDF-də yox idi.
- **Filtr (All/Mobile/PC/Console)** vizual çıxarıldı, `platforms` sahəsi JSON-da saxlanıldı (tapşırığa uyğun).
- **"Website" kartı** Contact-dan çıxdı. LinkedIn əvvəl çıxarılmışdı, 2026-11-27-də istifadəçinin istəyi ilə qaytarıldı. PDF-dəki ikinci e-poçt sətri təkrar idi, bir dənə saxlanıldı.
- **"Team" → "About"** (menyu + footer). `#team` → `#about`.
- **Yeni About strukturu PDF-dən**: "PIXELNODES TEAM" (PIXELNODES sarı), "Connect. Create. Expand.", "ABOUT US", böyük cümlə, mətn — hamısı PDF-in görünməyən ağ mətnindən çıxarıldı (`about.json`).
- **Home başlığı** PDF-dəki kimi digər başlıqlarla eyni ölçüdədir (96px @1920), tapşırıqdakı "daha böyük" yerinə PDF-ə üstünlük verildi.
- **Düymə çərçivəsi 2px** (tapşırıqdakı kimi). PDF-də daha qalın görünür (~4-5px).
- **Send düyməsi ağ kartda tünd-boz çərçivəlidir**: ağ çərçivə ağ fonda görünməzdi. Hover qaydası eynidir (sarı fon, qara yazı, qalxma yox).
- **Contact sol sütunu** başlıqla eyni sol xətdə (PDF-də e-poçt/Follow us daha solda idi, maket səhvi kimi qəbul edildi).
- **Card Kingdom mətn bloku** ekranın aşağısından ~23% (telefonda 25%) yuxarıda: videonun öz yazıları ("Wake up my Prince!", "Defend by Night" və s. ~85% hündürlükdə) üstünə düşməsin. PDF-də blok banner üstünə düşürdü.
- **Video**: iki hissə ayrı fayllar, iki `<video>` üst-üstə, hissə 1 bitəndə hissə 2 (kəsintisiz), hissə 2 bitəndə 400ms qara keçid və yenidən hissə 1. Mənbələr JS ilə qoşulur ki, reduced-motion/Save-Data-da heç nə yüklənməsin. WebM yoxdur.
- **Poster** videonun 9-cu saniyəsindən yazısız kadrdır (ilk kadrda banner var idi).
- **Saira woff2 faylları**: istifadəçinin TTF-i ilə eyni font, @fontsource/saira-extra-condensed paketindən (woff2, latin + latin-ext alt dəstləri) götürüldü — daha yüngül. Menyu ölçüsü 28px (@1920), çünki Oswald PDF-dəki fontdan enlidir.
- **E-poçt/LinkedIn sətri planşetdə bölünməsin** deyə Contact 1023px-dən aşağı tək sütundur.
- **Form canlıda işləməsə** (server yoxdur) istifadəçiyə hazır doldurulmuş e-poçt linki göstərilir — köhnə `mailto` funksiyası itmir.
- **Cookie banner yoxdur**: sayt cookie, analitika, üçüncü tərəf skripti işlətmir (Google Fonts və particles.js CDN çıxarıldı).
- **Xətalı köhnə linklər** (Nurlan GitHub, Nijat LinkedIn) düzəldildi.
- **Köhnə Font Awesome faylları** 2026-11-27-də istifadəçinin icazəsi ilə silindi.
- **Hüquqi şirkət adı** "Pixelnodes Studio" MMC olaraq qaldı (ilk tapşırıqda belə verilmişdi, bitişikdir; qeydiyyatdakı yazılış fərqlidirsə, istifadəçi deyəcək).
- **Canlı/lokal fərqi build zamanı**: `config.js` hostname-ə baxmır; `build.js` canlı nüsxəni dəyişir. Belə yığılmış sayt lokalda da canlıdakı kimi işləyir (sınamaq asandır).
- **Mailto rejimində form sıfırlanmır**: e-poçt proqramı açılmasa, yazılan mətn itməsin.
- **Privacy Policy** mailto rejiminə uyğunlaşdırıldı (serverin IP ilə limit cümləsi canlıda doğru olmadığı üçün çıxarıldı, şərhdə saxlanıldı).
- **Brend qoruması niyə span ilə**: `lang="az"`-da CSS `uppercase` "i"-ni "İ" edir (AZ sözlər üçün düzgün). Bütün elementi `lang="en"` etmək AZ sözləri pozardı, ona görə yalnız ad sarılır.
