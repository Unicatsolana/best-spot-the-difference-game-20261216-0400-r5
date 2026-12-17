#!/usr/bin/env python3
"""Real screenshots: headless Chromium (CDP), real mouse clicks on real
forgeries, JPEG capture. Stdlib-only minimal WebSocket client."""
import base64, hashlib, json, os, socket, struct, subprocess, sys, threading, time
import http.server, urllib.request, functools

ROOT = os.path.dirname(os.path.abspath(__file__))
CHROME = os.path.expanduser("~/.cache/ms-playwright/chromium-1193/chrome-linux/chrome")
PORT, DBG = 8941, 9341

class WS:
    def __init__(self, url):
        hostport, path = url[5:].split("/", 1)
        host, port = hostport.split(":")
        self.sock = socket.create_connection((host, int(port)))
        key = base64.b64encode(os.urandom(16)).decode()
        self.sock.sendall((f"GET /{path} HTTP/1.1\r\nHost: {hostport}\r\nUpgrade: websocket\r\n"
                           f"Connection: Upgrade\r\nSec-WebSocket-Key: {key}\r\n"
                           f"Sec-WebSocket-Version: 13\r\n\r\n").encode())
        buf = b""
        while b"\r\n\r\n" not in buf:
            buf += self.sock.recv(4096)
        self.buf = buf.split(b"\r\n\r\n", 1)[1]
        self.id = 0
    def _read(self, n):
        while len(self.buf) < n:
            chunk = self.sock.recv(65536)
            if not chunk: raise ConnectionError("ws closed")
            self.buf += chunk
        out, self.buf = self.buf[:n], self.buf[n:]
        return out
    def send(self, obj):
        data = json.dumps(obj).encode()
        mask = os.urandom(4)
        head = bytearray([0x81])
        n = len(data)
        if n < 126: head.append(0x80 | n)
        elif n < 65536: head.append(0x80 | 126); head += struct.pack(">H", n)
        else: head.append(0x80 | 127); head += struct.pack(">Q", n)
        head += mask
        self.sock.sendall(bytes(head) + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))
    def recv_msg(self):
        payload = b""
        while True:
            b0, b1 = self._read(2)
            fin, op = b0 & 0x80, b0 & 0x0f
            n = b1 & 0x7f
            if n == 126: n = struct.unpack(">H", self._read(2))[0]
            elif n == 127: n = struct.unpack(">Q", self._read(8))[0]
            data = self._read(n) if n else b""
            if op == 9:  # ping -> pong
                mask = os.urandom(4)
                self.sock.sendall(bytes([0x8a, 0x80 | len(data)]) + mask +
                                  bytes(b ^ mask[i % 4] for i, b in enumerate(data)))
                continue
            payload += data
            if fin: return json.loads(payload.decode())
    def call(self, method, **params):
        self.id += 1
        self.send({"id": self.id, "method": method, "params": params})
        while True:
            msg = self.recv_msg()
            if msg.get("id") == self.id:
                if "error" in msg: raise RuntimeError(f"{method}: {msg['error']}")
                return msg.get("result", {})

