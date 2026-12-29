# Omnifón · El Primer Sintetizador Mexicano (Web · VST3/AU · VCV Rack 2 · Cardinal · M-VAVE FM-1)

[![Sitio Oficial & Sintetizador Web](https://img.shields.io/badge/Sitio_Oficial_&_Sintetizador_Web-Tocar_Ahora-2f5d3a?style=for-the-badge)](https://laurorobles.github.io/Omnifon/)
[![Descargar VST3 / AU / VCV Rack](https://img.shields.io/badge/Descargar_VST3_·_AU_·_VCV_Rack-Mac_·_Win_·_Linux-7a3e1d?style=for-the-badge)](https://github.com/laurorobles/Omnifon/releases/latest)
[![Firmware M-VAVE FM-1](https://img.shields.io/badge/Hardware_M--VAVE_FM--1-Emulador_&_Instalador_USB-b85c24?style=for-the-badge)](https://laurorobles.github.io/Omnifon/fm1/emu/)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-4a4740?style=for-the-badge)](./LICENSE)
[![Version](https://img.shields.io/badge/Versión-2.1.0-6a5842?style=for-the-badge)](./CHANGELOG.md)
[![Idiomas](https://img.shields.io/badge/Idiomas-ES_%7C_EN-3b2a1d?style=for-the-badge)](https://laurorobles.github.io/Omnifon/)
[![Built with Antigravity](https://img.shields.io/badge/Desarrollado_con-Antigravity_%2B_Gemini_Neon_%26_Carbon-1f3a52?style=for-the-badge)](https://github.com/laurorobles/Omnifon)

> **Ecosistema abierto de reconstrucción modular en DSP (`Web Audio`, `VST3 / AU / Standalone` en C++20/JUCE 8, colección Eurorack de `12 módulos` para `VCV Rack 2` y `DISTRHO Cardinal`, y firmware nativo en coma flotante para el sintetizador físico `M-VAVE FM-1`) del primer sintetizador analógico diseñado y construido en México por el Ing. Raúl Pavón Sarrelangue (c. 1960–1964 / CENIDIM 1981).**  
> Desarrollado por **Lauro Robles** ([@laurorobles](https://www.instagram.com/laurorobles/)) · **Extasis Records** ([@extasisrecords](https://extasisrecords.bandcamp.com)), utilizando **Google Antigravity + Gemini Neon y Carbon**.

<p align="center">
  <strong>🌐 <a href="https://laurorobles.github.io/Omnifon/">Sitio Oficial</a> · 🎹 <a href="https://laurorobles.github.io/Omnifon/app.html">Tocar Versión Virtual (Web App)</a> · ⚡ <a href="https://laurorobles.github.io/Omnifon/fm1/emu/">Emulador &amp; Firmware M-VAVE FM-1</a> · ⬇️ <a href="https://github.com/laurorobles/Omnifon/releases/latest">Descargas v2.1.0 (VST3 / AU / VCV / FM-1)</a> · 📖 <a href="https://laurorobles.github.io/Omnifon/investigacion.html">Investigación Documental</a></strong>
</p>

---

## Galería de las 5 Ediciones Oficiales (`v2.1.0`)

<table>
  <tr>
    <td width="50%" valign="top">
      <h3 align="center">1 · Omnifón Virtual (Web Audio & Web MIDI)</h3>
      <a href="https://laurorobles.github.io/Omnifon/">
        <img src="./docs/images/omnifon-screenshot.png" alt="Omnifón Virtual en navegador con 14 módulos AudioWorklet, 25 parches y teclado de 5 octavas" width="100%" />
      </a>
      <p align="center"><sub>14 procesadores <code>AudioWorklet</code> a tasa de audio, 25 parches categorizados, bilingüe <code>ES / EN</code>, teclado de 5 octavas y soporte USB MIDI directo en el navegador.</sub></p>
    </td>
    <td width="50%" valign="top">
      <h3 align="center">2 · Plugin Nativo VST3 / AU / Standalone (JUCE 8)</h3>
      <a href="https://github.com/laurorobles/Omnifon/releases/latest">
        <img src="./docs/images/omnifon-vst-screenshot.png" alt="Plugin Nativo Omnifón v2.1 (C++20 / JUCE 8) para macOS, Windows y Linux" width="100%" />
      </a>
      <p align="center"><sub>GUI fotorrealista 100% nativa en C++20 (sin WebView), 25 parches, <code>DAW SYNC</code> (BPM/PPQ + Transport), MIDI CC y osciloscopio CRT bajo fabricante <code>Extasis Records</code>.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3 align="center">3 · Colección VCV Rack 2 (12 Módulos · Aluminio)</h3>
      <a href="https://github.com/laurorobles/Omnifon/releases/latest">
        <img src="./docs/images/omnifon-vcv-screenshot.png" alt="Colección de 12 módulos ExtasisRecords-Omnifon en VCV Rack 2" width="100%" />
      </a>
      <p align="center"><sub>11 módulos de 1981 + voz completa <code>Omnifón 60</code>, polifonía de 16 voces, 10 salidas individuales en <code>Filtro-O</code>, presets vocales <code>.vcvm</code> y selección <code>Fig. IV.38</code> (<code>.vcvs</code>).</sub></p>
    </td>
    <td width="50%" valign="top">
      <h3 align="center">4 · DISTRHO Cardinal (Edición Estudio Oscuro)</h3>
      <a href="./docs/ROADMAP_VCV_CARDINAL.md">
        <img src="./docs/images/omnifon-cardinal-screenshot.png" alt="Omnifón Edición Anodizada Oscura en DISTRHO Cardinal" width="100%" />
      </a>
      <p align="center"><sub>Paneles SVG 100% vectoriales en curvas <code>&lt;path&gt;</code> para NanoVG (temas claro y oscuro), C++11 estricto sin dependencias externas y licencia libre <code>MIT</code> lista para Cardinal.</sub></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3 align="center">5 · Edición Hardware Portátil M-VAVE FM-1 (Firmware Nativo AC791N 24-bit &amp; Emulador WebAssembly)</h3>
      <a href="https://laurorobles.github.io/Omnifon/fm1/emu/">
        <img src="./docs/images/omnifon-fm1-screenshot.png" alt="Omnifón corriendo en el sintetizador hardware portátil M-VAVE FM-1 con pantalla CRT 240x240 y 27 teclas" width="100%" />
      </a>
      <p align="center"><sub>Los 14 módulos completos en C99 <code>32-bit float</code> con acelerador FPU/<code>copex</code> a <code>44.1 kHz / 24-bit</code> + Audio USB-C, 9 pantallas (CRT / Lissajous <em>Icofón</em> 1976, <code>Filtro-O</code> de 10 octavas, <code>Secuenciador 3×10</code> y Matriz de Alambrado), 25 parches y <strong><a href="https://laurorobles.github.io/Omnifon/fm1/install/">flasheo USB Web MIDI en 1 clic</a></strong>.</sub></p>
    </td>
  </tr>
</table>

---

## Tabla de contenidos

1. [Sobre el proyecto](#sobre-el-proyecto)
2. [Descarga e instalación del Plugin Nativo (macOS, Windows y Linux)](#descarga-e-instalación-del-plugin-nativo-macos-windows-y-linux)
3. [Características principales](#características-principales)
4. [Los 14 módulos del gabinete](#los-14-módulos-del-gabinete)
5. [Catálogo de 25 parches incluidos](#catálogo-de-25-parches-incluidos)
6. [Contexto histórico y rigor documental](#contexto-histórico-y-rigor-documental)
7. [Compilación local (Web y C++ JUCE 8)](#compilación-local-web-y-c-juce-8)
8. [Documentación del repositorio](#documentación-del-repositorio)
9. [Cómo citar este proyecto](#cómo-citar-este-proyecto)
10. [Créditos y licencia](#créditos-y-licencia)

---

## Sobre el proyecto

El **Omnifón** (*«todos los sonidos»*) es reconocido como el **primer sintetizador electrónico analógico controlado por voltaje diseñado y construido en México**. Fue concebido entre **1960 y 1964** por el ingeniero electricista, pionero del cómputo y compositor **Raúl Pavón Sarrelangue** (1927–2008), cofundador en **1970** del primer Laboratorio de Música Electrónica de México en el Conservatorio Nacional de Música (CNM) junto con Héctor Quintanar, y posteriormente documentado como sistema modular completo en el capítulo IV de su libro fundamental *La electrónica en la música… y en el arte* (CENIDIM, 1981).

Este proyecto ofrece tres ediciones sincronizadas de código abierto que preservan y ponen en manos de músicos, investigadores, docentes y estudiantes este instrumento clave de la luthería electrónica latinoamericana:

1. **Edición Web Interactiva (`Web Audio API` + `AudioWorklet` + `Web MIDI`):** Funciona al instante en cualquier navegador moderno en español e inglés (`ES / EN`), sin instalar nada.
2. **Edición Nativa de Estudio (`C++20` + `JUCE 8`, 100% libre de WebView):** Plugin de 64 bits de alto rendimiento y cero asignaciones en el hilo de audio (`VST3`, `AU` y aplicación `Standalone`) verificado para **macOS Universal (`arm64` + `x86_64`)**, **Windows (`x64`)** y **Linux (`x64`)**, registrado bajo el fabricante **`Extasis Records`**.
3. **Colección Modular Eurorack para VCV Rack 2 y Cardinal (`vcv/`, 12 módulos):** Paquete oficial **`ExtasisRecords-Omnifon`** (`.vcvplugin` para **macOS ARM64/x64**, **Windows x64** y **Linux x64**) con los 11 módulos del sistema de 1981 (polifonía de 16 voces, temas de panel claro y oscuro, presets de formantes vocales `.vcvm` y selección `.vcvs` de la *Figura IV.38*) más el módulo compacto **`Omnifón 60`** (voz completa semi-modular del prototipo de 1960–64).
4. **Edición Hardware Portátil para M-VAVE FM-1 (`fm1/`, SoC JieLi AC791N):** Firmware completo en C99 `float` (`Omnifon-FM1-v2.1.0.fwsc`, construido sobre `fm1-base` / `felucca-bsp`) con audio digital estéreo de 24 bits + Audio/MIDI USB-C, 9 páginas táctiles en la pantalla `240 × 240` (monitor CRT / Lissajous X-Y *Icofón* 1976, matriz de alambrado interactiva `27 × 22`, `Filtro-O` de 10 bandas y `Secuenciador 3×10`), **emulador WebAssembly en vivo** ([`/fm1/emu/`](https://laurorobles.github.io/Omnifon/fm1/emu/)) e **instalador USB Web MIDI de 1 clic** ([`/fm1/install/`](https://laurorobles.github.io/Omnifon/fm1/install/)) con restauración segura al firmware original de M-VAVE.

---

## Descarga e instalación del Plugin Nativo (macOS, Windows y Linux)

Descarga los paquetes compilados y verificados directamente desde **[GitHub Releases (`v2.1.0`)](https://github.com/laurorobles/Omnifon/releases/latest)**:

| Sistema Operativo | Paquete oficial | Formatos incluidos | Rutas de instalación del sistema |
|---|---|---|---|
| **macOS** *(Universal: Apple Silicon & Intel, macOS 11+)* | `Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip` | `Omnifon.vst3`, `Omnifon.component` (AU), `Omnifon.app` | • **VST3:** `/Library/Audio/Plug-Ins/VST3/` *(o `~/Library/Audio/Plug-Ins/VST3/`)*<br>• **AU:** `/Library/Audio/Plug-Ins/Components/`<br>• **App:** `/Applications/` |
| **Windows** *(Windows 10 / 11 x64)* | `Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip` | `Omnifon.vst3`, `Omnifon.exe` | • **VST3:** `C:\Program Files\Common Files\VST3\`<br>• **Standalone:** Ejecuta `Omnifon.exe` en cualquier carpeta |
| **Linux** *(Ubuntu / Debian / Fedora / Arch x64)* | `Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip` | `Omnifon.vst3`, `Omnifon` (ALSA / JACK) | • **VST3:** `~/.vst3/` *(o `/usr/lib/vst3/`)*<br>• **Standalone:** `~/.local/bin/Omnifon` (`chmod +x Omnifon`) |

> **Nota para DAWs (Ableton Live, Logic Pro, Reaper, Bitwig, Cubase, FL Studio):** El plugin aparece agrupado dentro de la carpeta del fabricante **`Extasis Records → Omnifon`**. En macOS, si Gatekeeper solicita confirmación la primera vez al abrir un binario comunitario ad-hoc, ejecuta `xattr -cr /Library/Audio/Plug-Ins/VST3/Omnifon.vst3` (o clic derecho → *Abrir*).

### Paquete Eurorack para VCV Rack 2 (`ExtasisRecords-Omnifon` · 12 módulos)

También disponible en **[GitHub Releases (`v2.1.0`)](https://github.com/laurorobles/Omnifon/releases/latest)** listo para copiar en tu carpeta de plugins de VCV Rack 2:

| Plataforma | Archivo `.vcvplugin` | Carpeta de instalación de VCV Rack 2 |
|---|---|---|
| **macOS Apple Silicon (`arm64`)** | `ExtasisRecords-Omnifon-2.1.0-mac-arm64.vcvplugin` | `~/Library/Application Support/Rack2/plugins-mac-arm64/` *(o `~/Documents/Rack2/plugins-mac-arm64/`)* |
| **macOS Intel (`x64`)** | `ExtasisRecords-Omnifon-2.1.0-mac-x64.vcvplugin` | `~/Library/Application Support/Rack2/plugins-mac-x64/` |
| **Windows (`x64`)** | `ExtasisRecords-Omnifon-2.1.0-win-x64.vcvplugin` | `%LOCALAPPDATA%\Rack2\plugins-win-x64\` |
| **Linux (`x64`)** | `ExtasisRecords-Omnifon-2.1.0-lin-x64.vcvplugin` | `~/.local/share/Rack2/plugins-lin-x64/` |

Al abrir VCV Rack 2 busca la marca **`Extasis Records`**: encontrarás los 12 módulos (`Oscilador`, `Filtro-V`, `Filtro-O`, `Integrador Envolv.`, `Envolvedor`, `Mod. Anular`, `Aleator`, `Ruidor`, `Reverberal`, `Pulsador`, `Secuenciador` y la voz completa `Omnifón 60`), además de la selección completa `01_Fig_IV_38_Raul_Pavon_1981.vcvs` en `vcv/presets/Selections/`.

---

## Características principales

- **Gabinete modular fiel 1:1 a las placas físicas originales:** Disposición exacta de controles, serigrafías, líneas de conexión negras, tornillos, perillas estriadas mate de 24 estrías y selectores deslizantes de los módulos del Omnifón original.
- **14 módulos DSP en tiempo real a frecuencia de muestreo nativa (`44.1 – 192 kHz`):** En navegador corren en `AudioWorkletProcessor` independientes; en el plugin corren en C++20 puro con osciladores anti-aliasing **PolyBLEP** y matriz de cables sin bloqueos ni asignaciones dinámicas.
- **Parcheo libre con cables virtuales:** Conecta cualquier salida a múltiples entradas, desenchufa o reubica desde entradas ocupadas, usa **Atenuar cables** para ajustar perillas debajo del cableado o **Sin cables** para parchar desde cero.
- **Sincronización con el DAW (`DAW SYNC` en VST3 / AU):** Enganche exacto a BPM y posición de compás (`PPQ`) del host con subdivisiones `1/1`, `1/2`, `1/4`, `1/8`, `1/8T`, `1/16`, `1/16T` y `1/32`, más seguimiento de `TRANSPORT` (reinicio automático al Paso 1 al dar Play en el DAW).
- **25 parches categorizados en Web y VST:** Encabezados siempre por **`1 · Fig. IV.38`** (el alambrado original del libro de Raúl Pavón de 1981), organizados en *Históricos*, *Teclado y Solistas*, *Bajos y Secuencias*, *Metalofonía y Percusión* y *Drones, Formantes y Generativos*.
- **Teclado musical ocultable de 5 octavas (`C1–C6`) + MIDI completo:** Ratón/táctil con glissando, teclado QWERTY (`A–Ñ` / `;`, `Z/X` octava), Web MIDI en navegador y soporte MIDI completo en el plugin (Notas, Pitch Bend `±2 st` y MIDI CC `1, 5, 7, 71, 72, 73, 74, 91, 92`).
- **Documentación histórica integrada y bilingüe (`ES` / `EN`):** Ventana **Información** con la lámina original *Figura IV.38*, **Manual Ilustrado** interactivo y el **Anexo de Investigación Documental Completa** ([`investigacion.html`](https://laurorobles.github.io/Omnifon/investigacion.html) / [`docs/INVESTIGACION_COMPLETA.md`](./docs/INVESTIGACION_COMPLETA.md)).

---

## Los 14 módulos del gabinete

| Fila | Módulo | Función en síntesis |
|---|---|---|
| **Superior** | **`Envolvedor`** | Amplificador controlado por voltaje (VCA) con 2 entradas acopladas a perillas `mín.–máx.` y par de salidas en paralelo. |
| **Superior** | **`Aleator`** | Generador aleatorio sin perillas (fiel al original) con salidas **Escalón** (*sample & hold*) y **Suave** (continua filtrada). |
| **Superior** | **`Mod. Anular`** | Modulador en anillo de cuatro cuadrantes con 3 entradas (portadora interna de `220 Hz` cuando la entrada B está libre), perilla central y 2 salidas. |
| **Superior** | **`Ruidor`** | Generador calibrado de ruido **blanco** y **rosa** (`−3 dB/oct`). |
| **Superior** | **`Reverberal`** | Reverberador estilo resorte/sala con 2 entradas sumadas, controles `intensidad` y `tiempo`, y 2 salidas. |
| **Media** | **`Integrador Envolv.`** | Generador de envolvente trapezoidal de 3 etapas (`ataque`, `duración`, `decaimiento` `5ms.–5seg.`), conmutador `ext. / int.` (autociclado LFO), disparo manual y salidas `env.` + `pulso`. |
| **Media** | **`Oscilador` (×2)** | Dos VCOs continuos (`5 Hz – 20 kHz`, `1 V/oct`) con `aj. fino`, salidas simultáneas `∿` `∧` `⩘` `⊓`, `ancho` de pulso y FM con selector `dir. / rec.`. |
| **Media** | **`Filtro-V`** | Filtro multimodo resonante por voltaje con salidas simultáneas `baj.`, `alt.` y `banda`, `ancho`, `Corte`, `Centro` (`5 Hz – 15 kHz`) y `modulación`. |
| **Media** | **`Filtro-O`** | Banco espectral fijo de 10 bandas de octava (`25 Hz – 13 kHz`) con `Corte` maestro, 10 deslizadores, 10 salidas individuales y mezcla `Suma`. |
| **Inferior** | **`Pulsador`** | Reloj maestro de pulsos (`0.1 – 40 Hz` o sincronizado a `DAW SYNC`) con entradas y botones `inicio` / `fin`, ancho `Pulsos`, `reloj` y 3 salidas (directas + invertida). |
| **Inferior** | **`Secuenciador`** | Matriz analógica `3 × 10` pasos con 10 LEDs, 10 salidas individuales de pulso por paso (puenteables a `reinicio` para ciclos de `1–10` pasos), 10 interruptores y salidas por fila. |
| **Consola** | **`Teclado`** | Conversor `Voltaje` (`1 V/oct`) + `Pulso` (compuerta) con `Portamento` continuo y teclado plegable de 5 octavas. |
| **Consola** | **`Salida`** | Etapa maestra estéreo con `Volumen`, limitador suave y osciloscopio CRT de fósforo verde en tiempo real. |

---

## Catálogo de 25 parches incluidos

Tanto la aplicación web como el plugin nativo incluyen los mismos **25 parches de fábrica**:

| Categoría | Parches incluidos |
|---|---|
| **Históricos** | `1 · Fig. IV.38` *(alambrado original del libro de Pavón, 1981)* · `9 · Prototipo 60s` *(voz seca c. 1960–64)* · `10 · Estudio CNM 70` |
| **Teclado y Solistas** | `2 · Teclado` · `11 · Solista Bronce` · `12 · Theremin` · `13 · Órgano Octavas` · `14 · Flauta Concreta` |
| **Bajos y Secuencias** | `3 · Bajo 8p` · `15 · Secuencia 10p` · `16 · Polirritmia 6p` · `17 · Bajo Subarmónico` · `18 · Arpegio Cristal` |
| **Metalofonía y Percusión** | `4 · Campanas` · `7 · Percusión` · `19 · Gamelán Anular` · `20 · Marimba Madera` · `21 · Pulso Industrial` |
| **Drones, Formantes y Generativos** | `5 · Aleatorio` · `6 · Formantes` · `8 · Cosmos` · `22 · Coro Abierto` · `23 · Viento Estelar` · `24 · Lluvia Electrónica` · `25 · Caos FM` |

---

## Contexto histórico y rigor documental

Debido a que el Omnifón fue un desarrollo artesanal e institucional no industrializado, **no existen en fuentes públicas esquemáticos electrónicos de circuito, lista de componentes ni grabaciones secas certificadas del aparato aislado**. Por rigor musicológico e ingenieril, tanto la versión Web como el Plugin Nativo se presentan explícitamente como una **reconstrucción históricamente informada en DSP** (*historically informed DSP reconstruction*), fiel a la arquitectura modular, paneles, rangos de frecuencia y flujo de señal documentados por Raúl Pavón Sarrelangue.

Consulta el estudio documental completo con cronología comparada, tablas técnicas y deslinde histórico frente al *Icofón* (1976) en **[`docs/INVESTIGACION_COMPLETA.md`](./docs/INVESTIGACION_COMPLETA.md)** o en su versión ilustrada web **[`investigacion.html`](https://laurorobles.github.io/Omnifon/investigacion.html)**.

---

## Compilación local (Web y C++ JUCE 8)

### 1. Aplicación Web (`TypeScript` + `Vite 8`)

```bash
git clone https://github.com/laurorobles/Omnifon.git
cd Omnifon
npm install
npm run dev      # Servidor de desarrollo con recarga en vivo
npm run build    # Compila en dist/
```

### 2. Plugin Nativo `VST3` / `AU` / `Standalone` (`C++20` + `CMake 3.22+` + `JUCE 8.0.4`)

`CMake` descarga automáticamente `JUCE 8.0.4` vía `FetchContent` (sin dependencias de WebView):

```bash
# macOS (Xcode / Clang — genera VST3, AU y Standalone)
cmake -S vst -B vst/build -DCMAKE_BUILD_TYPE=Release
cmake --build vst/build --config Release -j8

# Windows x64 (Visual Studio 2022 — genera VST3 y Standalone)
cmake -S vst -B vst/build -A x64 -DCMAKE_BUILD_TYPE=Release -DOMNIFON_COPY_PLUGIN=OFF
cmake --build vst/build --config Release --parallel 4

# Linux x64 (Ubuntu/Debian — requiere libasound2-dev, libfreetype6-dev, libfontconfig1-dev y libx11-dev)
cmake -S vst -B vst/build -DCMAKE_BUILD_TYPE=Release -DOMNIFON_COPY_PLUGIN=OFF
cmake --build vst/build --config Release -j4
```

Los artefactos compilados quedan en `vst/build/Omnifon_artefacts/Release/`.

---

## Documentación del repositorio

- **[`docs/INVESTIGACION_COMPLETA.md`](./docs/INVESTIGACION_COMPLETA.md):** Investigación documental exhaustiva con cronología comparada, tablas de módulos y fuentes primarias.
- **[`docs/INVESTIGACION.md`](./docs/INVESTIGACION.md):** Síntesis histórica, dos etapas del Omnifón (`1960–64` vs. `1981`), distinción con el *Icofón* y bibliografía.
- **[`docs/MANUAL.md`](./docs/MANUAL.md):** Manual de usuario ilustrado (Web y VST/AU/Standalone), gestos de parcheo, guía de los 14 módulos, los 25 parches, MIDI CC y `DAW SYNC`.
- **[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md):** Arquitectura de software y convenciones DSP de los motores Web Audio y C++20.
- **[`docs/ROADMAP_VST.md`](./docs/ROADMAP_VST.md):** Arquitectura técnica y estado completado del plugin nativo multiplataforma en JUCE 8.
- **[`docs/ROADMAP_VCV_CARDINAL.md`](./docs/ROADMAP_VCV_CARDINAL.md):** Plan de arquitectura y desarrollo para **VCV Rack 2** y **Cardinal** (colección modular Eurorack de 11 módulos + módulo compacto de voz).
- **[`CHANGELOG.md`](./CHANGELOG.md):** Historial detallado de versiones (`v0.1.0` → `v2.1.0`).

---

## Cómo citar este proyecto

Si utilizas este instrumento virtual, el plugin nativo o su investigación documental en docencia, creación sonora o publicaciones académicas, puedes citarlo así (ver [`CITATION.cff`](./CITATION.cff)):

> Robles, Lauro (2026). *Omnifón Virtual & Native VST/AU: Reconstrucción modular interactiva del primer sintetizador mexicano de Raúl Pavón Sarrelangue* (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/ · https://github.com/laurorobles/Omnifon

---

## Créditos y licencia

- **Diseño original del Omnifón y documentación histórica:** Ing. Raúl Pavón Sarrelangue (1927–2008), *La electrónica en la música… y en el arte* (SEP / INBA-CENIDIM, Ciudad de México, 1981).
- **Investigación, arquitectura DSP (Web Audio & C++20 JUCE 8) e interfaz modular:** Lauro Robles — [@laurorobles](https://www.instagram.com/laurorobles/) · [Extasis Records (`@extasisrecords`)](https://extasisrecords.bandcamp.com).
- **Entorno y modelos de ingeniería asistida por IA:** Desarrollado utilizando **Google Antigravity + Gemini Neon y Carbon**.
- **Licencia del código fuente:** Distribuido bajo la [Licencia MIT](./LICENSE).
