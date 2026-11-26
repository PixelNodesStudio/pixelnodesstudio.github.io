# PROMPT: PixelNodes saytının yenidən dizaynı (frontend + backend)
Son yeniləmə: 2026-11-26, nə dəyişdi: istifadəçinin verdiyi tapşırığın surəti (istinad üçün, dəyişdirilmir)
Əhatə etdiyi fayllar: bütün layihə
Xülasə: Bu, 2026-11-26-da istifadəçinin verdiyi redesign tapşırığının mətnidir. Daimi qaydalar (bölmə A) `00-START-HERE.md` və `CLAUDE.md`-də qısa şəkildə təkrarlanır.

---

Sən bu repozitoriyada işləyən senior full-stack mühəndissən. Tapşırıq: https://www.pixelnodesgames.com/ saytını Figma dizaynına (PDF faylı `resource/` qovluğundadır) uyğun yenidən dizayn etmək və bununla bağlı backend hissəsini (contact form, məzmun məlumatları, hüquqi səhifələr) həll etmək.

Mən proqramçı deyiləm və kod oxuya bilmirəm. Ona görə bu sənədin A bölməsindəki qaydalar (yalnız lokal iş, md-fayl sistemi, hesabatlar, sadə dillə danışıq) texniki tələblər qədər bağlayıcıdır. Texniki tələblər B-dən sonra gəlir. Dizayndakı hər piksel təxmin edilməməlidir: PDF-i açıb hər bölməni onunla yan-yana müqayisə et.

---

## A. Daimi qaydalar (hər iş sessiyasında keçərlidir)

Bu qaydaları 4-cü bəndə uyğun olaraq `md-files/00-START-HERE.md` və repo kökündəki `CLAUDE.md` faylına da yaz ki, gələcək sessiyalarda bu sənəd olmasa da qüvvədə qalsın.

### A1. Hələlik yalnız lokal işləyirik
- Bütün iş mənim kompüterimdə, lokalda gedir. Canlı sayta (pixelnodesgames.com) toxunulmur.
- Heç vaxt `git push` etmə, pull request açma, GitHub-da və ya hosting-də heç bir ayar dəyişmə, `CNAME` faylına toxunma, heç nəyi yayımlama (deploy). Push-u mən özüm edəcəm.
- Lokal commit-lərə icazə var (branch: `redesign/2026-11`, kiçik və məntiqi addımlarla).
- Lokal testdə heç vaxt real e-poçt göndərmə (yalnız mən `.env`-i doldurub açıq şəkildə istəsəm), real istifadəçi məlumatı və ya sirr yazma.
- Hər hesabatın sonunda bir sətir olsun: "Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib."
- Yayıma çıxmaq vaxtı gələndə (bax `md-files/md-back/deploy-notes.md`), bunu mən deyəcəm. Özbaşına başlama.

### A2. Mənimlə sadə dillə danış
- Sən mənimlə dostun dostuna izah edəcəyi kimi danış: qısa, isti, sadə Azərbaycan dili. Kod, fayl yolu, texniki termin göstərmə, mənə lazım deyil. Termin qaçılmazdırsa, bir cümləlik adi izahını yanına yaz.
- Hər mesaj bu forma ilə: "Nə etdim", "Niyə belə etdim", "Sənin üçün nə dəyişdi (açıb baxanda nə görəcəksən)", "Səndən nə lazımdır (varsa)", "Növbəti addım". Lazımsız hissələri at, qısa saxla.
- Mənim tərəfimdən nəsə etmək lazımdırsa (məsələn, saytı açmaq, fayl göndərmək), Windows üçün nömrələnmiş sadə addımlar yaz. Komanda yazdırma, əvəzinə `START-LOCAL.bat` faylından istifadə et.
- Emoji işlətmə.
- Nümunə ton: "Menyunu düzəltdim. Sadə dillə: yuxarıdakı menyu artıq səhifəni aşağı sürüşdürəndə də yerində qalır, basdığın bölmənin altında sarı xətt sürüşərək gedir. Sənin üçün bir şey etmək lazım deyil. Yoxlamaq istəsən, START-LOCAL.bat faylına iki dəfə kliklə və açılan səhifədə menyuya bas."

### A3. Önəmli dəyişiklikdən əvvəl mənimlə danış (icazə yoxdursa, dayan)
Aşağıdakılardan hər hansı biri olarsa, işləməzdən əvvəl soruş:
- Dizaynda göstərilməyən görünüş qərarı (məsələn, bir bölməni çıxarmaq, əlavə etmək, yerini dəyişmək).
- Mövcud funksiyanın silinməsi və ya dəyişməsi.
- Xarici xidmət, hesab, açar və ya pul tələb edən hər şey (form xidməti, hosting, domen, analitika).
- Layihənin strukturunun və ya istifadə olunan texnologiyanın dəyişməsi.
- Canlı yayım və ya push ilə bağlı hər şey.
- Bir neçə yol var və seçim sonradan çətin geri qayıdırsa.

Necə soruşmaq: 2-3 variantı adi dillə yaz (hər birinin mənə təsiri: vaxt, xərc, risk, görünüş), öz tövsiyəni və səbəbini de. Məndən texniki qərar çıxarmağı gözləmə, tövsiyə ver. Cavab gələnə qədər həmin işi dayandır, qalan işlərə davam edə bilərsən. Kiçik qərarları (rəng tonu, boşluq, ad) özün ver və hesabata yaz.

### A4. md-fayl sistemi (Claude hər dəfə bütün faylları oxumasın)
Məqsəd: sonrakı hər sessiyada Claude yalnız `.md` fayllarını oxuyaraq layihənin nə olduğunu, nə edildiyini, necə işlədiyini anlasın və dəyişikliyi sürətlə etsin.

Repo kökündə `md-files/` qovluğu yarat (ilk iş mərhələsində, bax bölmə C). Struktur:

```
md-files/
  00-START-HERE.md        Giriş: bütün md-faylların siyahısı + daimi qaydalar (A1-A6 qısa şəkildə)
  PROJECT-STATE.md        Layihənin qovluq xəritəsi, hazırkı vəziyyət, açıq məsələlər, mənim verməli olduğum materiallar
  CHANGELOG.md            Sürətli jurnal: ən yeni yuxarıda, hər dəyişiklik 1 sətir (tarix, nə, hansı fayl)
  DECISIONS.md            Qəbul olunan qərarlar, səbəbi, hansı sualı mənə vermisən və cavabım
  HOW-TO-RUN.md           Windows-da saytı lokalda necə açmaq, sadə dillə, addım-addım (Node.js lazımdırsa harada yüklənir)
  PROMPT-redesign.md      Bu sənədin surəti (istinad üçün)
  md-front/
    design-system.md        Rənglər, fontlar, düymə/hover/kursor qaydaları, CSS dəyişənləri
    header-nav.md           Header, indikator, scroll-spy, mobil menyu
    home-and-card-kingdom.md  Home bölməsi + Card Kingdom hero, video, poster
    games.md                Featured Games kartları, sıralama, məlumat mənbəyi
    about-team.md           About mətni və komanda kartları
    contact-front.md        Contact bölməsinin görünüşü və form davranışı
    footer-legal.md         Footer və hüquqi səhifələrin frontend tərəfi
    assets.md               Hər asset: yol, nə üçündür, vəziyyət (var / placeholder / çatışmır)
  md-back/
    dev-server.md           Lokal server: necə işləyir, hansı yollar xidmət olunur
    contact-form.md         Contact endpoint, validasiya, spam qorunması, göndərmə rejimləri
    content-data.md         games.json, team.json, about.json strukturu və necə redaktə olunur
    legal-and-cookies.md    Hüquqi səhifələr, cookie qərarı, TODO(legal) siyahısı
    deploy-notes.md         Canlıya çıxış planı (sadə dillə), hələlik YALNIZ plan, icra olunmur
  reports/
    YYYY-MM-DD_HHMM_qisa-basliq.md   Hər iş blokundan sonra hesabat
```