def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    chrome = subprocess.Popen([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
        f"--remote-debugging-port={DBG}", "--window-size=1280,900", "about:blank"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(60):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{DBG}/json/list"))
                break
            except Exception: time.sleep(0.25)
        ws = WS(tabs[0]["webSocketDebuggerUrl"])
        ws.call("Page.enable"); ws.call("Runtime.enable")
        ws.call("Emulation.setDeviceMetricsOverride", width=1280, height=860,
                deviceScaleFactor=1, mobile=False)
        ws.call("Page.navigate", url=f"http://127.0.0.1:{PORT}/game/index.html")
        time.sleep(2.2)

        def ev(expr):
            r = ws.call("Runtime.evaluate", expression=expr, returnByValue=True)
            if "exceptionDetails" in r: raise RuntimeError(json.dumps(r)[:600])
            return r["result"].get("value")
        def click(x, y):
            for t in ("mousePressed", "mouseReleased"):
                ws.call("Input.dispatchMouseEvent", type=t, x=x, y=y, button="left", clickCount=1)
            time.sleep(0.09)
        def click_diffs(n, panel="panel-b"):
            pts = ev(f"""(() => {{ const g = window.__atlas.game;
                const r = document.getElementById('{panel}').getBoundingClientRect();
                return g.diffs.filter(d => !g.found.has(d.id)).slice(0, {n})
                  .map(d => [r.left + d.x * r.width / 560, r.top + d.y * r.height / 420]); }})()""")
            for x, y in pts: click(x, y)
            return ev("window.__atlas.game.found.size")
        def shot(name):
            r = ws.call("Page.captureScreenshot", format="jpeg", quality=84)
            path = os.path.join(ROOT, "screenshots", name)
            open(path, "wb").write(base64.b64decode(r["data"]))
            print(name, os.path.getsize(path), "bytes")

        assert ev("document.querySelectorAll('.card').length") == 40, "menu cards"
        assert ev("window.__atlas.TOTAL_DIFFS") == 755
        shot("3-atlas-40-plates.jpg")
        # 1 cover: Canal of Paper Boats, 7 ringed + moth + hint stage 2
        ev("window.__atlas.startPlate(window.__atlas.PLATES[10], 'normal')"); time.sleep(0.5)
        print("cover found:", click_diffs(7))
        moth = ev("""(() => { const g = window.__atlas.game;
            const r = document.getElementById('panel-b').getBoundingClientRect();
            return [r.left + g.tell.x * r.width / 560, r.top + g.tell.y * r.height / 420]; })()""")
        click(moth[0], moth[1])
        print("moth:", ev("window.__atlas.game.mothFound"), ev("window.__atlas.game.score"))
        ev("window.__atlas.useHint(); window.__atlas.useHint()"); time.sleep(0.4)
        print("cover left/hint:", ev("document.getElementById('hud-left').textContent"),
              ev("window.__atlas.game.hintStage"))
        shot("1-cover-canal-blink-edition.jpg")
        # 2 blink compare held on the boss plate: original flashing over copy
        ev("window.__atlas.startPlate(window.__atlas.PLATES[39], 'normal')"); time.sleep(0.5)
        print("blink plate found:", click_diffs(5))
        ev("window.__atlas.setBlink(true)"); time.sleep(0.25)
        print("blink:", ev("window.__atlas.game.blink"), ev("window.__atlas.game.blinkShowA"))
        shot("2-blink-compare-boss.jpg")
        ev("window.__atlas.setBlink(false)")
        # 4 daily plate with streak banner + brass loupe
        ev("window.__atlas.startPlate(window.__atlas.dailyPlate(), 'daily')"); time.sleep(0.5)
        print("daily:", ev("window.__atlas.game.plate.name"), "found:", click_diffs(6))
        ev("document.getElementById('loupe-btn').click()")
        rect = ev("""(() => { const r = document.getElementById('panel-b').getBoundingClientRect();
                              return [r.left + r.width*0.55, r.top + r.height*0.5]; })()""")
        ws.call("Input.dispatchMouseEvent", type="mouseMoved", x=rect[0], y=rect[1])
        time.sleep(0.4)
        shot("4-daily-plate-loupe.jpg")
        # full clear of a plate by real clicks -> win card / stars proof
        ev("window.__atlas.startPlate(window.__atlas.PLATES[16], 'normal')"); time.sleep(0.5)
        n = ev("window.__atlas.game.diffs.length")
        print("clear plate17:", click_diffs(n), "/", n,
              ev("document.getElementById('win-card').textContent.trim().slice(0,140)"))
    finally:
        chrome.terminate(); srv.shutdown()

if __name__ == "__main__":
    main()
