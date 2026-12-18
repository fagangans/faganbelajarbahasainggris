"""Run against the compiled demo, with Playwright and Chromium installed."""
import os
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("OSN_DEMO_URL", "http://127.0.0.1:3000/garuda-preview/index.html")
LEVEL = BASE + "#/osn/level/osn-level-01"

def start(page):
    page.goto(LEVEL)
    page.get_by_role("button", name="Teks", exact=True).click()
    slider = page.get_by_role("slider", name="Suku terakhir")
    expect(slider).to_be_visible()
    slider.press("End")
    expect(page.get_by_text("Jumlah 1 sampai 18 adalah 171, yaitu ganjil.")).to_be_visible()
    page.get_by_role("button", name="Mulai latihan").click()

def open_scratch(page):
    expect(page.get_by_label("Jawaban angka")).to_be_visible()
    button = page.get_by_role("button", name="Buka coretan")
    if button.is_visible():
        button.click()
    surface = page.locator(".osn-scratch-surface")
    expect(surface).to_be_visible()
    surface.scroll_into_view_if_needed()
    return surface

def draw(page, surface):
    area = surface.bounding_box()
    x, y = area["x"] + 30, area["y"] + 24
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x + 67, y + 18, steps=10)
    page.mouse.up()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM", "/usr/bin/chromium"),
        args=["--no-sandbox"],
    )
    for width, height in [(1920,1080),(1440,900),(1366,768),(1024,768),(768,1024),(390,844),(360,800)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        page.set_default_timeout(6000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        start(page)
        surface = open_scratch(page)
        paths = surface.locator(":scope > path")
        draw(page, surface)
        expect(paths).to_have_count(1)
        page.get_by_role("button", name="Urungkan").click()
        expect(paths).to_have_count(0)
        page.get_by_role("button", name="Ulangi", exact=True).click()
        expect(paths).to_have_count(1)
        # Confirm the transaction committed before reloading.
        page.wait_for_function("""() => new Promise(resolve => {
          const db = indexedDB.open('grammarquest-osn-scratchpad', 1);
          db.onsuccess = () => {
            const tx = db.result.transaction('drawings');
            const request = tx.objectStore('drawings').count();
            request.onsuccess = () => { resolve(request.result > 0); db.result.close(); };
          };
          db.onerror = () => resolve(false);
        })""")
        page.reload()
        expect(open_scratch(page).locator(":scope > path")).to_have_count(1)
        if width > 850:
            page.get_by_label("Tata letak").select_option("writing")
            divider = page.get_by_role("separator", name="Lebar kolom soal")
            divider.press("ArrowRight")
            expect(divider).to_have_attribute("aria-valuenow", "37")
            page.get_by_label("Tata letak").select_option("focus")
            expect(page.locator(".osn-scratch-surface")).to_be_hidden()
            page.get_by_label("Tata letak").select_option("standard")
        page.get_by_role("button", name="Kalkulator").click()
        page.get_by_label("Bilangan pertama").fill("3/4")
        page.get_by_label("Bilangan kedua").fill("1/4")
        page.get_by_role("button", name="Hitung", exact=True).click()
        expect(page.locator('[aria-label="Kalkulator latihan"] output')).to_have_text("1")
        page.get_by_role("button", name="Tandai", exact=True).click()
        expect(page.get_by_role("button", name="Ditandai", exact=True)).to_be_visible()
        page.get_by_label("Jawaban angka").fill("2/2")
        page.get_by_role("button", name="Periksa", exact=True).click()
        expect(page.get_by_role("status").get_by_text("Jawaban benar. +1 poin")).to_be_visible()
        page.get_by_role("button", name="Lanjut").click()
        expect(page.locator(".katex")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth") <= width
        assert not errors, errors
        print(f"{width}×{height}: coretan, undo/redo, reload, kalkulator, bookmark, penilaian, KaTeX, overlay OK", flush=True)
        page.close()
    browser.close()