Hər md faylının standart forması (qısa saxla, hər fayl təxminən 150 sətirdən çox olmasın):

```
# <Başlıq>
Son yeniləmə: YYYY-MM-DD, nə dəyişdi: <qısa>
Əhatə etdiyi fayllar: <yollar>
Xülasə: 2-3 cümlə, sadə dildə
Hazırkı vəziyyət: nə hazırdır, nə yarımçıqdır, nə placeholder-dir
Necə işləyir: addım-addım sadə izah (lazımsa texniki detal da, çünki növbəti dəfə Claude oxuyacaq)
Tez dəyişiklik üçün: "X-i dəyişmək istəsən, Y faylında Z yerinə bax"
Açıq məsələlər: TODO-lar və mənim cavabımı gözləyən suallar
```

İşləmə qaydası:
1. Hər sessiyanın əvvəlində yalnız bunu oxu: `00-START-HERE.md`, `PROJECT-STATE.md` və tapşırığa aid md-fayl(lar). Kodun hamısını oxuma, yalnız dəyişəcəyin hissələri aç.
2. Hər dəyişiklikdən sonra təsir etdiyi md faylını yenilə, `CHANGELOG.md`-yə sətir əlavə et (ən yuxarıya). Yeni sahə yaranıbsa, yeni md faylı yarat və `00-START-HERE.md` siyahısına əlavə et.
3. md fayl ilə kod bir-birinə zidd olarsa, kodu doğru say, md faylı düzəlt və `CHANGELOG.md`-də qeyd et.
4. `CHANGELOG.md` 100 sətri keçəndə köhnə qeydləri aylıq qısa xülasəyə yığ.
5. Repo kökündə `CLAUDE.md` yarat (qısa): "Hər işə başlamazdan əvvəl `md-files/00-START-HERE.md` oxu" + A1, A2, A3 qaydalarının bir-iki cümləlik xülasəsi. Mövcud `CLAUDE.md` varsa, üzərinə yazma, əlavə et.

### A5. Hesabatlar (unutma)
- Hər mənalı iş blokundan sonra (bir bölmə bitdi, struktur dəyişdi, problem tapıldı) `md-files/reports/YYYY-MM-DD_HHMM_qisa-basliq.md` faylı yaz: nə edildi, niyə, nə yoxlandı və nəticəsi, nə qaldı, mənim tərəfimdən nə lazımdır. Bu fayl da sadə dildə olsun.
- Eyni xülasəni mənə söhbətdə A2 formasında qısa yaz.
- Önəmli dəyişikliklərdə (A3 siyahısı) hesabat yetərli deyil, əvvəl mənimlə danış.
- Hesabat işi tamamlamaq yerinə keçmir: "tamamdır" demədən əvvəl real yoxla.

### A6. Dürüstlük
- Yoxlamadığın şeyi "işləyir" demə. Nəyi test etdiyini və nəyi etmədiyini aç yaz.
- Placeholder, uydurma məzmun və ya çatışan asset varsa, bunu gizlətmə, `PROJECT-STATE.md` və hesabata yaz.
- Mən səhv bir şey istəyirəmsə (məsələn, işləməyən və ya zərərli bir qərar), bunu nəzakətlə, sadə dillə de.

---

## B. Layihə strukturu (yeni)

İndi repo kökündə bunlar var: `.git`, `css/`, `fonts/`, `images/`, `js/`, `CNAME`, `index.html`, `package-lock.json`, `README.md` və mənim yeni yaratdığım `docs/` qovluğu (`docs/` yalnız incəsənət faylları üçündür: şəkillər, fontlar, videolar). Mən ayrıca `resource/` qovluğunu GitHub vasitəsilə sənə verəcəyəm. Aşağıdakı struktura keç. `resource/` hələ repoda yoxdursa, onu gözlə: oradan gələcək materialları çatışmayan say, `TODO(asset)` qoy və mənə sadə dillə de ki, hansı faylı `resource/`-a atmalıyam.

| İndiki yer | Yeni yer | Qeyd |
|---|---|---|
| `images/` | `docs/images/` | İncəsənət və şəkillər |
| `fonts/` | `docs/fonts/` | Fontlar |
| (yeni) | `docs/video/` | Videolar (Card Kingdom trailer və s.) |
| `css/` | `code/css/` | Kod |
| `js/` | `code/js/` | Kod |
| `index.html` | `code/index.html` | Kod |
| (yeni) | `code/backend/`, `code/content/`, `code/privacy-policy/`, `code/terms-of-service/`, `code/cookies-policy/`, `code/sitemap.xml`, `code/robots.txt` | Kod |
| (yeni) | `md-files/` | Bütün `.md` sənədlər (bölmə A4) |
| `CNAME`, `README.md`, `package-lock.json`, `.git` | olduğu yerdə (kökdə) qalır | `CNAME`-ə toxunma |
| `resource/` (mən GitHub vasitəsilə əlavə edirəm) | olduğu yerdə (kökdə) qalır, köçürülmür | Mənim verdiyim materiallar: dizayn PDF-i, düymə strukturları (`send-button.html` və s.), yeni şəkillər, fontlar, video, mətnlər. Yalnız oxu mənbəyidir: içindəkini dəyişmə, silmə, adını dəyişmə. Lazım olan faylın surətini çıxarıb aid yerə qoy (aşağıda) |
| (yeni) | `package.json`, `START-LOCAL.bat`, `CLAUDE.md`, `.gitignore` (varsa genişləndir) | Kökdə |

Qaydalar:
- Köçürməni `git mv` ilə et ki, tarixçə itməsin. `docs/` qovluğu artıq mövcuddur, içindəkini silmə və ya üzərinə yazma.
- Köçürülən mövcud fayllar öz adlarını və alt qovluq quruluşunu saxlasın (yalnız yeni assetlər bölmə 1-dəki cədvələ uyğun adlanır). Bununla köhnə referanslar sınmır.
- Saytın URL-ləri dəyişmir: kod `/css/...`, `/js/...`, `/images/...`, `/fonts/...`, `/video/...`, `/content/...` kimi kök yollarla istinad edir. Lokal server bu yolları yeni qovluqlara yönləndirir: `/` → `code/`, `/images` → `docs/images`, `/fonts` → `docs/fonts`, `/video` → `docs/video`. `code/backend/` və gizli fayllar kənardan açılmır.
- `START-LOCAL.bat` (kökdə): iki dəfə klikləyəndə lazımi paketləri qurur (ilk dəfə), serveri başladır və brauzerdə `http://localhost:3000` açır. Node.js yoxdursa, aydın Azərbaycanca mesaj göstərsin və yükləmə ünvanını (nodejs.org, LTS) yazsın. Dayandırmaq üçün pəncərəni bağlamaq kifayətdir. Bunu `md-files/HOW-TO-RUN.md`-də sadə dillə izah et.
- `.gitignore`-a əlavə et: `node_modules/`, `.env`, `local-data/`, `dist/`.
- Mühüm xəbərdarlıq (mənə sadə dillə de, `deploy-notes.md`-də də yaz): `CNAME` faylı çox güman ki, sayt GitHub Pages-də olduğunu göstərir. GitHub Pages `index.html`-i kökdə axtarır. Strukturu belə dəyişib olduğu kimi push etsək, canlı sayt sınacaq. Yayıma çıxmazdan əvvəl "yayım addımı" lazımdır (bölmə 5.0). Ona görə hələlik push yoxdur.

