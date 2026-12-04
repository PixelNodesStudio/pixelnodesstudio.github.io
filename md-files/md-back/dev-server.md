# Lokal server
Son yeniləmə: 2026-12-04, nə dəyişdi: HOST=0.0.0.0 ilə şəbəkədə paylaşma
Əhatə etdiyi fayllar: `code/backend/dev-server.js`, `START-LOCAL.bat`, `package.json`, `.claude/launch.json` (yalnız Claude alətləri üçün, gitignore)
Xülasə: Kiçik Node serveri saytı canlıdakı kimi ünvanlarla göstərir, amma faylları yeni qovluqlardan götürür. Yalnız bu kompüterdən açılır.

## Yollar
| URL | Qovluq |
|---|---|
| `/images/*` | `docs/images/` |
| `/fonts/*` | `docs/fonts/` |
| `/video/*` | `docs/video/` (Range sorğuları dəstəklənir → Safari/iOS video) |
| qalan hər şey (`/`, `/css`, `/js`, `/content`, `/privacy-policy/` ...) | `code/` |
| `/api/contact` (POST) | `contact-handler.js` |
Qadağan: `/backend/*`, nöqtə ilə başlayan hər hissə (`.env`, `.git`), `..` ilə qovluqdan çıxış → 404. Qovluq → `index.html` (sonda `/` yoxdursa 301). Tapılmayan → `code/404.html`.

## Komanda üçün şəbəkədə paylaşma (2026-12-04)
`START-LOCAL-TEAM.bat` = `HOST=0.0.0.0` ilə eyni server: eyni şəbəkədəki kompüterlər `http://<bu PC-nin IP>:3000` ilə açır (server açılanda IP-ləri yazır, məs. http://192.168.1.74:3000). Standart `START-LOCAL.bat` yenə yalnız bu kompüterdir. Qadağalar (backend, gizli fayllar, `..`) şəbəkədə də işləyir (yoxlanıb). Windows Firewall: ilk dəfə "Allow access" lazımdır; şəbəkə profili "Public" olsa digər kompüterlər bloklana bilər (2026-12-04-də bu PC-nin Ethernet profili Public idi).
**Həll (2026-12-04, istifadəçinin icazəsi ilə):** ilk "Allow access" Public profildə olduğu üçün Node.js-in icazəsi yalnız Public idi; şəbəkə Private ediləndən sonra bloklandı. Firewall qaydası əlavə olundu: "PixelNodes local site (team preview)" — Inbound, Allow, TCP 3000, yalnız `C:\Program Files
odejs
ode.exe`, yalnız Private profil. Silmək: Windows Defender Firewall → Advanced settings → Inbound Rules → həmin ad → Delete.

## Xüsusiyyətlər
- Standart `127.0.0.1:3000` (PORT dəyişəni) — şəbəkəyə açıq deyil; `HOST=0.0.0.0` olanda şəbəkəyə açıq.
- `.env` öz kiçik oxuyucusu ilə oxunur (asılılıq yoxdur).
- `Cache-Control: no-cache` (dəyişikliklər dərhal görünür), `X-Content-Type-Options: nosniff`.
- `OPEN_BROWSER=1` olanda brauzeri açır; port məşğuldursa yenə brauzeri açır və xəbər verir.

## Yoxlanıb (2026-11-26)
Köhnə sayt köçürmədən sonra 0 xəta ilə açıldı; `/backend/dev-server.js`, `/.git/config`, `/../package.json`, `%2e%2e` → 404; video Range → 206.

## Tez dəyişiklik üçün
Yeni qovluq bağlamaq → `MOUNTS`. Yeni fayl tipi → `MIME`.
