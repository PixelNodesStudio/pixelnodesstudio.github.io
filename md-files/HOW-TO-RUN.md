# HOW TO RUN (saytı öz kompüterində açmaq)
Son yeniləmə: 2026-12-04, nə dəyişdi: komanda üçün START-LOCAL-TEAM.bat
Əhatə etdiyi fayllar: `START-LOCAL.bat`, `package.json`, `code/backend/dev-server.js`
Xülasə: Saytı açmaq üçün bir faylı iki dəfə klikləmək kifayətdir. Sayt yalnız sənin kompüterində açılır, internetə heç nə getmir.

## Bir dəfəlik hazırlıq
Saytı açan kiçik proqram üçün **Node.js** lazımdır (pulsuzdur). Bu kompüterdə artıq quraşdırılıb (2026-11-26). Başqa kompüterdə:
1. Brauzerdə **nodejs.org** saytını aç.
2. Üzərində **LTS** yazılan düyməni bas, faylı yüklə.
3. Faylı aç və hər yerdə **Next** bas, sonda **Finish**.

## Saytı açmaq
1. Layihə qovluğunu aç (GitHub Desktop-da "Show in Explorer").
2. **START-LOCAL.bat** faylına iki dəfə kliklə.
3. Qara pəncərə açılır. İlk dəfə bir dəqiqə gözlə (lazımi paketlər qurulur).
4. Brauzer özü açılır: **http://localhost:3000**. Açılmasa, bu ünvanı brauzerə özün yaz.

## Komandaya göstərmək (eyni şəbəkədə)
1. **START-LOCAL-TEAM.bat** faylına iki dəfə kliklə.
2. Qara pəncərədə "Komanda ucun ... bu linkler:" altında `http://192.168....:3000` kimi link görünəcək. Onu komandaya göndər.
3. Windows "Allow access" (İcazə ver) pəncərəsi çıxarsa, bas.
4. Komanda bu linki öz brauzerində açır (sənin kompüterin açıq və pəncərə bağlı olmamalıdır).
Açılmırsa: Windows Ayarlar → Network & Internet → Ethernet (və ya Wi-Fi) → Network profile type: **Private** seç, sonra faylı yenidən aç. Bu kompüterdə Firewall icazəsi artıq əlavə olunub ("PixelNodes local site (team preview)"). Kompüterin IP-si dəyişə bilər (router verir) — hər dəfə qara pəncərədəki linkə bax.

## Dayandırmaq
Qara pəncərəni bağla. Bu qədər.

## Niyə faylı birbaşa (index.html-ə iki klik) açmaq olmur?
Sayt oyunları, komandanı və About mətnini ayrıca fayllardan oxuyur. Brauzer təhlükəsizlik üçün bunu yalnız "server" vasitəsilə icazə verir. START-LOCAL.bat həmin kiçik serveri işə salır.

## Problem olarsa
- "Node.js tapılmadı" yazırsa: yuxarıdakı "Bir dəfəlik hazırlıq" addımlarını et, sonra kompüteri yenidən başlat.
- "Port 3000 is already in use" yazırsa: sayt artıq başqa pəncərədə açıqdır. O pəncərəni bağla və ya brauzerdə http://localhost:3000 aç.
- Əlaqə formu lokalda real e-poçt GÖNDƏRMİR. Mesajlar `local-data/messages.log` faylına yazılır (yoxlamaq üçün).

## Claude üçün texniki qeyd
`npm run dev` = `node code/backend/dev-server.js` (127.0.0.1:3000). `npm test` = form məntiqinin testi. `npm run build` = canlı sayt nüsxəsi `dist/`-ə (bax `md-back/deploy-notes.md`). `OPEN_BROWSER=1` brauzeri açır. Port `PORT` dəyişəni ilə dəyişir.
