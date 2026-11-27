# Footer və hüquqi səhifələrin görünüşü
Son yeniləmə: 2026-11-27, nə dəyişdi: footer başlıqları Oswald; hüquqi şablon cümlələri silindi
Əhatə etdiyi fayllar: `code/index.html` (`<footer>`), `code/privacy-policy/index.html`, `code/terms-of-service/index.html`, `code/cookies-policy/index.html`, `code/404.html`, `code/css/style.css` (bölmə 15-16)
Xülasə: Footer üç sütundur: loqo + "Creating games that matter", Navigation, Legal. Altda il avtomatik hesablanan müəllif hüququ sətri.

## Footer
- Fon `--color-bg-alt`, üstdə 1px tünd xətt. Sütunlar 1fr / 368px / 331px (@1920), mobil: loqo yuxarıda, iki sütun.
- Başlıqlar Oswald 400 (menyu ilə eyni; PDF-də Poppins idi). Linklər #c9c9c9, hover sarı.
- Navigation: Home, Games, About (PDF-də "Team"), Contact — header kimi hamar sürüşmə.
- Legal: `/privacy-policy/`, `/terms-of-service/`, `/cookies-policy/`.
- İl: `[data-year]` JS ilə cari il.

## Hüquqi səhifələr və 404
- Eyni header/footer (kopya; linklər `/#games` formatında, loqo `/`-a aparır). Oxunaqlı sütun 820px, başlıqlar sarı Saira Extra Condensed, mətn #e6e6e6.
- HTML-in yuxarısında görünməz şərh: "DRAFT: hüquqşünas tərəfindən yoxlanmalıdır". Hüquqi qərar gözləyən yerlər yalnız şərhdir — ziyarətçi "burada əlavə olunacaq" kimi şablon mətn görmür.
- Məzmun yalnız EN; səhifənin başında bunu deyən qeyd var (EN + AZ). TODO(copy-az).
- `404.html` lokal serverdə və GitHub Pages-də avtomatik işlənir (`noindex`).

## Tez dəyişiklik üçün
Footer linki → 5 faylda eyni yerdə (index + 3 hüquqi + 404). Hüquqi mətn → həmin `index.html`, `<article class="legal">`.
