# Manual de Usuario y Guía de Parcheo · Omnifón (Web · VST3/AU · VCV Rack 2 · Cardinal · M-VAVE FM-1)

Bienvenido al ecosistema **Omnifón** (`v2.1.0`), reconstrucción interactiva en navegador, plugin nativo C++20 / JUCE 8 (`VST3`, `AU`, `Standalone` para **macOS**, **Windows** y **Linux**), colección de 12 módulos para **VCV Rack 2** y **DISTRHO Cardinal**, y firmware de hardware para el sintetizador portátil **M-VAVE FM-1** del sintetizador modular mexicano diseñado por el maestro e ingeniero **Raúl Pavón Sarrelangue** (c. 1960–1964 / 1981).

![Gabinete original del sintetizador Omnifón de Raúl Pavón](./images/omnifon-hardware.jpg)
*Figura 1: Vista frontal del gabinete modular analógico del Omnifón original (CENIDIM, México), cuya disposición exacta de 14 módulos, tipografía y controles reproduce este instrumento.*

---

## Índice rápido

1. [Inicio rápido](#1-inicio-rápido)
2. [Gestos de control y alambrado](#2-gestos-de-control-y-alambrado)
3. [Convenciones de señal analógica](#3-convención-de-señales-en-el-gabinete)
4. [Referencia visual módulo por módulo](#4-referencia-módulo-por-módulo)
5. [Catálogo oficial de 25 parches categorizados](#5-catálogo-oficial-de-25-parches-categorizados)
6. [Soporte MIDI, MIDI CC y sincronización DAW SYNC](#6-soporte-midi-midi-cc-y-sincronización-daw-sync)
7. [Instalación del Plugin Nativo en macOS, Windows y Linux](#7-instalación-del-plugin-nativo-en-macos-windows-y-linux)
8. [Edición Hardware Portátil para M-VAVE FM-1 (Emulador, Controles e Instalación USB)](#8-edición-hardware-portátil-para-m-vave-fm-1-emulador-controles-e-instalación-usb)

---

## 1. Inicio rápido

1. **Encender el audio (en Web):** Haz clic en el botón **`Encender`** (arriba a la derecha). La lámpara roja se iluminará (`Activo`) y comenzará a sonar el parche cargado. *(En el plugin nativo VST3/AU/Standalone el motor C++20 está activo de inmediato).*
2. **Explorar los 25 parches:** Usa los botones **`◀` / `▶`**, el menú desplegable o el botón **`Catálogo (25)`** (organizado en 5 categorías). El parche #1 es siempre **`1 · Fig. IV.38`** (alambrado original del libro de 1981); para tocar melodías libres elige **`2 · Teclado`** o cualquiera de la categoría *Teclado y Solistas*.
3. **Acceder al Manual, Investigación y Descargas:** En la barra superior cuentas con accesos directos al **Manual Ilustrado**, **Información Histórica** (con enlace al anexo documental [`investigacion.html`](https://laurorobles.github.io/Omnifon/investigacion.html)), descarga directa **`VST3 / AU · Mac/Win/Linux`** y código fuente en **GitHub**.
4. **Ver debajo de los cables y plegar teclado:** Haz clic en **`Atenuar cables`** para volver translúcidos los cables mientras operas controles, en **`Sin cables`** para desconectar todo, o en **`Teclado`** para mostrar/ocultar el teclado musical de 5 octavas.
5. **Cambiar idioma:** Usa el conmutador **`ES` | `EN`** en la barra superior de la web para alternar toda la interfaz entre Español e Inglés al instante sin interrumpir el audio.

---

## 2. Gestos de control y alambrado

| Elemento | Acción | Detalle |
|---|---|---|
| **Tender un cable** | Arrastrar desde cualquier conector | Puedes arrastrar de `Salida → Entrada` o de `Entrada → Salida`. Una salida puede alimentar múltiples entradas simultáneamente (distribución tipo *mult* analógico). |
| **Desconectar / mover cable** | Arrastrar desde una **entrada ocupada** | Desenchufa ese extremo: suéltalo fuera para quitarlo o llévalo a otra entrada. |
| **Perillas rotatorias** | Arrastrar verticalmente o rueda del ratón | Mantén **`Shift`** para ajuste fino de alta precisión. **Doble clic** restablece su valor inicial calibrado. |
| **Deslizadores (`Filtro-O`)** | Arrastrar horizontalmente | `Shift` = ajuste fino; doble clic = valor inicial calibrado. |
| **Teclado musical (5 octavas)** | Ratón, pantalla táctil, QWERTY o MIDI | Soporta glissando arrastrando el puntero sobre las teclas. |

---

## 3. Convención de señales en el gabinete

Al igual que en un sintetizador modular analógico de estudio, **todas las señales viajan a frecuencia de audio (sample rate nativo)** dentro de AudioWorklets dedicados:

- **Audio:** Rango nominal `−1.0` a `+1.0`.
- **Voltaje de control (CV):** Escala exponencial donde **`+1.0` equivale a `+1 octava`** (análogo al estándar universal `1 V/oct`).
- **Pulsos y compuertas (Gate/Trigger):** `0.0` (inactivo) a `1.0` (activo), con umbral de disparo analógico en `0.5`.

```
[Secuenciador / Pulsador] ──(Gate / Pulso)──► [Integrador Envolv.]
                                                      │
[Oscilador 1 / 2] ────(Audio)────► [Filtro-V] ────► [Envolvedor VCA] ──► [Salida Estéreo]
                                        ▲                     ▲
                                        │ (CV Envolvente)     │
                                        └─────────────────────┘
```

---

## 4. Referencia módulo por módulo

El gabinete modular reproduce con exactitud la topología documentada por Raúl Pavón en 1981:

### Fila superior (Módulos 1 a 5)

```
┌────────────┬───────────┬─────────────┬───────────┬──────────────┐
│ ENVOLVEDOR │  ALEATOR  │ MOD. ANULAR │  RUIDOR   │  REVERBERAL  │
│   (VCA)    │   (S&H)   │ (Ring Mod)  │  (Noise)  │ (Dual Reverb)│
└────────────┴───────────┴─────────────┴───────────┴──────────────┘
```

1. **`ENVOLVEDOR` (Amplificador controlado por voltaje / VCA)**
   - **Entradas y perillas acopladas (`mín.–máx.`):** `Entrada 1` (nivel base directo de la señal de entrada) y `Entrada 2` (profundidad de ganancia gobernada por la señal de control, típicamente desde el `Integrador Envolv.`).
   - **Salidas:** Par de salidas idénticas en paralelo unidas por barra vertical.

2. **`ALEATOR` (Generador aleatorio de voltajes por pasos y continuos)**
   - **Sin perillas, fiel al módulo original:** Al recibir pulsos en `Entrada`, genera un nuevo voltaje aleatorio en cada flanco ascendente (si `Entrada` está libre, oscila autónomamente a ~2.5 Hz).
   - **Salidas:** Superior (`Escalón`, cambios discretos ideales para melodías aleatorias) e inferior (`Suave`, deriva continua filtrada para vibratos o filtros).

3. **`MOD. ANULAR` (Modulador en anillo analógico de 4 cuadrantes)**
   - **Entradas:** `Entrada 1` (señal de audio A), `Entrada 2` (portadora externa; si está libre, utiliza una portadora senoidal interna pura de `220 Hz`) y `Entrada 3` (modulación de frecuencia o amplitud de la portadora).
   - **Perilla central (`mín.–máx.`):** Nivel de salida del producto anular.
   - **Salidas:** Dos salidas idénticas en paralelo.

4. **`RUIDOR` (Generador de ruido de referencia)**
   - **Sin perillas, fiel al original:** Entrega niveles calibrados de estudio en sus salidas **`blanco`** (espectro plano con igual energía por Hz) y **`rosa`** (`−3 dB/oct`, energía constante por octava, ideal para emulación de viento o percusión acústica).

5. **`REVERBERAL` (Unidad de reverberación con mezclador doble)**
   - **Entradas:** `Entrada 1` y `Entrada 2` (se suman internamente).
   - **Perillas:** `intensidad` (`0–máx.`, proporción de mezcla procesada) y `tiempo` (`0–máx.`, tiempo de caída y dispersión en sala).
   - **Salidas:** Dos salidas en paralelo a la derecha.

---

### Fila media (Módulos 6 a 9)

```
┌────────────────────┬───────────┬───────────┬──────────┬──────────┐
│ INTEGRADOR ENVOLV. │ OSCILADOR │ OSCILADOR │ FILTRO-V │ FILTRO-O │
│  (Trapezoid Env)   │  (VCO 1)  │  (VCO 2)  │  (VCF)   │(10-Band) │
└────────────────────┴───────────┴───────────┴──────────┴──────────┘
```

6. **`INTEGRADOR ENVOLV.` (Envolvente trapezoidal de 3 etapas)**
   - **Controles verticales:** `ataque` (`5ms.–5seg.`), **`duración`** (`5ms.–5seg.`, tiempo de meseta o retención en nivel máximo) y `decaimiento` (`5ms.–5seg.`).
   - **Disparo:** Entrada `pulso` acoplada al conmutador deslizante **`ext.` / `int.`** (`ext.` = disparo por cable de compuerta o con el **pulsador manual** contiguo; `int.` = autociclado continuo tipo LFO trapezoidal periódico).
   - **Salidas:** Par en paralelo `env.` (`0 → +1`) y salida de compuerta `pulso` (activa durante ataque + duración).

7. **`OSCILADOR` (×2 unidades idénticas VCO 1 y VCO 2)**
   - **Frecuencia:** Conector `frecuencia` (`1 oct/unidad`), perilla blanca grande `frecuencia` (`5hz. – 20khz.`) y perilla `aj. fino` (`±2 semitonos`) enlazada verticalmente.
   - **Salidas de onda simultáneas:** `∿` (senoidal pura), `∧` (triangular), `⩘` (rampa / diente de sierra) y `⊓` (pulso rectangular), con perilla inferior derecha `ancho` (`⊔–⊓`, ciclo útil `5–95 %`).
   - **Modulación:** Conector inferior `modular en frec.` enlazado a su perilla blanca (`0–máx.`) y conmutador de acoplamiento **`dir.` / `rec.`** (bipolar directo vs. rectificado positivo de media onda).

8. **`FILTRO-V` (Filtro multimodo controlado por voltaje)**
   - **Sección superior:** Conector de audio `Entrada`, entrada CV + perilla oscura `ancho` (`mín.–máx.`, resonancia / Q / ancho de banda) y deslizador horizontal **`Corte`** (`±2 octavas`).
   - **Sección inferior:** Entrada CV + perilla blanca **`Centro`** (`5Hz – 15kHz`) y entrada CV + deslizador horizontal **`modulación`** (`0 – 5 octavas`).
   - **Salidas simultáneas:** `baj.` (pasa-bajos), `alt.` (pasa-altos) y `banda` (pasa-banda).

9. **`FILTRO-O` (Banco de filtros de 10 octavas fijas)**
   - **Izquierda:** Conector `Entrada` y deslizador vertical **`Corte`** (amortiguamiento progresivo de armónicos agudos).
   - **Centro y derecha:** 10 deslizadores horizontales para **`25`, `50`, `100`, `200`, `400`, `800`, `1.6k`, `3.2k`, `6.5k` y `13k` Hz** con sus 10 salidas individuales independientes, más deslizador y salida maestra **`Suma`**.

---

### Fila inferior y consola (Módulos 10 a 14)

```
┌──────────┬───────────────────────────────────────────────────────┐
│ PULSADOR │               S E C U E N C I A D O R                 │
│ (Clock)  │             (Matriz de 3 × 10 Pasos)                  │
├──────────┴───────────┬───────────────────────────┬───────────────┤
│       TECLADO        │     TECLADO MUSICAL       │    SALIDA     │
│   (Pitch CV/Gate)    │   (5 Octavas C1 - C6)     │ (Scope + Vol) │
└──────────────────────┴───────────────────────────┴───────────────┘
```

10. **`PULSADOR` (Reloj maestro de pulsos analógicos)**
    - **Arranque y paro:** Conectores `inicio` y `fin`, cada uno acoplado a su pulsador metálico redondo para iniciar o pausar la marcha manualmente.
    - **Controles:** Entrada CV + perilla oscura `Pulsos` (`0–100`, ancho porcentual del pulso) y entrada CV + perilla blanca `reloj` (`mín.–máx.`, `0.1 – 40 Hz`).
    - **Salidas:** Bus vertical de 3 salidas (`Pulsos 1` y `2` en fase directa; `Pulsos 3` invertida en antifase).

11. **`S E C U E N C I A D O R` (Matriz analógica de 3 × 10 pasos)**
    - **Columna izquierda:** Entrada `pulsos` (reloj de avance), salida de compuerta `Salida`, entrada `reinicio`, **3 salidas de fila** a la izquierda de cada hilera (Fila 1 cuantizada en semitonos musicales; Filas 2 y 3 continuas) y conector inferior `voltaje` (Fila 1 continua sin cuantizar).
    - **10 columnas (`1–10`):** Cada columna posee arriba su **LED rojo** y su **conector individual de pulso de paso**. Para ciclar un bucle de *N* pasos, conecta con un cable corto la salida del paso *N+1* a la entrada `reinicio` (por ejemplo, en el preset **`Fig. IV.38`**, el paso 6 va a `reinicio` para ciclar exactamente 5 pasos, idéntico a la fotografía histórica).
    - **10 conmutadores inferiores:** Activan o enmudecen la emisión del pulso de compuerta en cada paso individual.

12. **`TECLADO` (Conversor CV/Gate con Glide)**
    - Genera `Voltaje` (1 V/oct) y `Pulso` (Gate) al tocar teclas con ratón, QWERTY o MIDI.
    - Perilla **`Portamento`** (`0 – 0.5 s` de transición suave continua entre notas).

13. **`SALIDA` (Etapa de monitoreo con osciloscopio CRT)**
    - Entradas `Izquierda` y `Derecha` (si sólo se conecta una, se distribuye en mono balanceado).
    - Perilla central de **`Volumen`** con limitador suave libre de saturación digital áspera.
    - **Osciloscopio vectorial:** Selector de base de tiempo (`Rápida`, `Media`, `Lenta`).

---

## 5. Catálogo oficial de 25 parches categorizados

![Lámina Figura IV.38 del libro de Raúl Pavón (1981)](../public/fig-iv-38.jpg)
*Figura 2: Lámina original IV.38 «Un ejemplo del alambrado en el omnifón» (Raúl Pavón, CENIDIM, 1981).*

Tanto la versión Web como el Plugin Nativo (`VST3 / AU / Standalone`) incluyen los mismos **25 parches**:

### I. Históricos
- **`1 · Fig. IV.38`:** Recreación documental del libro de Raúl Pavón (1981): secuencia de 5 pasos en modulación anular a través del `Filtro-O` + ruido rosa con filtrado programado en el `Filtro-V`.
- **`9 · Prototipo 60s`:** Voz sustractiva seca de laboratorio (c. 1960–64): un oscilador en onda cuadrada, filtro pasa-bajos por voltaje y envolvente trapezoidal sin reverberación.
- **`10 · Estudio CNM 70`:** Homenaje al Laboratorio de Música Electrónica del CNM (1970): doble oscilador desafinado en modulación anular con reverberación de estudio.

### II. Teclado y Solistas
- **`2 · Teclado`:** Voz solista sustractiva expresiva con vibrato sutil desde `Oscilador 2` y filtro resonante.
- **`11 · Solista Bronce`:** Metal analógico con ataque progresivo de filtro pasa-bajos.
- **`12 · Theremin`:** Onda senoidal pura con portamento largo y vibrato expresivo.
- **`13 · Órgano Octavas`:** Órgano electrónico esculpido con los 10 deslizadores del `Filtro-O` como registros armónicos.
- **`14 · Flauta Concreta`:** Onda triangular mezclada con aliento de ruido rosa en pasa-banda.

### III. Bajos y Secuencias
- **`3 · Bajo 8p`:** Secuencia hipnótica de 8 pasos con modulación de resonancia por paso.
- **`15 · Secuencia 10p`:** Secuencia completa de 10 pasos estilo Escuela de Berlín.
- **`16 · Polirritmia 6p`:** Bucle de 6 pasos con onda rectangular estrecha y silencios rítmicos en los interruptores.
- **`17 · Bajo Subarmónico`:** Bajo tocable con teclado/MIDI combinando cuadrada filtrada y subgrave senoidal.
- **`18 · Arpegio Cristal`:** Arpegio rápido de 4 pasos esculpido en agudos brillantes por el `Filtro-O`.

### IV. Metalofonía y Percusión
- **`4 · Campanas`:** Metalofonía electroacústica en 7 pasos mediante modulación en anillo y banco de octavas.
- **`7 · Percusión`:** Patrón rítmico analógico combinando bombo FM y platillos de ruido blanco.
- **`19 · Gamelán Anular`:** Metalófono inarmónico de 5 pasos con decaimiento largo.
- **`20 · Marimba Madera`:** Pulsaciones cálidas de madera en 8 pasos con triangular en pasa-banda.
- **`21 · Pulso Industrial`:** Patrón incisivo de 10 pasos con anillo grave y ráfagas en pasa-altos.

### V. Drones, Formantes y Generativos
- **`5 · Aleatorio`:** Pieza generativa autómata impulsada por el `Integrador` autociclado y el `Aleator`.
- **`6 · Formantes`:** Banco vocal sintetizado entonable desde teclado/MIDI.
- **`8 · Cosmos`:** Paisaje espacial profundo con modulaciones cruzadas y reverberación larga.
- **`22 · Coro Abierto`:** Drone vocal de formantes A–O modulados suavemente por el `Aleator`.
- **`23 · Viento Estelar`:** Oleadas atmosféricas de ruido rosa y blanco esculpidas por el `Integrador` en modo interno (`int.`).
- **`24 · Lluvia Electrónica`:** Gotas generativas de alta resonancia disparadas sobre el `Filtro-V`.
- **`25 · Caos FM`:** Modulación cruzada extrema entre ambos osciladores con acoplamiento rectificado (`rec.`).

---

## 6. Soporte MIDI, MIDI CC y sincronización DAW SYNC

- **Teclado de computadora (Web):**
  - Notas blancas: `A` `S` `D` `F` `G` `H` `J` `K` `L` `Ñ` (o `;` en teclado US).
  - Notas negras: `W` `E` · `T` `Y` `U` · `O` `P`.
  - Cambio de octava: `Z` (bajar) y `X` (subir).
- **Controladores MIDI (Web MIDI y Plugin Nativo):**
  - Notas MIDI (`C-1` a `G9`) con prioridad de última nota y `Pitch Bend` (`±2 semitonos`).
  - **Mapa MIDI CC en Plugin Nativo:** `CC 1` (Mod Wheel → FM Osc 1), `CC 5` (Portamento), `CC 7` (Volumen), `CC 71` (Resonancia Filtro-V), `CC 72` (Decaimiento), `CC 73` (Ataque), `CC 74` (Centro Filtro-V), `CC 91` (Intensidad Reverb), `CC 92` (Tiempo Reverb).
- **Sincronización con el DAW (`DAW SYNC` en VST3 / AU):**
  - Activa **`DAW SYNC`** en la barra superior del plugin para enganchar el `Pulsador` al BPM y fase `PPQ` del proyecto en divisiones `1/1`, `1/2`, `1/4`, `1/8`, `1/8T`, `1/16`, `1/16T` o `1/32`.
  - Con **`TRANSPORT`** activo, el reloj arranca y se detiene junto con el DAW, reiniciando automáticamente el `Secuenciador` al Paso 1 al iniciar reproducción.

---

## 7. Instalación del Plugin Nativo en macOS, Windows y Linux

Descarga el archivo `.zip` correspondiente a tu sistema operativo desde **[GitHub Releases](https://github.com/laurorobles/Omnifon/releases/latest)**:

- **macOS (`Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip`):** Copia `Omnifon.vst3` a `/Library/Audio/Plug-Ins/VST3/`, `Omnifon.component` a `/Library/Audio/Plug-Ins/Components/` y `Omnifon.app` a `/Applications/`.
- **Windows x64 (`Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip`):** Copia la carpeta `Omnifon.vst3` a `C:\Program Files\Common Files\VST3\` o ejecuta `Omnifon.exe` directamente.
- **Linux x64 (`Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip`):** Copia `Omnifon.vst3` a `~/.vst3/` (o `/usr/lib/vst3/`) y ejecuta el binario `Omnifon` con ALSA o JACK.

En tu DAW busca el instrumento bajo el fabricante **`Extasis Records → Omnifon`**. Architecture details: 👉 [**docs/ROADMAP_VST.md**](./ROADMAP_VST.md)

---

## 8. Edición Hardware Portátil para M-VAVE FM-1 (Emulador, Controles e Instalación USB)

![Omnifón M-VAVE FM-1 Hardware Edition](./images/omnifon-fm1-screenshot.png)

El directorio [`fm1/`](../fm1/) contiene el firmware completo del Omnifón compilado nativamente en C99 `float` para el procesador **JieLi AC791N** del sintetizador físico **M-VAVE FM-1** (`Omnifon-FM1-v2.1.0.fwsc`):

- **Probar en el Emulador WebAssembly & Manual Interactivo:** [`https://laurorobles.github.io/Omnifon/#fm1-hardware`](https://laurorobles.github.io/Omnifon/#fm1-hardware) (o a pantalla completa en [`https://laurorobles.github.io/Omnifon/fm1/emu/`](https://laurorobles.github.io/Omnifon/fm1/emu/)).
- **Flashear por USB-C directo desde Chrome o Edge:** [`https://laurorobles.github.io/Omnifon/fm1/install/`](https://laurorobles.github.io/Omnifon/fm1/install/) (incluye opción integrada para volver al firmware original de fábrica de M-VAVE en cualquier momento).
- **Mapa rápido de las 9 páginas físicas en el FM-1:**
  - `HOME`: Monitor CRT de fósforo verde + 10 LEDs del secuenciador (segundo toque o `REC`: modo vectorial Lissajous X-Y *Icofón* 1976).
  - `SEL`: `Oscilador 1 & 2` (`5 Hz – 20 kHz`, 4 ondas simultáneas; `REC`: FM Directa vs. Rectificada).
  - `ENV`: `Integrador Envolvente` exponencial Ataque–Duración–Decaimiento (`REC`: auto-ciclo LFO) + `Envolvedor`.
  - `LFO`: `Filtro-V` resonante ZDF + `Ruidor` blanco/rosa.
  - `ARP`: `Filtro-O` de 10 bandas por octava (`25 Hz – 13 kHz`; `SELECT` elige el par de bandas activas).
  - `FX`: `Modulador Anular` + `Reverberal` de resortes + `Portamento`.
  - `SEQ`: `Secuenciador 3×10` polimétrico (`K3` ajusta la longitud del ciclo `1..10p`; las 10 primeras teclas blancas se iluminan con los pasos activos).
  - `EDIT`: **Matriz de Alambrado (`27 salidas × 22 entradas`)** (`K1` destino, `K2` origen, `REC` conectar/desconectar cable).
  - `GLO`: Reloj libre / divisiones MIDI Clock (`24 PPQN`) y volumen maestro. `PRESETS` recorre los 25 parches; `SAVE` guarda en Flash (mantener `1.2 s` reinicia el parche).
