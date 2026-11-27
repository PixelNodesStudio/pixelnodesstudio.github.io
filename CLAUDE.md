# CLAUDE.md (PixelNodes saytı)

Hər işə başlamazdan əvvəl `md-files/00-START-HERE.md` faylını oxu, sonra `md-files/PROJECT-STATE.md` və yalnız tapşırığa aid md-faylı. Kodun hamısını oxuma, yalnız dəyişəcəyin hissəni aç.

## Daimi qaydalar (qısa)
- **A1 Yalnız lokal.** İstifadəçi həmin an açıq icazə verməyibsə, heç vaxt `git push`, pull request, deploy, GitHub/hosting ayarı etmə (canlı yayım: `md-files/md-back/deploy-notes.md`). `CNAME`-ə toxunma. Lokal commit olar (branch `redesign/2026-11`). Real e-poçt göndərmə (yalnız istifadəçi `.env`-i doldurub açıq istəsə). Hər hesabatın sonunda: "Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib."
- **A2 Sadə dil.** İstifadəçi proqramçı deyil. Qısa, isti, sadə Azərbaycan dili, emoji yox, kod/fayl yolu göstərmə. Forma: Nə etdim / Niyə / Sənin üçün nə dəyişdi / Səndən nə lazımdır / Növbəti addım. Onun etməli olduğu işi nömrələnmiş Windows addımları ilə yaz, komanda yox (`START-LOCAL.bat`).
- **A3 Önəmli qərardan əvvəl soruş:** dizaynda olmayan görünüş qərarı, mövcud funksiyanın silinməsi, xarici xidmət/hesab/pul, struktur/texnologiya dəyişikliyi, yayım/push. 2-3 variant + tövsiyə ver, cavaba qədər həmin işi dayandır.
- **A4 md-fayllar:** hər dəyişiklikdən sonra aid md faylını və `md-files/CHANGELOG.md`-ni yenilə. Kod və md zidd olsa, kod doğrudur, md-ni düzəlt.
- **A5 Hesabat:** hər iş blokundan sonra `md-files/reports/YYYY-MM-DD_HHMM_basliq.md`.
- **A6 Dürüstlük:** yoxlamadığını "işləyir" demə; placeholder və çatışmayanları gizlətmə.
- `resource/` yalnız oxumaq üçündür: dəyişmə, silmə, adını dəyişmə.