---

## C. Başlanğıc addımlar (ardıcıllıq məcburidir)

1. **Oxu və başa düş.** `README.md`, `CNAME`, `index.html`, `css/`, `js/`, `package-lock.json`, `fonts/`, `images/` (siyahı), qısa `git log`. Müəyyən et: stack, hosting (Pages əlaməti), mövcud funksiyalar (EN/AZ seçimi, oyun filtri All/Mobile/PC/Console, contact form mexanizmi, cookie/local storage istifadəsi, analitika/üçüncü tərəf skriptləri). `resource/` qovluğuna bax (içindəkilərin siyahısını `PROJECT-STATE.md`-yə yaz) və oradakı dizayn PDF-ini aç (adı fərqli ola bilər, özün tap). PDF Figma-dan ixrac olunub və ağ fonda ağ mətnlər görünmür (məsələn, "CONNECT TO OUR" və About mətni): fon hər yerdə qaradır (`#000`), mətnlər ağdır. PDF-dəki ağ boşluqlar boş sahə deyil, görünməyən ağ mətnlərdir. Mövcud stack-i dəyişmə: sayt sadə statik HTML/CSS/JS-dirsə, framework gətirmə.
2. **Branch və qovluqları köçür.** Branch aç: `redesign/2026-11`. B bölməsindəki köçürməni et, lokal serveri və `START-LOCAL.bat`-ı qur, köhnə saytın dizaynını hələ dəyişmədən lokalda əvvəlki kimi açıldığını yoxla (heç bir şəkil, font, skript 404 verməsin). Ayrıca commit et: "Reorganize folders (no visual change)".
3. **Mövcud vəziyyəti sənədləşdir (md fayllara yaz).** A4-dəki strukturu yarat və köhnə layihənin hazırkı vəziyyətini yaz: hansı bölmələr, funksiyalar və fayllar var, necə işləyir, hansı şəkillər, fontlar, skriptlər istifadə olunur. Bu, "dizayndan əvvəlki vəziyyət" kimi `PROJECT-STATE.md` və aid md-fayllarda ayrıca bölmədə qalsın ki, heç bir mövcud funksiya sonradan itməsin. Eyni vaxtda `CLAUDE.md`, `00-START-HERE.md`, `HOW-TO-RUN.md`, `PROMPT-redesign.md` yaradılsın.
4. **Kəşfiyyat hesabatı.** A5 formasında yaz və mənə sadə dillə danış: nə tapdın, nəyi saxlayırsan, nəyi dəyişirsən, backend üçün planın. A3-ə aid suallar varsa, burada ver. Önəmli suallar cavablanana qədər həmin hissəni gözlə, qalanına davam et.
5. **Dizaynın icrası** (aşağıdakı bölmə 1-6). Hər bölməni bitirəndə aid md faylı və `CHANGELOG.md` yenilə, hesabat yaz.
6. **Yoxlama** (bölmə 7) və yekun hesabat (bölmə 8).

---

# Texniki spesifikasiya

## 1. Fayl və asset yerləşməsi

Mənim verdiyim hər şey `resource/` qovluğunda olur (dizayn PDF-i, düymə strukturları, yeni assetlər, fontlar, video, mətnlər). Saytın işlətdiyi fayllar isə aşağıdakı cədvələ görə `docs/` altında yerləşir (yollar repo kökünə nisbətən): `resource/`-dakı faylı oxu, surətini cədvəldəki yerə və tələb olunan adla qoy, `resource/`-dakı orijinala toxunma. Saytda bunlara `/images/...`, `/fonts/...`, `/video/...` kök yolları ilə istinad olunur (bölmə B). Hansı `resource/` faylının hansı `docs/` faylına çevrildiyini `md-files/md-front/assets.md` cədvəlində saxla.

| Yol | Məzmun | Tələb |
|---|---|---|
| `resource/` (dizayn PDF-i) | Figma dizaynı | istinad (sayta yüklənmir, köçürülmür) |
| `resource/` (`send-button.html`, `instagram-button.html`, `discord-button.html`) | Mənim göndərəcəyim düymə strukturları | bax: bölmə 4.4; sayta yüklənmir |
| `docs/images/brand/pixelnodes-logo.(svg\|png)` | PixelNodes loqosu (ulduz bürcü + yazı, yuvarlaq küncülü qara kvadrat) | SVG tərcih; PNG isə şəffaf, min 256x256 |
| `docs/images/brand/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` (180x180), `og-image.jpg` (1200x630) | Favicon və paylaşım şəkli | og-image ixtiyaridir |
| `docs/images/home/constellation.(svg\|png)` | Home-un sağ tərəfindəki bürc şəkli (qara fon) | min 1040x920 |
| `docs/video/card-kingdom/hero-trailer.mp4` (+ `hero-trailer.webm`, `hero-trailer-720.mp4`) | Card Kingdom hero fonu: trailer videosu (təxminən 48-49 san) | H.264 MP4 məcburi; səssiz (audio trek silinmiş); 1080p, hədəf ≤ 12MB; 720p variant ≤ 6MB |
| `docs/images/games/card-kingdom/hero-poster.(webp\|jpg)` | Videonun poster/fallback kadrı | min 2560x1440, içində yazı/banner olmamalıdır |
| `docs/images/games/card-kingdom/logo.png` | "CARD KINGDOM" yazısı + tac (şəffaf fon) | min 1200px en |
| `docs/images/games/card-kingdom/cover.jpg` | Featured Games kartı üçün (bənövşəyi fonda kral) | təxminən 1200x500 |
| `docs/images/team/nurlan-osmanov.png`, `tahir-yaqubov.png`, `qazanfar-seferov.png`, `nijat-aliyev.png` | Komanda portretləri (ağ fonda əl çəkimi) | kvadrat, min 800x800 |
| `docs/fonts/` | Gill Sans MT Ext Condensed Bold, Gill Sans MT Condensed, Inter (Regular/Medium/Bold) | woff2 (+ woff fallback); Gill Sans fayllarını mən verirəm |

