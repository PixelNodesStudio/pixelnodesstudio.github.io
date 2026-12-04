# Header və naviqasiya
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: yeni loqo (yalnız bürc) + PIXELNODES yazısı
Əhatə etdiyi fayllar: `code/index.html` (`<header>`), `code/js/main.js` (bölmə 1 və 3), `code/css/style.css` (bölmə 9, 17)
Xülasə: Qara header həmişə yuxarıda qalır. Menyunun altında bir sarı xətt basılan/görünən bölməyə sürüşür. Telefonda hamburger menyu.

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- Loqo: qara yuvarlaq kvadratda yalnız bürc (`pixelnodes-mark-160.png`, mənbə istifadəçinin göndərdiyi şəkil) + yanında Saira 800 "PIXELNODES" (`lang="en"`, AZ-da I qalır). Header yarımşəffaf qara + blur.

## Necə işləyir
- Header `position: fixed`, hündürlük `--header-h`; `main` üstdən eyni qədər boşluq alır; `section[id]` `scroll-margin-top: var(--header-h)`.
- Loqo (`[data-logo]`) ana səhifədə yuxarı sürüşdürür və URL-dən `#...` silir (`history.replaceState`). Hüquqi səhifələrdə adi link (`/`).
- Menyu linkləri `data-nav="home|games|about|contact"`. Bölmələr `data-nav-section` daşıyır; `#home` və `#card-kingdom` hər ikisi `home`-dur.
- Klik: `setActive()` dərhal sarı rəng + indikatoru köçürür (`transform: translateX` + `width`, 300ms), sonra `window.scrollTo({behavior:'smooth'})` (reduced-motion-da `auto`). Scroll-spy klikdən sonra `scrollend` gələnə qədər bloklanır (yoxdursa 160ms "sakitlik" timeout, ehtiyat 1.2-1.6s).
- Scroll-spy: `IntersectionObserver`, `rootMargin: -40% 0px -59% 0px` (ekranın 40%-dəki nazik xətti kəsən bölmə aktivdir). Səhifənin ən aşağısında Contact aktiv olur.
- İndikator mövqeyi `resize`, `document.fonts.ready` və dil dəyişəndə yenidən hesablanır. Eni = link eni − 2×8%.
- Font: Oswald 400, `--fs-nav` (28px @1920), böyük hərf.
- Rənglər: default #858585, hover #fff, aktiv #FFB700 (aktiv + hover da sarı). Aktiv linkdə `aria-current="true"`.
- Köhnə `#team` linki (səhifə açılanda və `hashchange`) `#about`-a çevrilir.
- Hash ilə açılış (`/#games`): JSON məzmun yüklənəndən sonra bölməyə atlanır (hündürlük dəyişdiyi üçün).
- Bütün səhifədaxili linklər (hero düymələri, footer, `/#games` formatı da) eyni click handler-dən keçir.

## Mobil (<768px)
Hamburger (`.menu-toggle`, `aria-expanded`), panel header-in altından açılır (`.main-nav.is-open`), aktiv element sarı + sol 3px xətt, indikator gizlidir. Linkə klik və Escape menyunu bağlayır.

## Dil (EN / AZ)
PDF-də yox idi, köhnə saytda var idi → saxlanıldı (menyunun sağında kiçik düymə). Mətnlər `data-en`/`data-az` atributlarından, `aria-label`-lar `data-en-label`/`data-az-label`-dan. JSON məzmunda `{en, az}`; boş AZ → EN göstərilir. Seçim `localStorage['pn-lang']`.

## Tez dəyişiklik üçün
Menyu adı → `index.html` (və 4 hüquqi/404 səhifə: header kopyadır!). İndikator rəngi/qalınlığı → `.nav-indicator`. Scroll-spy həssaslığı → `rootMargin` (`main.js`).

## Açıq məsələlər
Header/footer HTML-i 5 faylda təkrarlanır (statik sayt, şablon yoxdur) — dəyişəndə hamısını yenilə.
