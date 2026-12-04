# Home + Card Kingdom hero
Son yeniləmə: 2026-12-04, nə dəyişdi: trailer: YouTube (klikdən sonra yüklənir)
Əhatə etdiyi fayllar: `code/index.html` (`#home`, `#card-kingdom`), `code/js/main.js` (bölmə 4), `code/css/style.css` (bölmə 10-11), `docs/video/card-kingdom/`, `docs/images/games/card-kingdom/`
Xülasə: Sayt açılanda "CONNECT TO OUR WORLDS" + iki düymə + bürc şəkli. Aşağıda tam ekran Card Kingdom: trailer videosu fonda, ortada loqo, təsvir, "Wishlist now!".

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- "Connect to our worlds" bölməsi **çıxarıldı** (konseptdə yoxdur); bürc şəkli + şüar About-a köçdü. Səhifənin `h1`-i görünməzdir (`.sr-only`, "PixelNodes, a video game studio…").
- `#home` indi Card Kingdom hero-dur: video fonda, mətn solda (konteyner daxilində), solda və aşağıda tünd keçid (aşağıda qara ulduzlu fona qarışır).
- Düymələr: **Wishlist now!** (`.btn--primary`: dolu sarı, Steam ikonu, hover-də 4px qalxır + sarı parıltı) və **Watch trailer** (`.btn`: ağ çərçivə, play ikonu, hover-də sarı dolur) → `#trailer`.
- **Yumru ox** (`.scroll-cue`): aşağı-mərkəzdə, 2.8s-lik yavaş yuxarı-aşağı hərəkət (`cue-float`), basanda `#trailer`-ə. Reduced-motion-da hərəkətsiz.
- **Trailer bölməsi** (`#trailer`, nav-da Home sayılır): "GAMEPLAY TRAILER" + 16:9 yuvarlaq çərçivə. Video **YouTube**-dadır (istifadəçi seçimi, 2026-12-04): kod `games.json` → `card-kingdom.trailerYoutubeId` (`9pjha0FE4EY`). "Facade": əvvəl yalnız bizim poster + sarı play düyməsi + kiçik qeyd ("Plays from YouTube…"); YouTube-a heç bir sorğu getmir. Play basılanda `youtube-nocookie.com/embed/ID?autoplay=1&rel=0` iframe yaranır. ID boşdursa düymə deaktiv, "Trailer coming soon" görünür. Kod: `main.js` → `renderTrailer()` + klik handler.
- Play düyməsi əvvəl sadəcə şəkil idi (basanda heç nə olmurdu) — indi əsl `<button>`-dur, üçbucağın ağırlıq mərkəzi dairənin mərkəzindədir (ikon 42%, əlavə sürüşmə yoxdur — path özü bir az sağa çəkilib; ölçülüb: fərq <1px), hover-də böyüyür və parlayır.
- **Diqqət (2026-12-04):** YouTube videosu hələ **Private**-dir → saytda "This video is private" görünür. İstifadəçi onu Unlisted və ya Public etməli, "Allow embedding" açıq olmalıdır.

## Köhnə (v1) qeydlər
## Home ("Connect to our worlds")
- `h1` (səhifədə tək): "CONNECT TO OUR" ağ + "WORLDS" sarı; alt mətn "Every Connection Creates a World." (PDF-dən).
- Düymələr `.btn.btn--lift`: Games → `#games`, Get in touch → `#contact` (header kimi sürüşmə, indikator da gedir).
- Sağda `/images/home/constellation.png` (625x556, PNG → animasiya yoxdur).
- Hündürlük `100svh - header`, ≤960px tək sütun.

## Card Kingdom hero
- Loqo şəkli `logo.png` `h2` içində (alt="Card Kingdom"). Təsvir mətni sabit (`data-en`/`data-az`).
- "Wishlist now!" → `games.json` → `card-kingdom.steamUrl` (https://store.steampowered.com/app/4115910/Card_Kingdom/), yeni tabda. Boş olsa düymə deaktiv görünür.
- Fon qatları: `<picture>` poster (webp 1280/1920/2560 + jpg, `fetchpriority="high"`) → 2 `<video>` → qaranlıq qradiyent → 400ms qara "fade" qatı.
- Mətn bloku `bottom: 23%` (mobil 25%): videonun öz yazıları (~85% hündürlükdə) ilə üst-üstə düşməsin.

## Video məntiqi (istifadəçi istəyi: hissə 1 → hissə 2 → dövrə)
1. Hero ekrana girəndə (`IntersectionObserver`, 10%) hissə 1-ə `src` qoşulur və oynayır. Ekrandan çıxanda pauza, qayıdanda davam; tab gizlənəndə də pauza.
2. Hissə 1 oynayanda hissə 2 əvvəlcədən yüklənir. Hissə 1 bitəndə hissə 2 başlayır; görünüş yalnız `playing` hadisəsində dəyişir (qara boşluq olmur). Hissələr arası kəsintisizdir (eyni kadr).
3. Hissə 2-nin son ~0.45s-də qara fade açılır, 400ms sonra hissə 1 başlayır və fade sönür (dövrə tikişini gizlədir).
4. Yalnız poster qalır: `prefers-reduced-motion`, `Save-Data`, `play()` rədd olunsa və ya video xətası.
5. ≤768px ekranda `*-720.mp4` versiyalar seçilir.
`<video muted playsinline preload="none" disablepictureinpicture aria-hidden>`, nəzarət paneli yoxdur, səs treki silinib.

## Fayllar
| Fayl | Ölçü |
|---|---|
| hero-trailer-part-1.mp4 (1920x1080, 23.2s) | 6.0MB |
| hero-trailer-part-2.mp4 (1920x1080, 20.1s) | 4.6MB |
| hero-trailer-part-1-720.mp4 | 2.7MB |
| hero-trailer-part-2-720.mp4 | 2.1MB |
1080p cəmi 10.6MB (hədəf ≤12), 720p cəmi 4.8MB (hədəf ≤6).

## FFmpeg əmrləri (video dəyişəndə təkrar işlət)
```
ffmpeg -i resource/ck-video-part-1.mp4 -vf "scale=1920:-2,fps=30" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 26 -maxrate 2200k -bufsize 4400k -preset slow -an -movflags +faststart docs/video/card-kingdom/hero-trailer-part-1.mp4
ffmpeg -i resource/ck-video-part-1.mp4 -vf "scale=1280:-2,fps=30" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 27 -maxrate 1000k -bufsize 2000k -preset slow -an -movflags +faststart docs/video/card-kingdom/hero-trailer-part-1-720.mp4
# part-2 üçün eyni. WebM (istəyə görə): -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -an
# Poster (DƏQİQ kadr üçün -ss -i-dən SONRA olmalıdır):
ffmpeg -i resource/ck-video-part-1.mp4 -ss 9.0 -frames:v 1 -vf scale=1920:-2 -c:v libwebp -quality 72 docs/images/games/card-kingdom/hero-poster-1920.webp
```
Qeyd: bu faylda `-ss` `-i`-dən əvvəl qoyulanda səhv kadr gəlir (təcrübədə yoxlanıb).

## Tez dəyişiklik üçün
Mətn bloku hündürlüyü → `.ck-hero__content { bottom }`. Qaranlıq → `.ck-hero__shade`. Video faylları → `index.html`-də `data-src` / `data-src-small`.

## Açıq məsələlər
Posterdə oyunun siçan oxu var. Video loop tikişi fade ilə gizlədilir; tam kəsintisiz dövrə üçün istifadəçi son/ilk kadrı uyğunlaşdıra bilər.
