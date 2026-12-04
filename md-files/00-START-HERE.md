# 00 START HERE
Son yeniləmə: 2026-12-04, nə dəyişdi: sky-background.md əlavə olundu
Əhatə etdiyi fayllar: bütün `md-files/`
Xülasə: Bu fayl giriş qapısıdır. Hər sessiyada əvvəlcə bunu, sonra `PROJECT-STATE.md`-ni, sonra yalnız tapşırığa aid md-faylı oxu. Kodun hamısını oxuma.

## Daimi qaydalar (qısa; tam mətn `PROMPT-redesign.md`, bölmə A)
- **A1 Yalnız lokal.** İstifadəçinin həmin an açıq icazəsi olmadan `git push`, pull request, deploy, GitHub/hosting ayarı YOX (sayt 2026-11-27-dən canlıdır; `main`-ə push = canlı yayım). `CNAME`-ə toxunma. Lokal commit olar (branch `redesign/2026-11`). Real e-poçt göndərmə (yalnız istifadəçi `.env`-i doldurub açıq istəsə). Sirr/real şəxsi məlumat yazma. Hər hesabatın sonu: "Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib."
- **A2 Sadə dil.** İstifadəçi proqramçı deyil. Qısa, isti Azərbaycan dili, emoji yox, kod/fayl yolu göstərmə. Forma: Nə etdim / Niyə / Sənin üçün nə dəyişdi / Səndən nə lazımdır / Növbəti addım. Onun edəcəyi işi nömrələnmiş Windows addımları ilə yaz (`START-LOCAL.bat`).
- **A3 Soruş:** dizaynda olmayan görünüş qərarı, funksiyanın silinməsi, xarici xidmət/hesab/pul, struktur/texnologiya dəyişikliyi, yayım. 2-3 variant + tövsiyə; cavaba qədər həmin işi dayandır.
- **A4 md-sistem:** hər dəyişiklikdən sonra aid md + `CHANGELOG.md` (yuxarıya). Kod və md zidd olsa kod doğrudur. Fayl ~150 sətirdən uzun olmasın. CHANGELOG 100 sətri keçsə köhnəni aylıq xülasəyə yığ.
- **A5 Hesabat:** hər iş blokundan sonra `reports/YYYY-MM-DD_HHMM_basliq.md`, sadə dildə.
- **A6 Dürüstlük:** yoxlanmayanı "işləyir" demə; placeholder və çatışmayanları gizlətmə.
- `resource/` yalnız oxumaq üçündür (dəyişmə, silmə, adını dəyişmə, commit etmə — istifadəçi özü edir).

## md-faylların siyahısı
| Fayl | Nə üçün |
|---|---|
| `PROJECT-STATE.md` | Qovluq xəritəsi, hazırkı vəziyyət, açıq məsələlər, istifadəçidən gözlənilən materiallar, dizayndan əvvəlki vəziyyət |
| `CHANGELOG.md` | Qısa jurnal, ən yeni yuxarıda |
| `DECISIONS.md` | Qərarlar, səbəbləri, verilən suallar və cavablar |
| `HOW-TO-RUN.md` (+ komanda üçün START-LOCAL-TEAM.bat) | Windows-da saytı lokalda açmaq (sadə dil) |
| `PROMPT-redesign.md` | Redesign tapşırığının tam mətni |
| `md-front/sky-background.md` | Ulduzlu arxa plan (parallax, siçan effekti) və bölmə rəng keçidləri |
| `md-front/design-system.md` | Rənglər, fontlar, düymə/hover/kursor qaydaları |
| `md-front/header-nav.md` | Header, sarı indikator, scroll-spy, mobil menyu, dil seçimi |
| `md-front/home-and-card-kingdom.md` | Home + Card Kingdom hero, video, poster, FFmpeg əmrləri |
| `md-front/games.md` | Featured Games kartları |
| `md-front/about-team.md` | About mətni və komanda kartları |
| `md-front/contact-front.md` | Contact bölməsi və formun brauzer tərəfi |
| `md-front/footer-legal.md` | Footer + hüquqi səhifələrin görünüşü |
| `md-front/assets.md` | Hər asset: yol, mənbə (`resource/`), vəziyyət |
| `md-back/dev-server.md` | Lokal server, yollar |
| `md-back/contact-form.md` | `/api/contact`, validasiya, spam qorunması, dry-run/SMTP |
| `md-back/content-data.md` | `games.json`, `team.json`, `about.json` necə redaktə olunur |
| `md-back/legal-and-cookies.md` | Hüquqi səhifələr, cookie qərarı, TODO(legal) |
| `md-back/deploy-notes.md` | Canlıya çıxış planı (YALNIZ plan) |
| `reports/` | İş bloklarının hesabatları |
| `Claude_Token.md` | İstifadəçinin öz qeydi (token istifadəsi haqqında), layihə sənədi deyil |
