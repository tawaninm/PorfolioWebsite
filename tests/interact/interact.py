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
    g.get_by_role("button", name="Skip intro").dispatch_event("click")  # a real click waits for a still frame, and software drawing is slower than the intro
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
    g.wait_for_selector(".cut.move", timeout=8000)
    g.mouse.up()
    for i in range(7):
        snap(g, f"move{i}")
        g.wait_for_timeout(160)
    g.wait_for_selector(".cut", state="detached", timeout=8000)
    check("the special move ends and drops six stickers", g.locator(".sticker").count() == 6, g.locator(".sticker").count())
    snap(g, "after-move")
    under = """() => {const s = [...document.querySelectorAll('.sticker')].map(e => e.getBoundingClientRect());
        return [...document.querySelectorAll('.copy a, .charge, .nav a')].filter(a => {const r = a.getBoundingClientRect(); return r.width && s.some(t => t.left < r.right && t.right > r.left && t.top < r.bottom && t.bottom > r.top)}).map(a => a.textContent)}"""
    check("dropped stickers leave the buttons free", g.evaluate(under) == [], g.evaluate(under))
    low = visit(size=(1280, 620))
    low.get_by_role("button", name="Hold for special move").focus()
    low.keyboard.press("Enter")
    low.wait_for_selector(".cut.move", timeout=8000)
    low.keyboard.press("Escape")
    low.wait_for_selector(".sticker", timeout=3000)
    low.wait_for_timeout(600)
    snap(low, "after-move-low")
    check("also on a low screen", low.evaluate(under) == [], low.evaluate(under))
    low.context.close()
    g.get_by_role("button", name="Hold for special move").focus()
    g.keyboard.press("Enter")
    g.wait_for_selector(".cut.move", timeout=8000)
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

    # Loops on the project strips
    g.get_by_role("link", name="Pilot Shortlink").last.scroll_into_view_if_needed()
    playing = "() => [...document.querySelectorAll('.strips video')].filter(v => v.src && !v.paused).map(v => v.src.split('/').pop())"
    check("no strip plays before it is opened", g.evaluate(playing) == [], g.evaluate(playing))
    g.locator(".strips a", has_text="Pilot Shortlink").hover()
    g.wait_for_selector(".strips a.on video[data-on]", timeout=10000)
    check("the open strip plays its loop", g.evaluate(playing) == ["c-pilot-shortlink.mp4"], g.evaluate(playing))
    g.locator(".strips a", has_text="Gumon MonsTask").hover()
    g.wait_for_timeout(300)
    check("it stops when another strip opens", g.evaluate(playing) == [], g.evaluate(playing))

    # 3D figure
    g.locator(".figure").scroll_into_view_if_needed()
    g.wait_for_selector(".figure[data-ready]", timeout=30000)
    g.wait_for_timeout(1500)
    look = lambda: g.locator(".figure canvas").screenshot()
    front = look()
    g.get_by_role("button", name="Turn", exact=True).click()
    g.wait_for_timeout(1500)
    check("Turn turns the figure", look() != front)
    snap(g, "figure-turned")
    at = g.locator(".toy").bounding_box()
    side = look()
    g.mouse.move(at["x"] + at["width"] / 2, at["y"] + at["height"] / 2)
    g.mouse.down()
    g.mouse.move(at["x"] + at["width"] / 2 + 140, at["y"] + at["height"] / 2, steps=8)
    g.mouse.up()
    g.wait_for_timeout(1200)
    check("dragging turns it too", look() != side)

    # Role cut-in
    g.locator(".words").scroll_into_view_if_needed()
    g.wait_for_timeout(500)
    old = g.locator(".proof").inner_text()
    # the page notes it itself: on a slow machine the cut-in can be gone before a question from here arrives
    g.evaluate("new MutationObserver(() => {const c = document.querySelector('.cut'); if (c) window.cutLets = getComputedStyle(c).pointerEvents}).observe(document.body, {childList: true, subtree: true})")
    g.get_by_role("button", name="QA", exact=True).click()
    check("a role changes its results at once", g.locator(".proof").inner_text() != old)
    g.wait_for_function("window.cutLets", timeout=3000)
    check("the cut-in lets clicks through", g.evaluate("cutLets") == "none", g.evaluate("cutLets"))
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

    # Inner pages: their own drawing comes with the page, its loop plays, and nothing is fetched for pages that are only linked to
    got = "re => performance.getEntriesByType('resource').map(r => r.name.split('/').pop()).filter(n => new RegExp(re).test(n)).sort()"
    for path, art in (("/about", "close"), ("/projects", "reach"), ("/mini-work", "draw"), ("/activities", "crew")):
        g = visit(path)
        g.wait_for_function(f"performance.getEntriesByType('resource').some(r => r.name.endsWith('c-{art}.mp4'))", timeout=10000)
        g.wait_for_timeout(1000)
        check(f"{path}: only its own drawing and the eyes", g.evaluate(got, "^m-") == sorted([f"m-{art}.webp", "m-eyes.webp"]), g.evaluate(got, "^m-"))
        check(f"{path}: the footer loop waits until it is seen", "c-eyes.mp4" not in g.evaluate(got, "mp4"))
        g.locator(".eyes").scroll_into_view_if_needed()
        g.wait_for_function("performance.getEntriesByType('resource').some(r => r.name.endsWith('c-eyes.mp4'))", timeout=10000)
        looks = set()
        for _ in range(8):
            g.wait_for_timeout(400)
            looks.add(g.locator(".eyes").screenshot())
        check(f"{path}: the eyes move when they are seen", len(looks) > 3, f"{len(looks)} different pictures")
        g.context.close()

    # Recruiter view and reduced motion
    for kind in ("plain", "calm"):
        g = visit(**{kind: True})
        seen = [s for s in (".charge", ".trail", ".cut", *((".stickers",) if kind == "plain" else ())) if shown(g, s)]
        check(f"{kind}: no effects", seen == [], seen)
        g.get_by_role("button", name="QA", exact=True).click()
        g.wait_for_timeout(200)
        check(f"{kind}: no cut-in", g.locator(".cut").count() == 0)
        g.locator(".strips a").nth(4).hover()
        g.locator(".pickrole").scroll_into_view_if_needed()
        g.wait_for_timeout(800)
        heavy = g.evaluate("performance.getEntriesByType('resource').map(r => r.name).filter(n => /\\.(mp4|glb)$/.test(n))")
        check(f"{kind}: no loop or 3D is fetched", heavy == [], heavy)
        check(f"{kind}: the figure is {'gone' if kind == 'plain' else 'a still picture'}", shown(g, ".figure .toy img") == (kind == "calm") and g.locator(".figure canvas").count() == 0)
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

    # Picture viewer: centred, and zooms by tap, two fingers and button
    box = "() => { const r = document.querySelector('.viewer img').getBoundingClientRect(), s = document.querySelector('.viewer .stage').getBoundingClientRect(); return { w: r.width, dx: Math.abs((r.left + r.right) - (s.left + s.right)) / 2, dy: Math.abs((r.top + r.bottom) - (s.top + s.bottom)) / 2 } }"
    for size, touch in (((390, 844), True), ((844, 390), True), ((1440, 900), False)):
        g = visit("/projects/contextforge", size=size, touch=touch)
        name = f"viewer {size[0]}x{size[1]}"
        g.locator("button[data-zoom]").first.click()
        g.wait_for_timeout(700)
        fit = g.evaluate(box)
        check(f"{name}: the picture is in the middle", fit["dx"] < 2 and fit["dy"] < 2, fit)
        snap(g, f"viewer-{size[0]}")
        g.locator(".viewer img").click()
        check(f"{name}: a tap makes it larger", g.evaluate(box)["w"] > fit["w"] * 2, g.evaluate(box)["w"])
        g.evaluate("document.querySelector('.stage').scrollBy(120, 0)")
        check(f"{name}: the larger picture can be moved", g.evaluate("document.querySelector('.stage').scrollLeft") > 100)
        snap(g, f"viewer-{size[0]}-zoom")
        g.get_by_role("button", name="Fit", exact=True).click()
        check(f"{name}: Fit shows all of it again", abs(g.evaluate(box)["w"] - fit["w"]) < 1)
        g.get_by_role("button", name="Zoom", exact=True).press("Enter")
        check(f"{name}: Zoom works with the keyboard", g.evaluate(box)["w"] > fit["w"] * 2)
        g.get_by_role("button", name="Next", exact=True).click()
        g.wait_for_timeout(500)
        check(f"{name}: the next picture starts whole", g.evaluate("!document.querySelector('.stage').hasAttribute('data-zoomed')"))
        keys = g.evaluate("[...document.querySelectorAll('.viewer .keys button')].every(b => { const r = b.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight })")
        check(f"{name}: every button is on the screen", keys)
        if touch:
            before = g.evaluate(box)["w"]
            cdp, x, y = g.context.new_cdp_session(g), size[0] / 2, size[1] / 3
            for kind, gap in (("touchStart", 30), ("touchMove", 45), ("touchMove", 60), ("touchMove", 90)):
                cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x - gap, "y": y, "id": 0}, {"x": x + gap, "y": y, "id": 1}]})
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            ratio = g.evaluate(box)["w"] / before
            check(f"{name}: two fingers zoom it", 2.5 < ratio < 3.5, round(ratio, 2))
            check(f"{name}: the page itself does not zoom", g.evaluate("visualViewport.scale") == 1)
        g.get_by_role("button", name="Close", exact=True).click()
        check(f"{name}: Close closes it", g.locator(".viewer[open]").count() == 0)
        g.context.close()
    g = visit("/activities", size=(390, 844), touch=True)
    g.locator(".wall button").first.tap()
    g.locator(".card [data-zoom]").tap()
    g.wait_for_timeout(700)
    check("activities: the card's picture opens whole", g.evaluate(box)["dy"] < 2 and g.locator(".viewer[open]").count() == 1)
    g.get_by_role("button", name="Close", exact=True).last.tap()
    check("activities: closing it goes back to the card", g.locator(".card[open]").count() == 1 and g.locator(".viewer[open]").count() == 0)
    g.context.close()
    browser.close()

check("no errors in the console", not errors, "; ".join(errors[:5]))
print(f"\n{'all passed' if not failed else f'{len(failed)} failed'}")
sys.exit(bool(failed))
