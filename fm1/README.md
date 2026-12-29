# Omnifón — M-VAVE FM-1 Pocket Hardware Edition (`fm1/`)

Edición nativa en C99 de coma flotante (`32-bit float` con acelerador matemático hardware `copex` del SoC JieLi AC791N) del sintetizador modular **Omnifón** de **Ing. Raúl Pavón Sarrelangue** (c. 1960–1981) para el sintetizador portátil **M-VAVE FM-1**.

- **Emulador WebAssembly interactivo en el navegador:** [`https://laurorobles.github.io/Omnifon/fm1/emu/`](https://laurorobles.github.io/Omnifon/fm1/emu/)
- **Instalador Web USB-MIDI (1 clic en Chrome / Edge):** [`https://laurorobles.github.io/Omnifon/fm1/install/`](https://laurorobles.github.io/Omnifon/fm1/install/)
- **Manual de Hardware (ES / EN):** [`https://laurorobles.github.io/Omnifon/fm1/manual/`](https://laurorobles.github.io/Omnifon/fm1/manual/)

---

## Arquitectura Técnica

Construido sobre [`tidelands/fm1-base`](https://github.com/tidelands/fm1-base) y [`felucca-bsp`](https://github.com/hugelton/felucca-bsp) (MPL-2.0):

- **14 módulos analógicos completos** (`Pulsador`, `Secuenciador 3×10` polimétrico, `Oscilador 1 & 2` PolyBLEP `5 Hz–20 kHz` con FM directa/rectificada, `Filtro-V` ZDF, `Filtro-O` de 10 bandas por octava, `Integrador Envolvente`, `Envolvedor` dual, `Modulador Anular`, `Ruidor` blanco/rosa, `Aleator` S&H/slew, `Reverberal` de resortes en `.pool` SRAM, `Teclado` capacitivo de 27 teclas con velocidad y `Salida / Osciloscopio CRT`).
- **25 parches históricos y experimentales** integrados en Flash, arrancando siempre en **`01 Fig. IV.38`** (lámina maestra del libro de Raúl Pavón, CENIDIM 1981).
- **Interfaz gráfica `240 × 240` RGB565** inspirada en el aluminio cepillado, gabinete de nogal, diales acanalados de baquelita y osciloscopio de fósforo verde / modo vectorial Lissajous X-Y (*Icofón*, 1976).
- **Audio Digital USB-C + DAC Estéreo 24-bit (`44,118 Hz`)**, entrada TRS MIDI, USB-MIDI bidireccional y guardado persistente en memoria NOR Flash (`SAVE`).

## Compilación Local y Pruebas

```bash
# Clonar fm1-base con su submódulo felucca-bsp
git clone --recursive https://github.com/tidelands/fm1-base.git
cd fm1-base

# 1. Simulador nativo en macOS / Linux (0.9% CPU real-time)
python3 tools/build.py /ruta/a/Omnifon/fm1/app --host
/ruta/a/Omnifon/fm1/app/build/host/omnifon_host /ruta/a/Omnifon/fm1/tests/demo_tour.txt

# 2. Emulador WebAssembly completo para navegador (Zig)
tools/setup_toolchain.sh --only zig,fm1-reader
python3 tools/build.py /ruta/a/Omnifon/fm1/app --web

# 3. Paquete de firmware real para hardware M-VAVE FM-1 (.fwsc, Linux x86_64 o contenedor)
tools/setup_toolchain.sh --only jieli,ac79-sdk
python3 tools/build.py /ruta/a/Omnifon/fm1/app --release 2.1.0
```
