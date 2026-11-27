# Claude Code-da token istifadəsinə təsir edən .md faylları

Bu sənəd Claude Code-un hansı `.md` fayllarını kontekstə yüklədiyini və onların token (kontekst) xərcinə necə təsir etdiyini göstərir.

## 1. Hər sessiyanın əvvəlində avtomatik yüklənənlər

Bu fayllar hər sessiyada kontekstə düşür, yəni hər dəfə token xərcləyir. Onları qısa saxlamaq vacibdir.

| Fayl | Yeri | Qeyd |
|------|------|------|
| `CLAUDE.md` | Layihənin kökü və ya `.claude/CLAUDE.md` | Tam yüklənir. 200 sətirdən az saxlamaq tövsiyə olunur. |
| `CLAUDE.local.md` | Layihənin kökü | Şəxsi layihə qeydləri; `.gitignore`-a əlavə olunur. |
| `~/.claude/CLAUDE.md` | İstifadəçinin ev qovluğu | Qlobal; bütün layihələrdə yüklənir. |
| `AGENTS.md` | Layihənin kökü, `.claude/` və ya istənilən qovluq | Claude Code onu oxumağa konfiqurasiya olunubsa yüklənir. |
| `.claude/rules/*.md` | Layihə | Yalnız `paths:` frontmatter-i OLMAYAN qaydalar. |
| `~/.claude/rules/*.md` | Qlobal | Yalnız `paths:` frontmatter-i OLMAYAN qaydalar. |
| `MEMORY.md` | `~/.claude/projects/<layihə>/memory/` | Auto memory indeksi; ilk 200 sətir və ya 25KB (hansı tez dolarsa). |
| `output-styles/*.md` | Layihə və ya `~/.claude/` | Seçilmiş output style hər cavaba tətbiq olunur. |

## 2. Yalnız lazım olanda yüklənənlər

Bu fayllar yalnız müəyyən şərt yerinə yetəndə kontekstə düşür.

| Fayl | Nə vaxt yüklənir |
|------|------------------|
| `.claude/rules/*.md` (`paths:` ilə) | `paths:`-dakı şablona uyğun fayl oxunanda. |
| `skills/<ad>/SKILL.md` | Skill çağırılanda. Skill-in təsviri (`description`) isə Claude-un onu seçə bilməsi üçün həmişə görünür. |
| `skills/<ad>/` daxilindəki köməkçi fayllar | Skill işləyərkən Claude onları oxuyanda. |
| `commands/*.md` | `/ad` ilə çağırılanda (skill-lərlə eyni mexanizm). |
| `agents/*.md` | Subagent işə düşəndə. Subagent öz ayrıca kontekst pəncərəsində işləyir. |
| `agent-memory/<ad>/MEMORY.md` | Həmin subagent başlayanda onun system prompt-una düşür. |
| Auto memory mövzu faylları (məsələn, `debugging.md`) | Əlaqəli tapşırıq gələndə. |

## 3. Token qənaəti üçün praktik tövsiyələr

- `CLAUDE.md`-ni qısa saxla. Yalnız hər tapşırıqda lazım olan qaydaları ora yaz.
- Yalnız müəyyən fayllara aid qaydaları `.claude/rules/` altına köçür və `paths:` ilə məhdudlaşdır; onlar yalnız lazım olanda yüklənəcək.
- Təkrarlanan iş prosedurlarını (məsələn, hər promptun başında yazılan "Ümumi iş qaydaları") skill-ə və ya qısaldılmış formada `CLAUDE.md`-yə köçür; hər dəfə prompta yapışdırmağa ehtiyac qalmaz.
- Böyük layihə sənədlərini (məsələn, `X/Docs/Technical.md`, `X/Docs/KardKingdomScriptMap.md`) hər tapşırıqda tam oxutmaq əvəzinə, yalnız tapşırığa aid bölmələri oxutmağı tələb et. Bu sənədlər Claude-un öz faylları deyil, amma agent onları oxuyanda kontekstə əhəmiyyətli token əlavə edir.
- Böyük və təcrid olunmuş araşdırmaları subagent-ə həvalə et: onlar ayrıca kontekstdə işləyir və əsas sessiyanın kontekstini doldurmur.
- Qlobal `~/.claude/CLAUDE.md`-ni yalnız bütün layihələrə aid ümumi seçimlərlə məhdudlaşdır, çünki o, hər layihənin öz `CLAUDE.md`-si ilə birlikdə yüklənir.

## Mənbələr

- [Explore the .claude directory — Claude Code Docs](https://code.claude.com/docs/en/claude-directory.md)
- [Claude Code Docs Map](https://code.claude.com/docs/en/claude_code_docs_map.md)
