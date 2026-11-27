# HOW TO RUN (saytı öz kompüterində açmaq)
Son yeniləmə: 2026-11-27, nə dəyişdi: build əmri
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
