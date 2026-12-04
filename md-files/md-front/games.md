# Featured Games
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: featured kart + Game jam & prototypes
Əhatə etdiyi fayllar: `code/index.html` (`#games`), `code/js/main.js` (`renderGames`), `code/css/style.css` (bölmə 12), `code/content/games.json`
Xülasə: Ağ oyun kartları JSON faylından qurulur. Card Kingdom həmişə birincidir (`order: 0`), sonra köhnə saytın 6 oyunu.

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- Başlıq "OUR GAMES". `games.json`-da `group: "featured"` olan oyun (Card Kingdom) böyük kartda: solda şəkil, sağda tünd panel — sarı `badge` ("Coming soon"/"Tezliklə"), Saira başlıq, təsvir, kiçik **Wishlist now!** (`data-wishlist`, Steam linki avtomatik).
- Altda "GAME JAM & PROTOTYPES" (`.subtitle`) və `group: "jam"` olan 6 köhnə oyun: tünd kartlar, ağ başlıq, boz mətn, sarı "Learn more →".
- Kartlar yarımşəffaf tünd (`rgba(22,20,30,.9)`) — bənövşəyi fon üstündə.
- Render: `main.js` → `renderFeatured()` + `renderGames()`.
- Oyun adları (`featured__title`, `game-card__title`) `lang="en"` daşıyır: ad bütün dillərdə eynidir, böyük hərfdə "I" qalır (istifadəçi tələbi, 2026-12-04).

## v1 qeydləri
## Necə işləyir
- `games.json` → `games[]`; `visible !== false` və `featured !== false` olanlar `order`-ə görə sıralanır.
- Kart: şəkil (2:1, `object-fit: cover`, `loading="lazy"`, en/hündürlük atributları) → başlıq (qalın) → təsvir (#4d4d4d) → nazik xətt → sağda "Learn more →".
- Link: `url`, yoxdursa `steamUrl`; yalnız `https://` qəbul olunur. Heç biri yoxdursa boz, deaktiv "Learn more" (qırıq link yoxdur). Yeni tabda, `noopener noreferrer`.
- "Learn more" hover: ox 4px sağa, altından 2px sarı xətt; mətn qara qalır. Kartın özünə effekt yoxdur.
- Sütunlar: 3 (≥1200), 2 (768-1199), 1 (<768). Grid maks. eni 1470px, aralıq 44px (@1920).
- `platforms` sahəsi saxlanılır (`data-platforms` atributu), filtr UI yoxdur.
- Şəkil `image` (webp), brauzer açmasa `imageFallback` (CK `cover.jpg`, Simurg `main_capsule.png`, Truth or Dare `truthOrDare.jpeg`).
- "Learn more" içində ekranda görünməyən oyun adı var (`.sr-only`) — ekran oxuyucular və SEO üçün.

## Tez dəyişiklik üçün
Oyun əlavə et/gizlət/sırala → `md-back/content-data.md`. Kart görünüşü → `.game-card*` CSS.

## Açıq məsələlər
CK Steam linki var (2026-11-27). Köhnə oyun şəkilləri kiçikdir (315x250) və 2:1-ə kəsilir; daha böyük örtüklər yaxşı olardı. Oyun təsvirlərinin AZ tərcüməsi yoxdur.