Mövcud assetləri təkrar istifadə et: saytda artıq olan hər şey (köhnə `images/`, `fonts/`) (komanda portretləri, loqo, köhnə oyunların örtükləri, ikonlar) repoda varsa, onları yenidən istəmə, olduğu kimi götür. Onlar `docs/images/` altına köçürülür və adları saxlanılır, yalnız yuxarıdakı cədvəldəki yeni assetlər tələb olunan adlarla yaradılır (varsa, mövcud faylı yeni adla surət çıxar, köhnəni sındırma). Hər asset üçün vəziyyəti `md-files/md-front/assets.md` faylında saxla. Yalnız repoda həqiqətən olmayan assetlər çatışmayan sayılır.

Əgər bir asset repoda yoxdursa: placeholder qoy (aydın görünən, amma qırıq olmayan), kodda `TODO(asset)` işarəsi vur, `assets.md`-də və hesabatda hansı faylın çatışdığını siyahıla və mənə sadə dillə de ki, hansı faylı `resource/` qovluğuna (GitHub-a) atmalıyam. Asset uydurma.

Fontlar (dəqiq, dəyişdirmə):
- Başlıqlar (`CONNECT TO OUR WORLDS`, `FEATURED GAMES`, `GET IN TOUCH`, `ABOUT US` və s.): Gill Sans MT Ext Condensed Bold.
- Naviqasiya menyusu (Home, Games, About, Contact) və footer başlıqları: Gill Sans MT Condensed.
- Bütün mətnlər, düymələr, form sahələri, kart mətnləri: Inter (Regular 400, Medium 500, Bold 700). Poppins istifadə etmə.
- Gill Sans MT kommersiya fontudur (Monotype). Font faylları `resource/` qovluğuna mənim tərəfimdən qoyulacaq, sən onları `docs/fonts/` altına surət çıxarırsan. Fayllar hələ yoxdursa, `@font-face` bəyannamələrini hazır yaz və fallback zənciri qoy: Gill Sans MT Ext Condensed Bold üçün `'Gill Sans MT Ext Condensed Bold', 'Oswald', 'Arial Narrow', sans-serif`, Gill Sans MT Condensed üçün `'Gill Sans MT Condensed', 'Oswald', 'Arial Narrow', sans-serif` (`Oswald` yalnız müvəqqəti, self-host olunmuş fallback). Fayl çatışmazlığını hesabata yaz. Gill Sans fayllarını repoya commit etməzdən əvvəl mənə xatırlat ki, lisenziyanın veb istifadəyə icazə verdiyini yoxlayım (repo public ola bilər). Fontları self-host et (`font-display: swap`, başlıq fontunu preload et), Google Fonts CDN-ə bağlanma.

## 2. Dizayn sistemi (CSS custom properties)

```
--color-bg:            #000000;   /* əsas fon */
--color-bg-alt:        #0a0a0a;   /* alternativ bölmə fonu (lazım olsa) */
--color-accent:        #FFB700;   /* vurğu rəngi */
--color-text:          #FFFFFF;
--color-text-muted:    #858585;   /* nav default, ikinci dərəcəli mətn */
--color-card-dark:     #1f1f1f;   /* team kartlarının məlumat hissəsi */
--color-icon-btn:      #3a3a3a;   /* sosial ikon düymələrinin default fonu */
--color-card-light:    #FFFFFF;   /* oyun kartları və form kartı */
--header-h:            /* dizayna uyğun, təxminən 88px (1930px frame-də) */
```

Dəqiq tonları PDF-dən nümunə götürərək yoxla. `#FFB700`, `#FFFFFF`, `#000000` və `#858585` istifadəçinin verdiyi palitradır, dəyişdirmə. Əlavə ton lazım olsa (kart fonları, ikon düymə fonu, ayırıcı xətlər), bu palitraya uyğun tünd/boz tonlardan istifadə et və dəyərləri CSS dəyişənlərində saxla. `#858585`-in qara fonda kontrastı AA-ya çatır (təxminən 5.9:1), kiçik mətn üçün də yararlıdır, ağ kartda isə ikinci dərəcəli mətn üçün istifadə etmə (kontrast 3.5:1-dən aşağıdır), orada daha tünd boz götür.

Başlıq üslubu: hər bölmə başlığı iki rəngli, böyük hərflə. Əvvəlki söz(lər) ağ, sonuncu söz `#FFB700`:
- `CONNECT TO OUR` + `WORLDS` (PDF-də görünən söz "WORLDS"-dür, "WORLD" yox)
- `FEATURED` + `GAMES`
- `GET IN` + `TOUCH`
- About: bax bölmə 3.5

Ölçülər: başlıqlar `clamp()` ilə fluid olsun (təqribən `clamp(3rem, 4.5vw, 5.5rem)`; Home başlığı daha böyük). PDF-in frame eni təxminən 1930px-dir, ona görə `1930px`-də PDF-ə piksel səviyyəsində uyğunluq hədəflə, `1440`-da da düzgün görünsün.

Hərəkət: bütün keçidlər 200-300ms, `cubic-bezier(.22,.61,.36,1)`. `prefers-reduced-motion: reduce` olduqda smooth scroll və animasiyaları söndür (indikator birbaşa yerini dəyişsin).

## 3. Bölmələr

Sayt tək səhifəlidir (anchor naviqasiyası). Hüquqi səhifələr istisnadır (bölmə 6).

### 3.1 Header (bütün saytda sabit)
- Sol üstdə PixelNodes loqosu. Kliklənəndə səhifə hamar şəkildə ən yuxarıya (Home) qayıdır. URL-dəki hash təmizlənir (`history.replaceState`).
- Sağda menyu: `HOME`, `GAMES`, `ABOUT`, `CONTACT`. Müvafiq olaraq `#home`, `#games`, `#about`, `#contact` bölmələrinə gedir. Qeyd: köhnə saytda "Team" idi, yeni dizaynda "About"-dur; köhnə `#team` linki `#about`-a yönləndirilsin ki, mövcud linklər sınmasın.
- Header sayt aşağı sürüşdükcə yuxarıda sabit qalır, heç vaxt yox olmur (`position: fixed` və ya `sticky`, tam qara fon, yüksək `z-index`). Bölmələrə sürüşərkən başlıq header altında qalmasın: `scroll-margin-top: var(--header-h)`.
- Menyu elementlərinin altında tək bir sürüşən indikator xətti var (`<span class="nav-indicator">`, `transform: translateX()` + `width` keçidi ilə). Rəngi `#FFB700`, qalınlığı dizayna uyğun (təxminən 3-4px, yuvarlaq uclu).
  - Default yazı rəngi `--color-text-muted`. Hover olduqda yazı `#ffffff` olur (aktiv element hover olduqda `#FFB700` qalır).
  - Klik: indikator dərhal kliklənən elementin altına sürüşür, o elementin yazısı və xətti `#FFB700` olur, səhifə hədəf bölməyə hamar sürüşür. Səhifə hədəfdən aşağıdadırsa yuxarı, yuxarıdadırsa aşağı sürüşür (təbii smooth scroll).
  - Scroll-spy: istifadəçi əl ilə sürüşdürəndə də indikator hazırda görünən bölməyə uyğun sürüşsün (`IntersectionObserver`). Klikdən sonra smooth scroll bitənədək scroll-spy bloklansın ki, indikator aralıq bölmələrdə yanıb-sönməsin (`scrollend` hadisəsi, yoxdursa timeout fallback).
  - `HOME` aktivliyi həm "Connect to our worlds", həm də Card Kingdom bölməsini əhatə edir. Saytı ilk açanda aktiv Home-dur.
  - İndikatorun mövqeyi `resize`, `document.fonts.ready` və dil dəyişimində yenidən hesablanmalıdır.
  - `aria-current="true"` aktiv elementdə.
