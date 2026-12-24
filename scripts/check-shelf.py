"""Open the Shelf at phone size, run every example, report failures. python3 scripts/check-shelf.py [shots_dir]"""
import sys, threading, functools, http.server, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(root)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
bad = []
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--enable-unsafe-webgpu", "--enable-features=Vulkan", "--use-vulkan=swiftshader", "--use-webgpu-adapter=swiftshader"])
    g = b.new_page(viewport={"width": 390, "height": 844})
    g.on("pageerror", lambda e: bad.append("page: " + str(e)[:150]))
    g.on("console", lambda m: m.type == "error" and bad.append("console: " + m.text[:150]))
    g.route("https://**/*", lambda r: r.abort())
    g.goto(f"http://127.0.0.1:{srv.server_port}/shelf.html"); g.wait_for_selector("article")
    cards = g.locator("article")
    for i in range(cards.count()):
        c = cards.nth(i); c.scroll_into_view_if_needed(); g.wait_for_timeout(700)
        s = c.locator(".stage"); name = c.locator(".meta h3").inner_text()
        if s.get_attribute("data-state") == "error": bad.append("example: " + name)
        if len(sys.argv) > 1: s.screenshot(path=f"{sys.argv[1]}/{i:02d}.png")
    total = cards.count(); wide = g.evaluate("document.documentElement.scrollWidth")
    b.close()
srv.shutdown()
print(total, "cards; page width", wide); print("\n".join(bad) or "no errors"); 
