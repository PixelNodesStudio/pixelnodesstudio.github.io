# Ulduzlu arxa plan və bölmə rəngləri
Son yeniləmə: 2026-12-04, nə dəyişdi: ilk versiya (v2 dizayn)
Əhatə etdiyi fayllar: `code/js/sky.js`, `code/css/style.css` (bölmə 3), `code/index.html` (`data-bg` atributları)
Xülasə: Bütün saytın arxasında ulduzlu səma var. Scroll edəndə ulduzlar dərinlik hissi ilə hərəkət edir, siçana reaksiya verir. Bölmələr arasında arxa plan rəngi (qara → bənövşəyi → qara → qızılı-qəhvəyi → qara) yumşaq keçir.

## Necə işləyir
- `sky.js` səhifə açılanda iki element yaradır: `.sky-bg` (bütün səhifə hündürlüyündə bir gradient, z-index -2) və `.sky-stars` (ekranı tutan sabit canvas, z-index -1). Rəng `<html>`-dədir, `body` şəffafdır.
- **Rəng keçidləri:** hər bölmənin `data-bg="#hex"` atributu var (hero/trailer/about `#000000`, games `#3b2a73`, team/contact `#33260a`, footer `#000000`). Bölmənin ortasında rəng sabitdir, kənarlarında (hündürlüyün 22%-i, maks. 320px) qonşu rəngə 12 addımlı easeInOutSine əyrisi ilə keçir. Səhifə hündürlüyü dəyişəndə (ResizeObserver, fontlar, resize) yenidən hesablanır.
- **Ulduzlar:** 3 dərinlik qatı (uzaq/orta/yaxın: ölçü, parlaqlıq, parallax sürəti 0.12/0.3/0.6). Sayı ekran sahəsinə görə (masaüstü ≤620, toxunma ekranı ≤260). Hər ulduz yavaş parıldayır, ~8%-i qızılı tonludur.
- **Parallax:** ulduzun y-i = baza − scroll × dərinlik (ekrandan çıxanda o biri tərəfdən qayıdır).
- **Siçan:** 170px radiusda ulduzlar siçandan yumşaq dalğa kimi uzaqlaşır (yay effekti ilə geri qayıdır), parlaqlaşır, bir-birinə 78px-dən yaxın olanlar qızılı nazik xətlərlə birləşir ("canlı bürc", PixelNodes = node-lar).
- **Axan ulduz:** 9-17 saniyədən bir.
- Performans: hero video ekranı tam tutanda çəkmir; tab gizlənəndə dayanır; DPR maks. 1.75.
- `prefers-reduced-motion`: ulduzlar bir dəfə statik çəkilir, animasiya, parallax, siçan effekti yoxdur.
- Hüquqi səhifələrdə də işləyir (data-bg olmadığı üçün fon qaradır).

## Tez dəyişiklik üçün
Bölmə rəngi → `index.html`-də həmin `<section>`-un `data-bg`-si. Ulduz sayı/ölçü → `LAYERS` və `seed()`. Siçan effekti gücü → `R`, `LINK`, `(14 + 30 * s.d)`. Keçid uzunluğu → `pad` (`buildGradient`).

## Açıq məsələlər
Konseptdəki rənglər prototip idi; seçilmiş tonlar (#3b2a73, #33260a) kartlar oxunaqlı qalsın deyə bir az tündləşdirilib.