- Mobil (<768px): loqo sol, hamburger sağ; menyu header altından açılan panel; header yenə sabit qalır; aktiv element `#FFB700` + sol xətt. Tablet və mobil üçün qərarları dizayn dilinə uyğun özün ver.
- Dil seçimi (`EN / AZ`): PDF-də göstərilməyib. Əgər mövcud və işləkdirsə, silmə: menyunun sağ ucunda kiçik, eyni üslubda saxla. Mənə final hesabatda bu qərarı qeyd et.

### 3.2 Home: "Connect to our worlds"
- Sayt açılanda ilk görünən hissədir (`id="home"` buradan başlayır). Tam ekran hündürlüyü (`100svh - header`), qara fon.
- Sol: iki rəngli başlıq `CONNECT TO OUR` + `WORLDS`, altında iki düymə: `Games` və `Get in Touch`.
  - `Games` düyməsi `#games` bölməsinə, `Get in Touch` isə `#contact` bölməsinə hamar sürüşdürür (header ilə eyni davranış, indikator da müvafiq yerə sürüşür).
- Sağ: `constellation` şəkli (bürc, qara fonda ağ ulduzlar). Şəkli `object-fit: contain` ilə yerləşdir; mümkündürsə çox yüngül, `prefers-reduced-motion`-a hörmət edən parıldama animasiyası əlavə et (yalnız SVG olarsa; PNG üçün animasiya uydurma).
- Bu bölmədəki düymələrin özəl hover vəziyyəti var (bölmə 4.2): fon `#FFB700`, yazı qara, düymə bir az yuxarı qalxır və altına `#FFB700` kölgə düşür.

### 3.3 Home: Card Kingdom
- Home-un davamıdır (nav-da hələ Home aktivdir). Tam eni, tam ekran hündürlüyündə hero. Fon: Card Kingdom trailer videosu (bax aşağı), alt yarıda mətnin oxunması üçün tünd qradiyent/örtük.
- Mərkəzləşdirilmiş sütun: tacla birlikdə `logo.png` (CARD KINGDOM), altında təsvir mətni: "Stack cards, merge them and grow your kingdom during the day, and protect your land against waves of bandits at night. A survival micro-RTS card game that takes you from survival to ruler of the island." (max-width təxminən 700px, mərkəzləşdirilmiş, ağ).
- Altında `Wishlist now!` düyməsi (pill forma, ağ çərçivə). Klik Steam səhifəsinə aparır (`target="_blank" rel="noopener noreferrer"`). Steam URL-i tək yerdə (məzmun konfiqurasiyası, bölmə 5.2) saxla: `steamUrl`. Mənim URL-i verməyibsə `TODO(steam-url)` ilə placeholder qoy və hesabatda qeyd et.
- Diqqət: PDF-dəki fon şəklinin içində "Wake up my Prince!" banneri var və mətn/düymə onun üstünə düşüb (üst-üstə düşmə dizayn xətasıdır). Fonda banner olmayan variant istifadə et (bölmə 1-də belə tələb olunur). Banner şəklin içindədirsə, mətn bloku onun üstünə düşməsin, qərarı hesabatda qeyd et.
- Hero fonu video olmalıdır (GIF istifadə etmə: həcmi 10-20 dəfə böyük və keyfiyyəti pisdir). Spesifikasiya:
  - `<video autoplay muted loop playsinline preload="metadata" poster="hero-poster.webp">` ilə `<source>`-lar: `hero-trailer.webm` (varsa), `hero-trailer.mp4`; mobil və dar ekranlar (≤768px) üçün `hero-trailer-720.mp4` (`media` atributu və ya JS ilə seçim). `object-fit: cover`, `aria-hidden="true"`, `disablepictureinpicture`, nəzarət paneli yoxdur.
  - Poster ilk kadrdır və LCP elementidir: dərhal göstərilsin, video hazır olanda yumşaq keçidlə (opacity) üzərinə çıxsın.
  - Video görünmədən pauza olunsun (`IntersectionObserver`: hero ekrandan çıxanda `pause()`, qayıdanda `play()`), batareya və CPU qənaəti üçün.
  - `prefers-reduced-motion: reduce`, `Save-Data` aktiv olduqda və ya `play()` rədd edildikdə (məsələn, enerji qənaəti rejimi) yalnız poster qalsın.
  - Video təxminən 48-49 saniyədir və tam təkrarlanan (seamless) deyil: son kadrdan birinci kadra atlama görünəcək. Sıçrayışı gizlətmək üçün sonda və başlanğıcda qısa qara fade (təxminən 400ms örtük) tətbiq et və ya hesabatda mənə videonun başlanğıc/son kadrının uyğunlaşdırılmasını təklif et.
  - Videoda "Wake up my Prince!" kimi baked-in yazılar varsa, mətn/düymə bloku onların üstünə düşməsin; mövqeyi PDF-dən çıxış edərək tənzimlə və qərarını hesabatda yaz.
  - Fayl ölçüsü qaydası: hər video faylı GitHub-un 100MB limitindən çox-çox aşağıda olmalıdır. Repoda ölçü həddindən artıqdırsa (mp4 > 25MB), commit etmə və mənə sual ver. Git LFS-ə keçməzdən əvvəl də soruş (GitHub Pages LFS faylları düzgün xidmət etmir).
  - FFmpeg ilə sıxma əmrini `md-files/md-front/home-and-card-kingdom.md` faylına yaz (məsələn, `-c:v libx264 -crf 24 -preset slow -an -movflags +faststart`; WebM üçün `libvpx-vp9`), ki, sonradan video dəyişəndə təkrar istifadə olunsun.

### 3.4 Featured Games (`id="games"`)
- Başlıq: `FEATURED` + `GAMES`.
- Kart şəbəkəsi: desktopda 3 sütun (max-width təxminən 1200px), tabletdə 2, mobildə 1. Kartlar ağdır (`--color-card-light`), küncləri yuvarlaq, üstdə şəkil, altda başlıq (qalın), qısa təsvir (boz, kiçik), kartın dibində nazik ayırıcı xətt və sağda `Learn more →`.
- ƏN VACİB: Card Kingdom birinci olmalıdır. Sıralama məlumatında açıq `order` sahəsi ilə təmin et (CK `order: 0`), kodda hardcode etmə.
- CK-dan sonra saytda əvvəl olan bütün oyunlar gəlir. Onları mövcud məlumat mənbəyindən (kod, JSON, DB, admin) oxu və itirmə; dizayn dilinə uyğun kartlara çevir. PDF-dəki üç eyni kart placeholder-dir.
- `Learn more →` müvafiq oyunun saytına və ya Steam səhifəsinə aparır (`target="_blank" rel="noopener noreferrer"`). CK üçün Steam URL-i istifadə et. URL-i olmayan oyunda link render etmə və ya düyməni deaktiv göstər (qırıq link buraxma).
- All / Mobile / PC / Console filtri yeni dizaynda göstərilməyib. Vizual olaraq çıxar, amma məlumat modelində `platforms` sahəsini saxla ki, sonradan qaytarmaq asan olsun.
- `Learn more →` mətn linkidir: hover-də ox 4px sağa sürüşür və mətn altından `#FFB700` xətt çəkilir (ağ kartda sarı mətn kontrastı pisdir, ona görə mətn qaralığını saxla). Kartın özünə əlavə effekt əlavə etmə.

