# Məzmun faylları (oyunlar, komanda, About)
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: group/badge, about açarları
Əhatə etdiyi fayllar: `code/content/games.json`, `code/content/team.json`, `code/content/about.json`, `docs/images/team/`, `docs/images/games/`
Xülasə: Saytdakı oyunlar, komanda üzvləri və About mətni kodda deyil, üç sadə mətn faylındadır. Onları Notepad ilə açıb dəyişmək olar, sayt avtomatik yenilənir.

## Faylı necə açmaq (sadə dil)
1. Layihə qovluğunda `code` → `content` qovluğuna gir.
2. Fayla sağ klik → "Open with" (Birlikdə aç) → **Notepad**.
3. Dəyiş, **Ctrl+S** ilə yadda saxla.
4. Brauzerdə saytı yenilə (F5). Server açıq deyilsə, START-LOCAL.bat.
Qaydalar: dırnaqları (`"`) və vergülləri silmə; mətndə dırnaq lazımdırsa `\"` yaz. Səhv etsən sayt həmin hissəni göstərmir — narahat olma, geri qaytarmaq olar (GitHub Desktop → sağ klik → "Discard changes").

## Komanda üzvünü gizlətmək / göstərmək
`team.json`-da üzvün `"visible": true` (göstər) və ya `"visible": false` (gizlət) yaz. Məlumat silinmir. İndi Amina Islam və Riad Veliyev `false`-dur.

## Yeni üzv əlavə etmək
1. Portreti (kvadrata yaxın, ağ fonda, ən azı 800x800) `docs/images/team/` qovluğuna at, adı kiçik hərflə və tire ilə olsun: məs. `ali-mammadov.png`.
2. `team.json`-da bir üzvün blokunu (`{` ilə `}` arası) kopyala, sonuncu `}`-dan sonra vergül qoy və yapışdır.
3. Dəyiş: `"id"` (təkrarsız ad), `"order"` (sıra rəqəmi), `"name"` (`"en"` ingiliscə, `"az"` azərbaycanca yazılış), `"role"` (`"en"` və `"az"`), `"photo": "/images/team/ali-mammadov.png"`, `"links"` (LinkedIn, GitHub, Instagram, ArtStation; olmayanı sil). Linklər `https://` ilə başlamalıdır.

## Üzvü silmək
Ən rahatı: `"visible": false`. Tam silmək üçün onun blokunu (və qarşısındakı vergülü) sil; şəkil faylını da silə bilərsən.

## Oyunlar (`games.json`)
Eyni məntiq: `"order"` (kiçik = əvvəl; Card Kingdom 0-dır), `"visible"`, `"title"`, `"description"` (`en`/`az`, boş `az` → ingiliscə göstərilir), `"image"` (`docs/images/...` → `/images/...`), `"url"` (Learn more linki), `"steamUrl"`, `"platforms"` (pc/mobile/console; gələcək filtr üçün).
**Card Kingdom Steam linki** `card-kingdom` blokunda `"steamUrl"`-dadır (həm "Wishlist now!", həm kartdakı "Learn more" bunu işlədir). Dəyişmək üçün yalnız ünvanı dəyiş.

## v2 sahələri
- `games.json`: `"group": "featured"` (böyük kart, hazırda Card Kingdom) və ya `"jam"` (Game jam & prototypes). `"badge": {"en": "Coming soon", "az": "Tezliklə"}` — kartdakı sarı etiket, silsən etiket görünmür.
- `about.json`: `titleAccent`, `titleRest`, `paragraphs`, `sloganStart`, `sloganAccent`, `teamTitle`, `teamIntro`.

## About mətni (`about.json`)
`"en"` və `"az"` bölmələri: `titleAccent` (sarı söz), `titleRest`, `tagline`, `heading`, `statement` (böyük cümlə), `lead`, `paragraphs` (hər abzas ayrıca dırnaqda, aralarında vergül), `teamIntro`.

## Claude üçün
JS bütün sahələri `textContent` ilə yazır (HTML inyeksiyası yoxdur), linklər yalnız `https://` qəbul olunur. `_help`, `_todo`, `_source` sahələri şərh rolundadır, kod onları oxumur.
