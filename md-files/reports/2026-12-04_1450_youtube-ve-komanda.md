# Hesabat: YouTube treyleri, play düyməsi, komanda üçün link
Tarix: 2026-12-04, 14:50 · Branch: `redesign/2026-12` (canlı sayt dəyişməyib)

## Nə etdim
- **Treyler YouTube-dan:** "Gameplay trailer" bölməsində play düyməsinə basanda sənin YouTube videon saytın içində açılır. Basmayana qədər YouTube-dan heç nə yüklənmir — sayt sürətli qalır və ziyarətçinin məlumatı YouTube-a getmir. YouTube-un "məxfilik rejimi" (youtube-nocookie) istifadə olunur.
- **Play düyməsi düzəldi:** əvvəl o, sadəcə şəkil idi, basanda heç nə olmurdu. İndi əsl düymədir, üçbucaq mərkəzdədir, üstünə gələndə böyüyür və parlayır.
- **Hüquqi səhifələr:** Məxfilik və Kuki səhifələrinə (EN və AZ) YouTube haqqında qısa bölmə əlavə olundu.
- **Komanda üçün:** START-LOCAL-TEAM.bat — saytı eyni şəbəkədəki kompüterlər üçün də açır və göndəriləcək linki göstərir (bu kompüterdə: http://192.168.1.74:3000).

## Yoxlama
- Play basılmayana qədər YouTube-a 0 sorğu; basandan sonra video çərçivəsi düzgün ünvanla açılır.
- 69 avtomatik yoxlamadan 68-i keçdi (qalan biri bilinən test səhvidir), hüquqi səhifələr hamısı keçdi.
- Şəbəkə linki bu kompüterdən açıldı (200), gizli fayllar şəbəkədən də bağlıdır. Başqa kompüterdən yoxlaya bilmədim.

## Səndən lazım olanlar
1. **YouTube videosu hazırda "Private"-dir** — saytda "This video is private" yazısı çıxır. YouTube Studio-da videonu **Unlisted** (yalnız linki olanlar) və ya **Public** et; "Allow embedding" açıq olsun.
2. Kompüterinin Ethernet şəbəkəsi Windows-da **Public** kimi qeyd olunub — Windows başqalarının qoşulmasını bloklaya bilər. Ayarlar → Network & Internet → Ethernet → **Private** seç.

Vəziyyət: hər şey yalnız lokaldadır, canlı sayta heç nə göndərilməyib.