### 3.5 About (`id="about"`)
- Bölmə iki hissədən ibarətdir: ağ mətn blokunda "PixelNodes / About Us" və altda komanda.
- Başlıq hissəsi: sol yuxarıda `PIXELNODES` (sarı, böyük), onun altında mərkəzləşdirilmiş `ABOUT US` başlığı (PDF-də sarı), sonra About mətni (ağ, rahat oxunan, max-width təxminən 800px, Inter). PDF-də bu hissədə mətn görünmür, dəqiq düzülüşü PDF-in bu bölməsinin görünən elementlərinə görə qur, qərarını hesabatda yaz.
- About mətni mənim tərəfimdən verilir: `code/content/about.json` (`en` və `az` açarları; və ya mövcud i18n formatı). Mətn gəlməyibsə, köhnə saytdakı mövcud mətnlərdən istifadə et ("We tell stories through games. Inspired by culture, powered by imagination.", "Creating games that matter") və qalanı üçün `TODO(copy)` placeholder qoy. Öz-özünə şirkət haqqında fakt uydurma.
- Komanda hissəsi: üstdə mərkəzləşdirilmiş mətn "Creative minds and talented individuals who bring our visions to life" (boz-ağ), altında 4 kart:
  - Nurlan Osmanov (Team Lead): LinkedIn, GitHub
  - Tahir Yaqubov (Game Designer): LinkedIn
  - Qazanfar Seferov (Developer): LinkedIn, GitHub
  - Nijat Aliyev (Game Artist): LinkedIn, Instagram
  Adların yazılışı PDF-dən oxunub, dəqiq yazılışı məndən təsdiq alınana qədər `code/content/team.json`-da saxla (bölmə 5.2). Sosial linklərin URL-ləri də oradadır; verilməyibsə həmin ikonu göstərmə.
- Kart: üstdə ağ fonda kvadrat portret, altda tünd (`--color-card-dark`) məlumat paneli: ad (ağ, qalın), vəzifə (`#FFB700`, qalın), dairəvi ikon düymələri. Küncləri yuvarlaq (təxminən 16px).
- Komanda ikon düymələri bölmə 4.3 qaydasına tabedir.
- Desktopda 4 sütun, tabletdə 2, mobildə 1.

### 3.6 Contact (`id="contact"`)
- İki sütun, qara fon. Bütün mövcud funksionallıq qorunur (Name, Email, Subject, Message sahələri, göndərmə, nəticə bildirişi, validasiya), dəyişən yalnız vizual görünüşdür.
- Sol: iki rəngli başlıq `GET IN` + `TOUCH`, altında boz mətn "Have a question or want to work with us? Send us a message!", sonra e-poçt sətri (ağ poçt ikonu, `Email` etiketi qalın, ünvan `pixelnodesofficial@gmail.com`, `mailto:` link). PDF-də e-poçt iki dəfə təkrarlanıb (placeholder), unikal ünvan bir dənədir, ikinci ünvan verilməyibsə təkrarlama. `Follow us` etiketi və altında Instagram və Discord ikon düymələri (köhnə saytdakı linklər: `https://www.instagram.com/pixelnodes.official`, `https://discord.gg/zfEabCmwTz`).
- Sağ: ağ forma kartı (küncləri yuvarlaq, yuxarıda yüngül boz kölgə/xətt). Etiketlər tünd, qalın; inputlar ağ, nazik boz çərçivə, yuvarlaq künc; `Message` çoxsətirli. Altda `Send` düyməsi.
- Instagram, Discord və Send düymələrinin dəqiq HTML/CSS quruluşunu mən ayrıca verəcəyəm (bölmə 4.4). Onları olduğu kimi götür, yalnız bu sənəddəki hover/focus qaydalarını tətbiq et.
- LinkedIn linki köhnə saytda var idi, yeni dizaynda yoxdur. Çıxarma qərarını hesabatda qeyd et.
- Form UX: göndərilərkən düymə `disabled` + yükləmə vəziyyəti; uğur və xəta mesajı səhifəni yeniləmədən, `aria-live="polite"` regionunda; hər sahə üçün sətirdaxili xəta mesajı; uğurdan sonra form sıfırlanır.

### 3.7 Footer
- Qara fon, üst xətt ayırıcı. Üç sütun:
  - Sol: loqo + "Creating games that matter".
  - Orta, başlıq "Navigation": Home, Games, About, Contact (PDF-də "Team" yazılıb; header ilə uyğunluq üçün "About" istifadə et). Linklər header ilə eyni hamar sürüşməni edir.
  - Sağ, başlıq "Legal": Privacy Policy, Terms of Service, Cookies Policy. Bu səhifələr mövcud deyildi, bölmə 6-ya uyğun yarat.
- Altda mərkəzləşdirilmiş "© {cari il} PixelNodes. All rights reserved." (il avtomatik hesablansın).

## 4. Qlobal davranışlar

### 4.1 Kursor problemi (düzəliş)
Hazırda siçan bəzi düymələrin üstünə gələndə kursor yox olur. Səbəbi tap və düzəlt: `cursor: none`, custom cursor skripti, `pointer-events` konflikti, üst-üstə düşən görünməz qatlar, `cursor: url(...)` yüklənməməsi, hamısını yoxla. Qayda:
- Bütün interaktiv elementlərdə (`a`, `button`, `[role=button]`, `summary`, `label[for]`, `select`, submit, loqo, nav elementləri, kartlar, ikon düymələri, hamburger) `cursor: pointer` (əl işarəsi).
- Mətn inputlarında `cursor: text`, `disabled` elementlərdə `cursor: not-allowed`.
- Heç bir yerdə `cursor: none` qalmasın. Qlobal `*` qaydası ilə deyil, aydın seçicilərlə həll et.

### 4.2 Düymələr (ümumi qayda)
Bütün düymələr (Connect hero-dakı `Games`/`Get in Touch`, `Wishlist now!`, `Send`) pill formada, ağ çərçivəli olmalıdır:
- Default: şəffaf fon, 2px `#FFFFFF` çərçivə, ağ yazı, qalın şrift.
- Hover/focus-visible: fon `#FFB700`, çərçivə `#FFB700`, yazı qara.
- İstisna: yalnız "Connect to our worlds" bölməsindəki düymələr hover-də həm də təxminən 4px yuxarı qalxır və altına `#FFB700` rəngində yumşaq kölgə düşür (`0 10px 24px rgba(255,183,0,.35)`). Digər bütün bölmələrdə yalnız fon `#FFB700` olur, yazı qara qalır (qalxma və kölgə yoxdur). `Send` düyməsi də bu qaydadadır.
- `:active` vəziyyəti: yalnız 1px aşağı basılma (Connect hero-da).
- Hover effektlərini `@media (hover: hover)` içinə qoy ki, toxunma ekranlarında ilişib qalmasın.
- Fokus: `:focus-visible` üçün `outline: 2px solid #FFB700; outline-offset: 3px`.

