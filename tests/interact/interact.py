"""Plays with the site like a visitor: opening screen, special move, role cut-in, stickers, ink trail, manga page, page change.
Usage: npm run build && npm run test:interact   (optional second argument: folder for pictures)"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/")
shots = Path(sys.argv[2]) if len(sys.argv) > 2 else None
failed, errors = [], []


def check(name, ok, detail=""):
    print(f"{'PASS' if ok else 'FAIL'}  {name}{f'  ({detail})' if detail != '' else ''}")
    if not ok:
        failed.append(name)


with sync_playwright() as p:
    browser = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader"])

    def visit(path="/", opened=True, plain=False, calm=False, size=(1440, 900), touch=False):
        c = browser.new_context(viewport={"width": size[0], "height": size[1]}, reduced_motion="reduce" if calm else "no-preference", has_touch=touch, is_mobile=touch)
        if opened:
            c.add_init_script("sessionStorage.setItem('portfolio-opened','1')")
        if plain:
            c.add_init_script("localStorage.setItem('portfolio-view','plain')")
        g = c.new_page()
        g.on("pageerror", lambda e: errors.append(f"{g.url}: {e}"))
        g.on("console", lambda m: m.type == "error" and errors.append(f"{g.url}: {m.text[:200]}"))
        g.goto(base + path, wait_until="load")
        g.wait_for_timeout(500)
        return g

    def snap(g, name):
        if shots:
            shots.mkdir(parents=True, exist_ok=True)
            g.screenshot(path=shots / f"{name}.jpg", type="jpeg", quality=80)

    shown = lambda g, sel: g.locator(sel).count() > 0 and g.locator(sel).first.is_visible()

    # Opening screen
    g = visit(opened=False)
    check("opening screen covers the first visit", shown(g, ".cover-up"))
    for i in range(6):
        snap(g, f"opening{i}")
        g.wait_for_timeout(230)
    g.wait_for_function("!document.documentElement.classList.contains('opening')", timeout=6000)
    check("opening screen leaves by itself", not shown(g, ".cover-up"))
    g.reload()
    check("opening screen shows once per visit", not shown(g, ".cover-up"))
    g.context.close()
    g = visit(opened=False)
    g.get_by_role("button", name="Skip intro").click()
    g.wait_for_function("!document.documentElement.classList.contains('opening')", timeout=1500)
    check("Skip intro ends it", not shown(g, ".cover-up"))
    g.context.close()
    for kind in ("calm", "plain"):
        g = visit(opened=False, **{kind: True})
        check(f"no opening screen: {kind}", not shown(g, ".cover-up"))
        g.context.close()

    # Special move
    g = visit()
    box = g.get_by_role("button", name="Hold for special move").bounding_box()
    g.mouse.move(box["x"] + 20, box["y"] + 20)
    g.mouse.down()
    g.wait_for_timeout(250)
    g.mouse.up()
    g.wait_for_timeout(700)
    check("a short press does nothing", g.locator(".cut").count() == 0)
    g.mouse.down()
    g.wait_for_selector(".cut.move", timeout=2500)
    g.mouse.up()
    for i in range(7):
        snap(g, f"move{i}")
        g.wait_for_timeout(160)
    g.wait_for_selector(".cut", state="detached", timeout=8000)
    check("the special move ends and drops six stickers", g.locator(".sticker").count() == 6, g.locator(".sticker").count())
    snap(g, "after-move")
    hidden = g.evaluate("""() => [...document.querySelectorAll('.copy a, .charge, .nav a')].filter(a => {const r=a.getBoundingClientRect();
        const t=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return r.width && !a.contains(t)}).map(a => a.textContent)""")
    check("dropped stickers leave the buttons free", hidden == [], hidden)
    g.get_by_role("button", name="Hold for special move").focus()
    g.keyboard.press("Enter")
    g.wait_for_selector(".cut.move", timeout=1500)
    g.keyboard.press("Escape")
    g.wait_for_selector(".cut", state="detached", timeout=1500)
    check("keyboard starts it, any key ends it", True)

    # Stickers
    g.get_by_role("button", name="Stickers", exact=True).click()
    g.get_by_role("button", name="Peel all off").click()
    check("peel all off", g.locator(".sticker").count() == 0)
    g.wait_for_timeout(200)
    sun = g.get_by_role("button", name="Add sticker: Sun").bounding_box()
    snap(g, "tray")
    g.mouse.move(sun["x"] + 30, sun["y"] + 30)
    g.mouse.down()
    g.mouse.move(700, 600, steps=8)
    snap(g, "drag")
    g.mouse.up()
    at = g.locator(".sticker").bounding_box()
    middle = (at["x"] + at["width"] / 2, at["y"] + at["height"] / 2)
    check("drag a sticker from the sheet", abs(middle[0] - 700) < 25 and abs(middle[1] - 600) < 25, middle)
    g.locator(".sticker").focus()
    before = g.locator(".sticker").evaluate("e => parseFloat(e.style.left)")
    g.keyboard.press("ArrowRight")
    check("arrow keys move it", abs(g.locator(".sticker").evaluate("e => parseFloat(e.style.left)") - before - 1) < 0.01)
    g.reload()
    g.wait_for_timeout(500)
    check("it is still there after a reload", g.locator(".sticker").count() == 1)
    g.locator(".sticker").focus()
    g.keyboard.press("Delete")
    check("Delete peels it off", g.locator(".sticker").count() == 0)

    # Role cut-in
    g.locator(".words").scroll_into_view_if_needed()
    g.wait_for_timeout(500)
    old = g.locator(".proof").inner_text()
    g.get_by_role("button", name="QA", exact=True).click()
    check("a role changes its results at once", g.locator(".proof").inner_text() != old)
    g.wait_for_selector(".cut", timeout=1000)
    check("the cut-in lets clicks through", g.locator(".cut").evaluate("e => getComputedStyle(e).pointerEvents") == "none")
    g.wait_for_timeout(250)
    snap(g, "role")
    g.wait_for_selector(".cut", state="detached", timeout=4000)
    g.get_by_role("button", name="UX/UI", exact=True).click()
    g.get_by_role("button", name="QA", exact=True).click()
    g.wait_for_timeout(200)
    check("each role shouts once", g.locator(".cut").count() == 0)

    # Ink trail
    dots = "() => {const c=document.querySelector('.trail'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>0;return n}"
    g.mouse.move(300, 300)
    g.mouse.move(700, 420, steps=12)
    n = g.evaluate(dots)
    g.mouse.move(20, 420, steps=6)  # the empty margin: a click on a link would leave the page
    g.mouse.down(), g.mouse.up()
    g.wait_for_timeout(120)
    snap(g, "trail")
    g.wait_for_timeout(1500)
    check("the pointer leaves ink that dries", n > 200 and g.evaluate(dots) == 0, n)

    # Manga page. Panels that wait for their turn must not cover what is above it (seen on a 1913 px screen)
    w = visit(size=(1913, 950))
    cover = []
    for share in (0.9, 0.6, 0.3):
        w.evaluate("s => scrollTo(0, document.querySelector('.manga').getBoundingClientRect().top + scrollY - innerHeight * s)", share)
        w.wait_for_timeout(900)
        snap(w, f"before-manga-{share}")
        cover += w.evaluate("""() => {const end = document.querySelector('.manga').getBoundingClientRect().top - 2, hit = new Set();
            for (let x = 5; x < innerWidth; x += 40) for (let y = 80; y < Math.min(end, innerHeight); y += 20) {const p = document.elementFromPoint(x, y)?.closest('.panel'); if (p) hit.add(p.querySelector('b').textContent)}
            return [...hit]}""")
    check("waiting panels stay out of the section above", cover == [], cover)
    w.context.close()
    g.evaluate("document.querySelector('.manga').scrollIntoView()")
    g.mouse.wheel(0, 500)
    g.wait_for_timeout(1200)
    snap(g, "manga-mid")
    g.evaluate("scrollTo(0, document.querySelector('.manga').getBoundingClientRect().bottom + scrollY - innerHeight)")
    g.wait_for_timeout(1600)
    snap(g, "manga-end")
    stray = g.evaluate("[...document.querySelectorAll('.panel')].filter(p => {const m=new DOMMatrix(getComputedStyle(p).transform);return Math.hypot(m.e,m.f)>2}).length")
    check("every panel lands", stray == 0, f"{stray} away from its place")
    wide = g.evaluate("document.documentElement.scrollWidth - innerWidth")
    check("nothing makes the page wider than the screen", wide <= 0, wide)

    # Page change
    g.evaluate("scrollTo(0,0)")
    g.get_by_role("link", name="About", exact=True).click()
    g.wait_for_url("**/about")
    g.wait_for_timeout(900)
    check("the page change opens the next page", g.evaluate("getComputedStyle(document.querySelector('.wipe')).visibility") == "hidden")
    g.go_back()
    g.wait_for_timeout(700)
    check("Back works", g.locator(".hero.home").is_visible())
    g.context.close()

    # Recruiter view and reduced motion
    for kind in ("plain", "calm"):
        g = visit(**{kind: True})
        seen = [s for s in (".charge", ".trail", ".cut", *((".stickers",) if kind == "plain" else ())) if shown(g, s)]
        check(f"{kind}: no effects", seen == [], seen)
        g.get_by_role("button", name="QA", exact=True).click()
        g.wait_for_timeout(200)
        check(f"{kind}: no cut-in", g.locator(".cut").count() == 0)
        snap(g, kind)
        g.context.close()

    # Phone
    g = visit(size=(390, 844), touch=True)
    snap(g, "phone")
    g.locator(".manga").scroll_into_view_if_needed()
    g.wait_for_timeout(600)
    snap(g, "phone-manga")
    check("phone: no sideways scroll", g.evaluate("document.documentElement.scrollWidth <= innerWidth"))
    g.get_by_role("button", name="Stickers", exact=True).tap()
    g.get_by_role("button", name="Add sticker: Jump").tap()
    g.wait_for_timeout(300)
    check("phone: a tap adds a sticker", g.locator(".sticker").count() == 1, g.locator(".sticker").count())
    snap(g, "phone-sticker")
    g.context.close()
    browser.close()

check("no errors in the console", not errors, "; ".join(errors[:5]))
print(f"\n{'all passed' if not failed else f'{len(failed)} failed'}")
sys.exit(bool(failed))
