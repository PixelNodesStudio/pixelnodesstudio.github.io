# About və komanda
Son yeniləmə: 2026-12-04, nə dəyişdi: v2: sadə About, şüar, Team başlığı, Follow the development
Əhatə etdiyi fayllar: `code/index.html` (`#about`), `code/js/main.js` (`renderAbout`, `renderTeam`), `code/css/style.css` (bölmə 13), `code/content/about.json`, `code/content/team.json`
Xülasə: "PIXELNODES TEAM" başlığı, şüar, "ABOUT US", böyük cümlə və mətn; altında tünd zolaqda komanda kartları. Mətnlər və komanda JSON-dandır.

## v2 dizayn (2026-12-04, branch `redesign/2026-12`, hələ yalnız lokal)
- **About:** solda "ABOUT US" (ABOUT sarı, US ağ; AZ: "HAQQIMIZDA" sarı) və istifadəçinin dəqiq 2 cümləsi (`about.json`). Sağda ağ bürc (`pixelnodes-mark-white.png`) + şüar "EVERY CONNECTION CREATES A **WORLD**" (AZ: "HƏR BAĞLANTI BİR **DÜNYA YARADIR**").
- **Team:** ayrıca bölmə (`#team`, nav-da About sayılır), başlıq "TEAM" (ağ), "Creative minds who bring our visions to life", kartlar yarımşəffaf açıq-qəhvəyi panelli (qızılı fon üstündə).
- **Follow the development:** tünd yuvarlaq kart, "FOLLOW THE **DEVELOPMENT**", "Devlogs, playtest invites and early news land on Discord first.", düymə "Join our Discord" → https://discord.gg/2etbrgey5C.
- `about.json` açarları: `titleAccent, titleRest, paragraphs[], sloganStart, sloganAccent, teamTitle, teamIntro` (boş mətn həmin hissəni gizlədir).

## v1 qeydləri
## Quruluş (PDF-dəki görünməyən ağ mətndən bərpa olundu)
1. Sol: `PIXELNODES` (sarı) `TEAM` (ağ), altında "Connect. Create. Expand."
2. Mərkəz: "ABOUT US" (sarı), "PIXELNODES IS A VIDEO GAME STUDIO LOCATED IN BAKU, AZERBAIJAN." (128px Saira Extra Condensed), böyük hərfli giriş cümləsi, 3 abzas.
3. Komanda zolağı (`--color-bg-alt`): "Creative minds and talented individuals who bring our visions to life", 4 kart.
Brend həmişə bitişik "PixelNodes". Böyük hərfli yerlərdə (başlıq, böyük cümlə, giriş sətri) AZ rejimində də "PIXELNODES" görünür: `main.js` → `protectBrand()` adı `<span lang="en" class="brand">` ilə sarır.
HTML-də EN mətn ehtiyat kimi var; JS `about.json`-dan dilə görə yeniləyir (`data-about="açar"`).

## Komanda kartı
Ağ fonda portret (328:300, PDF ölçüsü) → `#1f1f1f` panel: ad (ağ qalın; `name.en`/`name.az` — EN: Tahir Yagubov, Gazanfar Safarov, Nijat Aliyev; AZ: Tahir Yaqubov, Qəzənfər Səfərov, Nicat Əliyev), vəzifə (sarı qalın), dairəvi ikon düymələri (LinkedIn, GitHub, Instagram, ArtStation — yalnız linki olanlar). Radius 16px. 4/2/1 sütun.
`visible: false` olan üzvlər (Amina Islam, Riad Veliyev) göstərilmir, məlumat faylda qalır.

## Tez dəyişiklik üçün
Mətn → `about.json`. Üzv əlavə/gizlət/şəkil → `md-back/content-data.md` (addım-addım).

## Açıq məsələlər
Adlar və AZ tərcümə təsdiqlənib (2026-11-27). Portretlər kvadrat deyil (855x779). Şəkil fayl adları köhnə yazılışla qalıb (`tahir-yaqubov.png`, `qazanfar-seferov.png`) — yalnız daxili addır.
