# Omnifon FM-1 — Manual de Hardware / Hardware Manual

**Ing. Raul Pavon Sarrelangue (c. 1960–1981) · Recreacion DSP y Hardware: Lauro Robles (`@laurorobles`, Extasis Records)**

![Omnifon FM-1 CRT](img/omnifon-fm1-screen.png) ![Icofon X-Y](img/omnifon-fm1-icofon.png) ![Pin Matrix](img/omnifon-fm1-matrix.png)

---

## Espanol — Guia Rapida de Controles en el M-VAVE FM-1

El firmware **Omnifon FM-1** ejecuta los **14 modulos completos** del sintetizador modular Omnifon a `44,118 Hz` / `24-bit` estereo con audio digital directo por USB-C, entrada TRS MIDI, USB-MIDI y persistencia en memoria flash.

### 1. Navegacion por los 9 Modulos (Botones Superiores)
- **`HOME` (CRT / Icofon 1976):** Monitor de osciloscopio de fosforo verde con riel de 10 LEDs del secuenciador. Presiona `HOME` una segunda vez (o `REC`) para alternar al modo vectorial Lissajous X-Y en homenaje al *Icofon* (1976) de Raul Pavon.
  - Perillas `K1..K4`: `CENTRO` (Filtro-V), `MOD.CV`, `RELOJ/TEMPO`, `REVERB`.
- **`SEL` (Oscilador 1 & 2):** Osciladores de rango extendido (`5 Hz – 20 kHz`) con las 4 formas de onda simultaneas (`SEN`, `TRI`, `RMP`, `PUL`). Presiona `SEL` de nuevo para cambiar entre `OSC 1` y `OSC 2`; presiona `REC` para conmutar FM **Directa** vs. **Rectificada**.
  - Perillas `K1..K4`: `FRECUEN.`, `AJ.FINO`, `ANCHO`, `MOD.FM`.
- **`ENV` (Integrador Envolvente & Envolvedor):** Generador trapezoidal exponencial Ataque-Duracion-Decaimiento. Presiona `ENV` o `REC` para alternar entre disparo externo y **auto-ciclo LFO**.
  - Perillas `K1..K4`: `ATAQUE`, `DURACION`, `DECAIM.`, `ENV.VCA`.
- **`LFO` (Filtro-V & Ruidor):** Filtro multimodo ZDF resonante (`5 Hz – 15 kHz`) con salidas simultaneas `BAJ`, `BAN`, `ALT` y generador de ruido blanco/rosa.
  - Perillas `K1..K4`: `CENTRO`, `ANCHO Q`, `MOD.CV`, `NIV.BASE`.
- **`ARP` (Filtro-O — 10 Octavas):** Banco fijo de 10 filtros pasa-banda por octava (`25 Hz` a `13 kHz`). Gira `SELECT` para elegir el par de bandas activas.
  - Perillas `K1..K4`: `Banda A`, `Banda B`, `CORTE`, `SUMA`.
- **`FX` (Modulador Anular & Reverberal):** Multiplicador de cuatro cuadrantes y tanque de reverberacion de resortes.
  - Perillas `K1..K4`: `ANULAR`, `REV.INT`, `REV.TMP`, `PORTAM.`.
- **`SEQ` (Secuenciador 3x10 Polimetrico):** 10 pasos con 2 filas CV + compuertas individuales + ciclo polimetrico (`1..10` pasos). Gira `SELECT` para elegir el paso `1..10`, gira `ALGORITHM` (o manten `REC` + primeras 10 teclas blancas) para activar/desactivar compuertas.
  - Perillas `K1..K4`: `FILA 1` (semitonos), `FILA 2` (CV %), `CICLO` (`1p..10p`), `RELOJ`.
- **`EDIT` (Matriz de Alambrado / Pin Matrix):** Conecta libremente cualquiera de las **27 salidas** a cualquiera de las **22 entradas** del rack modular.
  - `K1` (o `SELECT`): elige `DESTINO` (entrada).
  - `K2` (o `ALGORITHM`): elige `ORIGEN` (salida).
  - Presiona **`REC`** (o gira `K3`) para **conectar o desconectar** el cable virtual.
- **`GLO` (Reloj, MIDI Sync & Sistema):** Configura sincronia libre o divisiones ritmicas (`1/4` a `1/32` con reloj interno o MIDI Clock externo `24 PPQN`) y volumen maestro.

### 2. Controles Globales y Guardado
- **Perilla `PRESETS`:** Explora el catalogo de **25 parches historicos y experimentales** (iniciando siempre en **`01 Fig. IV.38`**).
- **Boton `PLAY`:** Inicia o pausa el `Pulsador` y reinicia el `Secuenciador` al paso 1.
- **Botones `OCT-` / `OCT+`:** Desplazan el teclado capacitivo de 27 teclas (`-2` a `+2` octavas; presiona ambos para `0`).
- **Boton `SAVE`:** Un toque guarda tu parche actual en la memoria Flash del FM-1. **Mantener presionado `SAVE` por 1.2 segundos** restaura el parche actual a su receta de fabrica.

### 3. Instalacion Segura y Restauracion al Firmware Original M-VAVE
1. Conecta tu **M-VAVE FM-1** encendido por USB-C a tu computadora y abre el **[Instalador Web](../install/)** en **Google Chrome** o **Microsoft Edge**.
2. Haz clic en **Install Omnifon** y autoriza el acceso Web MIDI. La pantalla del FM-1 mostrara la barra de progreso y reiniciara directamente en `01 Fig. IV.38`.
3. **Como volver al firmware de fabrica M-VAVE (V15):** El instalador conserva el cargador seguro `felucca-bsp`. En cualquier momento puedes abrir el mismo **[Instalador Web](../install/)** y elegir la opcion de restaurar el firmware original de M-VAVE, o encender el FM-1 manteniendo presionado `OCT-` para entrar en modo rescate (`Rescue`).

---

## English — Hardware Quick Reference

**Omnifon FM-1** runs all **14 analog-modeled modules** of Raul Pavon's pioneering Mexican modular synthesizer natively on the M-VAVE FM-1 (`44.1 kHz` / `24-bit` stereo DAC + USB-C digital audio & MIDI):

- **Top Row Buttons select Pages:** `HOME` (CRT Scope & *Icofon* 1976 X-Y Lissajous), `SEL` (Oscilador 1/2), `ENV` (Integrador Envelope), `LFO` (Filtro-V & Ruidor), `ARP` (10-Band Filtro-O), `FX` (Ring Modulator & Reverberal), `SEQ` (3x10 Polymetric Sequencer), `EDIT` (27x22 Modular Pin Matrix), `GLO` (Clock / MIDI Sync).
- **`PRESETS` Encoder:** Browses all **25 factory patches** (`01 Fig. IV.38` through `25 Caos FM`).
- **`KNOB 1–4`:** Control the 4 parameters displayed along the bottom vintage bakelite dial strip.
- **`PLAY`:** Starts/pauses the master `Pulsador` clock. **`SAVE`:** Tap to save state to Flash; hold 1.2 s to reload factory patch defaults.
- **MIDI CC Map:** `CC 1` Mod Wheel, `CC 5` Portamento, `CC 7` Master Volume, `CC 71` Filter Q (`Ancho`), `CC 72` Decay, `CC 73` Attack, `CC 74` Filter Cutoff (`Centro`), `CC 91` Spring Reverb Mix, `Program Change 0–24`, plus 24 PPQN MIDI Clock.
