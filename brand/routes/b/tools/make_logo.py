# Compose route B logo SVGs from flattened Readex Pro outlines (run from brand/routes/b).
import json, subprocess, os
def flat(name):
    j = json.loads(subprocess.check_output(['python3', '-I', 'tools/outline.py', f'src/logo/explore/{name}.svg']))
    return j['d'], j['bbox']
def g(d, bbox, dx, dy, s=1.0, fill='#12161C'):
    # place path so its bbox min corner lands at (dx,dy), scaled by s
    return f'<path fill="{fill}" transform="translate({dx:.2f} {dy:.2f}) scale({s}) translate({-bbox[0]:.2f} {-bbox[1]:.2f})" d="{d}"/>'
W_d, W_b = flat('w_wght_600_HEXP_60'); Y_d, Y_b = flat('ya_600'); L_d, L_b = flat('latin_500')
Ww, Wh = W_b[2]-W_b[0], W_b[3]-W_b[1]
CW, GAP, TOP, BOT = 20, 30, 22, 6          # caret width, gap, caret overshoot top/bottom (font units @200px)
CH = TOP + Wh + BOT
VW, VH = CW + GAP + Ww, CH
themes = {'light': ('#12161C', '#2251D1', '#F7F7F4'), 'dark': ('#F7F7F4', '#8DAAF7', '#14171C')}
os.makedirs('src/logo', exist_ok=True)
def svg(w, h, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
for t, (ink, car, bg) in themes.items():
    word = g(W_d, W_b, CW + GAP, TOP, 1, ink) + f'<rect class="caret" x="0" y="0" width="{CW}" height="{CH:.0f}" rx="4" fill="{car}"/>'
    open(f'src/logo/yseer-wordmark-{t}.svg', 'w').write(svg(VW, VH, word, 'يصير'))
    # stacked lockup: Arabic wordmark + Latin «Yseer» right-aligned under it
    ls = 0.34; Lw, Lh = (L_b[2]-L_b[0])*ls, (L_b[3]-L_b[1])*ls; gap2 = 40
    lock = word + g(L_d, L_b, VW - Lw, VH + gap2, ls, ink)
    open(f'src/logo/yseer-lockup-{t}.svg', 'w').write(svg(VW, VH + gap2 + Lh, lock, 'يصير Yseer'))
    # symbol / app icon 512: ي + caret
    s = 1.22; Yw, Yh = (Y_b[2]-Y_b[0])*s, (Y_b[3]-Y_b[1])*s
    cw, gp, ch = 24, 34, Yh + 40
    gw = cw + gp + Yw; x0 = (512 - gw) / 2; cy = 256
    icon = f'<rect width="512" height="512" rx="112" fill="{bg}"/>' + \
           f'<rect class="caret" x="{x0:.1f}" y="{cy-ch/2:.1f}" width="{cw}" height="{ch:.1f}" rx="5" fill="{car}"/>' + \
           g(Y_d, Y_b, x0 + cw + gp, cy - Yh/2 + 4, s, ink)
    open(f'src/logo/yseer-icon-{t}.svg', 'w').write(svg(512, 512, icon, 'يصير'))
    # small-size icon: heavier caret, tighter crop (for 16–32 px)
    s2 = 1.6; Yw2, Yh2 = (Y_b[2]-Y_b[0])*s2, (Y_b[3]-Y_b[1])*s2
    cw2, gp2, ch2 = 40, 40, Yh2 + 30; gw2 = cw2 + gp2 + Yw2; x2 = (512 - gw2) / 2
    small = f'<rect width="512" height="512" rx="96" fill="{bg}"/>' + \
            f'<rect x="{x2:.1f}" y="{cy-ch2/2:.1f}" width="{cw2}" height="{ch2:.1f}" rx="6" fill="{car}"/>' + \
            g(Y_d, Y_b, x2 + cw2 + gp2, cy - Yh2/2 + 4, s2, ink)
    open(f'src/logo/yseer-favicon-{t}.svg', 'w').write(svg(512, 512, small, 'يصير'))
print('wordmark viewBox', round(VW), round(VH))