### 4.3 İkon düymələri (Instagram, Discord, LinkedIn, GitHub)
- İkonlar inline SVG olmalı və `fill: currentColor` istifadə etməlidir (şəkil/`<img>` olmasın), ki, rəng keçidi işləsin.
- Default: dairəvi (və ya mockup-dakı formada) fon, ağ ikon.
- Hover/focus-visible: fon `#FFB700`, ikon ağdan qaraya keçir. Keçid 200ms.
- Hər ikon düyməsində `aria-label` (məsələn, "Instagram", "Discord") və `target="_blank" rel="noopener noreferrer"`.

### 4.4 Mənim verəcəyim düymə strukturları
`Send`, Instagram və Discord düymələrinin HTML/CSS strukturunu mən `resource/` qovluğunda `send-button.html`, `instagram-button.html`, `discord-button.html` fayllarında verəcəyəm (adlar bir az fərqli ola bilər, qovluğa baxıb özün tap). Bu faylları oxu və strukturu olduğu kimi tətbiq et, öz versiyanı yazma. Yalnız bu sənədin 4.1-4.3 hover/cursor/focus qaydalarını üzərinə tətbiq et və SVG-lərin `currentColor`-a uyğun olmasını təmin et. Bu fayllar `resource/`-da tapılmayıbsa, bu üç düymə üçün 4.2 və 4.3 qaydalarına əsasən müvəqqəti versiya yaz, `TODO(user-snippet)` ilə işarələ və hesabatda qeyd et.

### 4.5 Responsivlik, əlçatanlıq, performans
- Breakpoint-lər: ≥1200 desktop, 768-1199 tablet, <768 mobil. Üfüqi scroll heç yerdə olmasın (390px-də də).
- Semantik HTML (`header`, `nav`, `main`, `section[aria-labelledby]`, `footer`), tək `h1` (Home başlığı), klaviatura ilə tam istifadə, kontrast WCAG AA (qara fonda `#FFB700` və ağ mətn uyğundur; ağ kartda sarı mətn istifadə etmə).
- Hero poster şəkli `fetchpriority="high"`; fold-dan aşağı şəkillər `loading="lazy"` və `width/height` (CLS yoxdur); şəkillər üçün WebP/AVIF + fallback, `srcset`.
- Layout shift və flash-ə yol vermə: fontlar üçün `size-adjust`/fallback seçimi.

## 5. Backend

### 5.0 Əsas fakt: sayt çox güman ki, statikdir
`CNAME` faylı və kökdəki `index.html` GitHub Pages əlamətidir (C1-də təsdiq et). GitHub Pages yalnız hazır faylları göstərir, orada server kodu işləmir. Yəni `/api/contact` kimi bir ünvanı canlı saytda yalnız xarici xidmət və ya ayrıca server işlədə bilər. Buna görə arxitektura belə olsun:
- Frontend yalnız konfiqurasiyadakı bir ünvana sorğu göndərir: `code/js/config.js` içində `CONTACT_ENDPOINT` (lokalda `/api/contact`).
- Lokalda bu ünvanı `code/backend/` içindəki kiçik server qarşılayır (5.1).
- Canlı yayımda həmin ünvan bir xarici xidmətə yönləndiriləcək (hazır form xidməti, serverless funksiya və s.). Bunu SEÇMƏ: A3-ə uyğun mənimlə danış. `md-files/md-back/deploy-notes.md`-də 2-3 variantı sadə dillə yaz (məsələn, "ən sadəsi: hazır pulsuz form xidməti, 10 dəqiqəlik qurulum, aylıq məhdud say"; "daha çevik: öz serverless funksiyamız"), hər birinin xərci, riski və mənim üçün nə demək olduğunu, tövsiyəni də. İcra etmə, yalnız plan.
- Hosting-də statik fayllar üçün yayım addımı da lazımdır (B-dəki xəbərdarlıq): `code/` + `docs/images`, `docs/fonts`, `docs/video` birləşdirilib kökdə (`/`) yerləşməlidir. Bunu da yalnız plan kimi `deploy-notes.md`-də sadə dillə yaz.

