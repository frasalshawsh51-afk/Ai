# Contrast recomputed from each route's tokens.css

Script: `brand/review/contrast_tokens.py` (WCAG 2.x relative luminance; 4.5:1 text, 3:1 non-text and large text).

## Route A

| Foreground | Background | Use | Ratio | Needs | Result |
|---|---|---|---|---|---|
| ink `#221E1A` | paper `#F4EEE3` | body + headings on page | 14.33:1 | 4.5:1 | pass |
| graphite `#655E54` | paper `#F4EEE3` | secondary text | 5.54:1 | 4.5:1 | pass |
| graphite `#655E54` | bench `#E8DFCF` | captions on the bench tray | 4.84:1 | 4.5:1 | pass |
| ink `#221E1A` | sheet `#FFFCF7` | card + field text | 16.17:1 | 4.5:1 | pass |
| ink `#221E1A` | tape `#EFE2BF` | step tag «جرّب» | 12.85:1 | 4.5:1 | pass |
| #FFFFFF `#FFFFFF` | clay `#A8481F` | primary button label | 5.81:1 | 4.5:1 | pass |
| clay `#A8481F` | paper `#F4EEE3` | Clay text on page | 5.04:1 | 4.5:1 | pass |
| clay `#A8481F` | bench `#E8DFCF` | Clay text on bench (designer bans it) | 4.40:1 | 4.5:1 | **FAIL** |
| olive `#4F5E27` | paper `#F4EEE3` | done label | 6.14:1 | 4.5:1 | pass |
| blueprint `#2A5674` | blueprint-wash `#E0E8ED` | «محاكاة جاهزة» label | 6.31:1 | 4.5:1 | pass |
| clay-deep `#86391A` | clay-wash `#F7E4D8` | weak-feedback title | 6.52:1 | 4.5:1 | pass |
| olive `#4F5E27` | olive-wash `#E5E8D2` | success title | 5.67:1 | 4.5:1 | pass |
| line `#857A6C` | paper `#F4EEE3` | field border (non-text) | 3.64:1 | 3.0:1 | pass |
| line `#857A6C` | bench `#E8DFCF` | ruler ticks (non-text) | 3.18:1 | 3.0:1 | pass |
| bench `#E8DFCF` | paper `#F4EEE3` | bench tray vs page (surface edge) | 1.14:1 | 3.0:1 | **FAIL** |
| blueprint `#2A5674` | paper `#F4EEE3` | focus ring (non-text) | 6.78:1 | 3.0:1 | pass |

## Route B

| Foreground | Background | Use | Ratio | Needs | Result |
|---|---|---|---|---|---|
| ink `#12161C` | porcelain `#F7F7F4` | body + headings | 16.91:1 | 4.5:1 | pass |
| slate `#56606E` | porcelain `#F7F7F4` | secondary text | 5.94:1 | 4.5:1 | pass |
| slate `#56606E` | mist `#EDEEE9` | secondary text on quiet fill | 5.47:1 | 4.5:1 | pass |
| ink `#12161C` | paper `#FFFFFF` | field / card text | 18.15:1 | 4.5:1 | pass |
| #FFFFFF `#FFFFFF` | cobalt `#2251D1` | primary button label | 6.63:1 | 4.5:1 | pass |
| cobalt `#2251D1` | porcelain `#F7F7F4` | links, «جرّب» label | 6.18:1 | 4.5:1 | pass |
| ink `#12161C` | part-what `#CDEDDC` | Mint-tinted word | 14.47:1 | 4.5:1 | pass |
| ink `#12161C` | part-who `#CFE8F4` | Sky-tinted word | 14.26:1 | 4.5:1 | pass |
| ink `#12161C` | part-style `#F4E2BF` | Sand-tinted word | 14.24:1 | 4.5:1 | pass |
| on-stage `#F7F7F4` | stage `#14171C` | text on result stage | 16.74:1 | 4.5:1 | pass |
| on-stage-muted `#A3ABB6` | stage `#14171C` | secondary text on stage | 7.75:1 | 4.5:1 | pass |
| line-what `#2B8A5C` | porcelain `#F7F7F4` | connector «ماذا» (non-text) | 4.00:1 | 3.0:1 | pass |
| line-who `#2B7DAF` | porcelain `#F7F7F4` | connector «لمن» (non-text) | 4.20:1 | 3.0:1 | pass |
| line-style `#A87314` | porcelain `#F7F7F4` | connector «الأسلوب» (non-text) | 3.82:1 | 3.0:1 | pass |
| line-who `#2B7DAF` | stage `#14171C` | connector crossing the stage (non-text) | 3.98:1 | 3.0:1 | pass |
| line-style `#A87314` | part-style `#F4E2BF` | underline on its own tint (non-text) | 3.21:1 | 3.0:1 | pass |
| mist `#EDEEE9` | porcelain `#F7F7F4` | todo progress segment vs page (non-text) | 1.09:1 | 3.0:1 | **FAIL** |
| cobalt `#2251D1` | porcelain `#F7F7F4` | focus ring (non-text) | 6.18:1 | 3.0:1 | pass |

