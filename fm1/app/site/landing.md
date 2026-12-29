# Omnifon FM-1 Edition

**Omnifon FM-1** brings Ing. Raul Pavon Sarrelangue's pioneering Mexican analog modular synthesizer (c. 1960-1981, documented in *La electronica en la musica y en el arte*, CENIDIM, 1981) to the pocket **M-VAVE FM-1** hardware synthesizer.

![Omnifon FM-1 CRT Monitor running Fig. IV.38](manual/img/omnifon-fm1-screen.png "Omnifon FM-1 CRT Monitor")

Version **{{VERSION}}** — Full 14-module modular DSP engine in native 32-bit float (`44.1 kHz` / `24-bit` stereo + USB-C Audio & MIDI), interactive Pin Matrix patchbay, green-phosphor CRT & *Icofon* (1976) X-Y Lissajous monitor, 3x10 polymetric step sequencer, and all **25 factory patches** starting with **`01 Fig. IV.38`**.

- **[Try Omnifon FM-1 in the Browser](emu/)** — Play the exact FM-1 firmware live in WebAssembly with full 27-key panel, knobs, buttons, and real-time audio.
- **[1-Click USB Web Installer](install/)** — Flash your M-VAVE FM-1 directly from Chrome or Edge over USB-C (includes automatic backup & 1-click rollback to M-VAVE stock firmware).
- **[Hardware Manual (ES / EN)](manual/)** — Complete guide to all 9 hardware screens, knobs, Pin Matrix patching, MIDI CC implementation, and safe firmware recovery.
- **[Download {{PKG}}](firmware/{{PKG}})** — Firmware package for offline or CLI flashing (`python3 tools/fm1_install.py {{PKG}}`).
- **[Back to Official Omnifon Portal](../)** — Explore the historical archive, Web App, VST3/AU/Standalone plugins, and VCV Rack / Cardinal modules.

---

Original synthesizer & 1981 CENIDIM treatise: **Ing. Raul Pavon Sarrelangue**.
DSP architecture & hardware port: **Lauro Robles** (`@laurorobles` / Extasis Records).
Built on `fm1-base` and `felucca-bsp` (MPL-2.0). M-VAVE and FM-1 are trademarks of their respective owners.