### 5.1 Lokal server (`code/backend/`)
- Mümkün qədər az asılılıqlı Node serveri: `code/backend/dev-server.js`. Kökdə `package.json` (mövcud `package-lock.json` ilə uyğunlaşdır, əvvəlcə onun nə olduğuna bax), `npm run dev` skripti.
- Statik fayllar bölmə B-dəki yönləndirmə ilə xidmət olunur. Content JSON faylları `fetch` ilə yükləndiyi üçün sayt `file://` ilə yox, bu server vasitəsilə açılmalıdır (bunu `HOW-TO-RUN.md`-də sadə dillə yaz).
- `POST /api/contact` (JSON: `name`, `email`, `subject`, `message`, gizli `website` honeypot sahəsi). Məntiqi `code/backend/contact-handler.js`-də saf funksiya kimi yaz ki, sonradan serverless funksiyada təkrar istifadə olunsun.
- Validasiya hər iki tərəfdə eyni qaydalarla (client + server, server məcburi): trim, uzunluq (`name` 2-80, `email` ≤254 və düzgün format, `subject` 3-120, `message` 10-3000), CR/LF injection-un qarşısını al, HTML-i escape et.
- Spam qorunması: honeypot (dolubsa uğurlu kimi cavab ver, göndərmə), IP üzrə rate limit (məsələn, saatda 5 sorğu, `429`), body ölçü limiti. Captcha əlavə etməzdən əvvəl mənimlə danış (A3).
- Göndərmə rejimləri: default "dry-run": mesaj konsola yazılır və `local-data/messages.log` faylına əlavə olunur (gitignore-dadır), real e-poçt getmir. Yalnız mən `.env` faylını doldurub açıq istəsəm SMTP (`nodemailer`) ilə `pixelnodesofficial@gmail.com`-a getsin (`Reply-To` göndərənin e-poçtu; mövzu `[PixelNodes Contact] {subject}`). Sirlər (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`, `CONTACT_FROM`) yalnız `.env`-dən oxunsun, `.env.example` yarat, `.env` heç vaxt commit olunmasın. Gmail üçün "App Password" lazım olduğunu `contact-form.md`-də sadə dillə yaz.
- Cavab formatı: `200 {ok:true}`, `400 {ok:false, errors:{field:message}}`, `429`, `500` (ümumi mesaj, daxili xətanı sızdırma). Şəxsi məlumatı artıq loglama.
- Server yalnız `localhost`-da dinləsin (şəbəkəyə açılmasın).

### 5.2 Məzmun məlumatları
Oyunlar, komanda və About mətni kodda hardcode olunmasın, `code/content/` altındakı JSON fayllardan gəlsin (köhnə saytda başqa mənbə varsa, onu oxu və məlumatları itirmə):
- `games.json`: `id`, `title`, `description`, `image`, `url`, `steamUrl?`, `platforms[]`, `order`, `featured`. Card Kingdom `order: 0`.
- `team.json`: `name`, `role`, `photo`, `links: { linkedin?, github?, instagram? }`.
- `about.json`: `en` və `az` açarları.
- Sayt dilləri (`EN`/`AZ`) mövcuddursa, mətn açarları hər iki dildə olsun.
- Redaktə qaydasını `md-files/md-back/content-data.md`-də sadə dillə yaz ki, mən sonradan mətn dəyişmək istəyəndə hansı faylı necə açacağımı bilim.

### 5.3 SEO və meta
`<title>`, `meta description`, Open Graph/Twitter kartları, favicon dəsti, `lang` atributu, `code/sitemap.xml` (hüquqi səhifələr daxil), `code/robots.txt`, canonical link.

## 6. Hüquqi səhifələr
Footer-dakı Privacy Policy, Terms of Service və Cookies Policy üçün ayrı səhifələr yarat: `/privacy-policy`, `/terms-of-service`, `/cookies-policy` (fayllar: `code/privacy-policy/index.html`, `code/terms-of-service/index.html`, `code/cookies-policy/index.html`).
- Eyni header/footer və dizayn dili (qara fon, ağ mətn, `#FFB700` başlıqlar), oxunaqlı sütun eni. Bu səhifələrdə header linkləri `/#games` kimi ana səhifənin bölmələrinə aparır və logoya klik ana səhifəyə qaytarır.
- Məzmun layihə qaralamasıdır: HTML-in yuxarısında "Draft: hüquqşünas tərəfindən yoxlanmalıdır" kod şərhi qoy (ziyarətçiyə görünməsin) və final hesabatda bu xəbərdarlığı yaz. Fakt uydurma. Yalnız sayt realda nə edirsə onu yaz: contact formda ad, e-poçt, mövzu və mesaj toplanır və e-poçtla göndərilir; hosting/analitika/cookie istifadəsi kod yoxlanılaraq müəyyən olunur.
- Rekvizitlər: təşkilat adı "Pixelnodes Studio" MMC, əlaqə e-poçtu `pixelnodesofficial@gmail.com`. Tətbiq olunan hüquq, yurisdiksiya və məsuliyyətin məhdudlaşdırılması kimi hüquqi mülahizə tələb edən bəndləri `TODO(legal)` ilə işarələ, özün qərar vermə.
- Cookies: saytın real cookie/local storage istifadəsini audit et (dil seçimi, analitika, üçüncü tərəf skriptləri). Yalnız zəruri cookie istifadə olunursa, cookie banner əlavə etmə, Cookies Policy-də bunu açıq yaz. Qeyri-zəruri cookie (analitika, reklam) varsa, razılıq banneri əlavə et (`Accept` / `Decline`, seçim yadda saxlanılır, razılıqsız skriptlər yüklənmir) və bu qərarı hesabatda qeyd et.
- Hər üç səhifə `sitemap.xml`-ə və footer-ə bağlanır.

## 7. Qəbul meyarları (özün yoxla, nəticəni hesabata yaz)
Playwright (və ya mövcud test aləti) ilə real brauzerdə, lokal serverdə yoxla, ekran görüntüləri çək: 1930, 1440, 1024, 768, 390 enləri. PDF ilə yan-yana müqayisə et.
1. Header sabitdir: ən aşağıda da görünür; loqoya klik yuxarı qaytarır.
2. Nav-a klik: indikator sürüşür, yazı və xətt `#FFB700` olur, səhifə doğru istiqamətdə hamar sürüşür; əl ilə scroll-da indikator bölməyə uyğun yerini dəyişir; hover-də default yazı `#ffffff` olur.
3. `Games` → Featured Games, `Get in Touch` → Contact bölməsinə aparır; `Wishlist now!` Steam URL-ə yeni tabda açılır.
4. Featured Games-də Card Kingdom birincidir; köhnə oyunların hamısı yerindədir; `Learn more →` düzgün URL-ə aparır.
5. Bütün düymələrdə kursor əl işarəsidir, heç bir yerdə yox olmur (`getComputedStyle(el).cursor` ilə dəqiq yoxla).
6. Düymələrin default/hover rəngləri 4.2 ilə `getComputedStyle` səviyyəsində uyğundur: default ağ çərçivə, hover `#FFB700` fon + qara yazı; yalnız Connect hero-da qalxma + sarı kölgə.
7. İkon düymələrində hover-də fon `#FFB700`, ikon qara (SVG `currentColor`).
8. Contact form: boş/səhv sahələrdə sətirdaxili xəta; düzgün göndərmədə uğur mesajı və dry-run nəticəsi (`local-data/messages.log`); honeypot və rate limit `curl` ilə yoxlanıb.
9. `/privacy-policy`, `/terms-of-service`, `/cookies-policy` açılır, footer-dən linklənir, `sitemap.xml`-dədir.
10. Konsolda xəta/xəbərdarlıq yoxdur; Lighthouse (mobil): Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95. Göstəricilərə çatılmayıbsa səbəbi yaz.
11. Heç bir sirr commit olunmayıb; `.env.example` var; `.env` və `local-data/` `.gitignore`-dadır.
12. Hero video: autoplay və loop işləyir (Chrome, Safari/iOS, Firefox), səssizdir, ekrandan çıxanda pauza olunur, `prefers-reduced-motion`-da yalnız poster görünür, mobildə 720p variant yüklənir; poster video yüklənənə qədər dərhal görünür.
13. Repoya əlavə olunan ən böyük fayl 25MB-dan kiçikdir; repo GitHub-a push olunacağı üçün (ola bilər ki, public repo) heç bir sirr, şəxsi məlumat və ya lisenziyası yoxlanılmamış font faylı commit olunmayıb.
14. Köçürmədən və dizayndan sonra heç bir şəkil, font, skript, JSON 404 vermir (şəbəkə sorğularını yoxla).
15. md-fayllar: B-dəki hər sahə üçün aid md faylı var və kodla uyğundur; `CHANGELOG.md` yenilənib; `PROJECT-STATE.md` cari vəziyyəti əks etdirir; hər iş blokuna hesabat var; `CLAUDE.md` mövcuddur.
16. Yalnız lokal: `git status` və `git log` yoxlanıb, push edilməyib, `CNAME` dəyişməyib, uzaq (remote) ayarlar toxunulmazdır.
17. `START-LOCAL.bat` təmiz vəziyyətdən (node_modules olmadan) iki klikə sayt açır; `HOW-TO-RUN.md` bunu düzgün izah edir.
18. `resource/` qovluğu dəyişməyib (git diff-də `resource/` yoxdur); ondan götürülən hər fayl `assets.md` cədvəlində göstərilib.

## 8. Yekun hesabat
İş bitəndə `md-files/reports/` altında yekun hesabat yaz və mənə söhbətdə A2 formasında, sadə dillə qısa danış:
- Nə hazır oldu (açıb baxanda nə görəcəyəm).
- Hansı qərarları özün verdin (dil seçimi, LinkedIn, filtr, banner, kiçik görünüş qərarları).
- Hansı işarələr qaldı: çatışan assetlər, Steam URL, About mətni, team linkləri, font faylları, hüquqi `TODO(legal)` bəndləri.
- Hansı yoxlamalar edildi və nəticəsi, nə yoxlanmadı.
- Mənim növbəti addımım nədir (məsələn, hansı faylı hara atmalıyam, hansı suala cavab verməliyəm).
- Sonda həmişəki sətir: "Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib."