## Route C

| Foreground | Background | Use | Ratio | Needs | Result |
|---|---|---|---|---|---|
| c-ink `#1C1C1C` | c-paper `#FFFCF5` | body + headings | 16.63:1 | 4.5:1 | pass |
| c-ink-2 `#57524A` | c-paper `#FFFCF5` | secondary text | 7.56:1 | 4.5:1 | pass |
| c-ink `#1C1C1C` | c-surface `#FFFFFF` | card text | 17.04:1 | 4.5:1 | pass |
| c-ink `#1C1C1C` | c-sun `#FFC531` | primary button label (Ink on Sunflower) | 10.78:1 | 4.5:1 | pass |
| c-ink `#1C1C1C` | c-sun-tint `#FFF0C2` | learner idea field | 15.01:1 | 4.5:1 | pass |
| c-tomato `#C8372A` | c-tomato-tint `#FEEFEC` | «improve» label in its panel | 4.65:1 | 4.5:1 | pass |
| c-green `#157A45` | c-green-tint `#E2F2E8` | «done» label in its panel | 4.64:1 | 4.5:1 | pass |
| c-sky `#1F6FC0` | c-paper `#FFFCF5` | links, blue-pencil notes | 5.01:1 | 4.5:1 | pass |
| c-sky `#1F6FC0` | c-paper-2 `#F6F0E2` | blue Ruqaa note on sketch band | 4.52:1 | 4.5:1 | pass |
| #FFFFFF `#FFFFFF` | c-green `#157A45` | success button label | 5.38:1 | 4.5:1 | pass |
| c-sun `#FFC531` | c-paper `#FFFCF5` | Sunflower vs page (button fill edge, non-text) | 1.54:1 | 3.0:1 | **FAIL** |
| c-line-strong `#8C8476` | c-paper `#FFFCF5` | field border (non-text) | 3.61:1 | 3.0:1 | pass |
| c-line `#E6DFD0` | c-paper `#FFFCF5` | card hairline (decorative; non-text) | 1.29:1 | 3.0:1 | **FAIL** |
| c-sky `#1F6FC0` | c-paper `#FFFCF5` | focus ring (non-text) | 5.01:1 | 3.0:1 | pass |

## Below threshold

- A: clay on bench (Clay text on bench (designer bans it)) 4.40:1 < 4.5
- A: bench on paper (bench tray vs page (surface edge)) 1.14:1 < 3.0
- B: mist on porcelain (todo progress segment vs page (non-text)) 1.09:1 < 3.0
- C: c-sun on c-paper (Sunflower vs page (button fill edge, non-text)) 1.54:1 < 3.0
- C: c-line on c-paper (card hairline (decorative; non-text)) 1.29:1 < 3.0
