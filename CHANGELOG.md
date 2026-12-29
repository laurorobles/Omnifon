# Changelog

Todos los cambios notables de este proyecto se documentan en este archivo.

## [2.1.0] — 2026-12-29

### Ecosistema Completo de 5 Ediciones: Web, VST3/AU/Standalone, VCV Rack 2, Cardinal y Hardware M-VAVE FM-1
- **Nueva Edición Hardware Portátil para M-VAVE FM-1 (`fm1/`, SoC JieLi AC791N):**
  - Port completo de los **14 módulos** del Omnifón y sus **25 parches de fábrica** (iniciando en `01 Fig. IV.38`) en C99 `32-bit float` nativo sobre `fm1-base` / `felucca-bsp` (`44,118 Hz` / `24-bit` estéreo + Audio Digital USB-C, entrada TRS MIDI, USB-MIDI, MIDI Clock `24 PPQN` y guardado en memoria NOR Flash).
  - **9 pantallas de hardware (`240 × 240` RGB565)** inspiradas en el aluminio cepillado y nogal de CENIDIM 1981: osciloscopio CRT de fósforo verde + modo vectorial Lissajous X-Y (*Icofón*, 1976), doble `Oscilador` con 4 ondas simultáneas, `Integrador Envolvente`, `Filtro-V & Ruidor`, banco `Filtro-O` de 10 octavas, `Modulador Anular & Reverberal`, `Secuenciador 3×10` polimétrico y **Matriz de Alambrado Interactiva (`27 × 22`)**.
  - **Emulador WebAssembly en vivo + Manual Interactivo** integrado en el portal principal y en [`/fm1/emu/`](https://laurorobles.github.io/Omnifon/fm1/emu/), más **Instalador USB Web MIDI directo del navegador al FM-1** en [`/fm1/install/`](https://laurorobles.github.io/Omnifon/fm1/install/) (con retorno seguro en 1 clic al firmware original de M-VAVE) y paquete verificado en el emulador de CPU `fm1-emu` (`Omnifon-FM1-v2.1.0.fwsc`).
- **Colección Modular Eurorack de 12 Módulos para VCV Rack 2 y DISTRHO Cardinal (`vcv/`):**
  - Paquetes `.vcvplugin` compilados para **macOS (`arm64` + `x64`)**, **Windows (`x64`)** y **Linux (`x64`)** con los 11 módulos de 1981 + voz completa `Omnifón 60`, polifonía de 16 voces, paneles vectoriales claros y oscuros, presets vocales `.vcvm` y selección completa `Fig. IV.38` (`.vcvs`).
- **Compilaciones nativas verificadas para PC, Mac y Linux (`vst/`, GitHub Actions CI/CD):**
  - **macOS Universal (`arm64` + `x86_64`, macOS 11+):** `Omnifon.vst3`, `Omnifon.component` (Audio Unit) y `Omnifon.app` (Standalone).
  - **Windows (`x64`):** `Omnifon.vst3` y `Omnifon.exe` (Standalone) 100% nativos sin dependencia de WebView2.
  - **Linux (`x64`):** `Omnifon.vst3` y ejecutable `Omnifon` (Standalone con ALSA / JACK) 100% nativos en X11/Freetype.
- **Paridad total de 25 parches entre Web y Plugin C++20:** Se portaron los parches `10 · Estudio CNM 70` a `25 · Caos FM` (incluyendo afinación fina `aj. fino` y acoplamiento FM rectificado `rec.`) a `vst/Source/DSP/PatchMatrix.h`, igualando el catálogo completo de 25 parches categorizados de `src/patches.ts`.
- **Actualización integral del sitio web, capturas de pantalla y documentación:**
  - Nuevas capturas en alta resolución de la versión Web actual y del Plugin Nativo v2.1 (`docs/images/omnifon-screenshot.png`, `docs/images/omnifon-vst-screenshot.png` y `public/og-preview.png`).
  - Anexo de investigación documental completa integrado en el sitio ([`public/investigacion.html`](./public/investigacion.html) y [`docs/INVESTIGACION_COMPLETA.md`](./docs/INVESTIGACION_COMPLETA.md)).
  - Manual interactivo bilingüe (`ES / EN`), `README.md`, `docs/MANUAL.md`, `docs/ROADMAP_VST.md` y `CITATION.cff` actualizados a `v2.1.0`.
  - Sitio web oficial bilingüe (`ES / EN`) con presentación interactiva, galería histórica de Raúl Pavón Sarrelangue y el Omnifón, dossier completo de consulta de la investigación, semblanza de Lauro Robles y acceso directo a las versiones Web, VST3/AU/Standalone, VCV Rack 2 y Cardinal.
  - Nota de ingeniería asistida por IA documentada en el repositorio técnico (**Antigravity + Gemini Neon y Carbon**), manteniendo las interfaces gráficas de todas las versiones del instrumento limpias con créditos patrimoniales y autorales.
  - Nueva hoja de ruta técnica para **VCV Rack 2** y **Cardinal** ([`docs/ROADMAP_VCV_CARDINAL.md`](./docs/ROADMAP_VCV_CARDINAL.md)).

## [2.0.0] — 2026-11-26

### Interfaz Gráfica 100% Nativa Fotorrealista en JUCE 8 (`JUCE_WEB_BROWSER=0`)
- **Reescritura completa de la GUI del plugin en C++20 nativo (`OmnifonLookAndFeel` + `BinaryData`):** Eliminación total de `WebView2` / `WKWebView` para máxima estabilidad e inicio instantáneo en Ableton Live, Logic Pro, Reaper y FL Studio.
- **Acabado fotorrealista fiel al hardware:** Gabinete de nogal e iluminación de estudio (`faceplate_clean.jpg`), perillas sólidas opacas de 24 estrías y aluminio cepillado, líneas negras serigrafiadas detrás de los controles, diferenciación visual clara de entradas vs. salidas de 3.5 mm, osciloscopio CRT de fósforo verde y teclado vintage ocultable de 5 octavas de borde a borde con fieltro rojo.
- **Soporte MIDI ampliado y fabricante oficial:** Notas MIDI, Pitch Bend (`±2 st`), mapeo MIDI CC (`CC 1, 5, 7, 71, 72, 73, 74, 91, 92`) y registro bajo fabricante **`Extasis Records`**.

## [1.4.0] — 2026-11-24

### Lanzamiento oficial del Plugin Nativo VST3 / AU / Standalone + DAW Sync
- **Plugin nativo multi-formato (`vst/`):** Motor DSP C++20 completo de los 14 módulos con **JUCE 8**, compilado en **VST3**, **Audio Unit (AU)** y **Standalone** para macOS (Apple Silicon).
- **Interfaz 100% idéntica a la versión web:** Incrustada mediante `juce::WebBrowserComponent` (`BinaryData`) con todos los módulos, perillas SVG estriadas, cables Bézier arrastrables, Manual Ilustrado, Información histórica (Fig. IV.38), enlaces y selector `ES / EN`.
- **Sincronización con el DAW (`DAW SYNC`):** Enganche al BPM y posición PPQ del host, subdivisiones rítmicas (`1/1` a `1/32` con tresillos) y seguimiento de `TRANSPORT` (Play/Stop + reinicio del secuenciador al Paso 1).
- **Teclado MIDI ocultable:** Botón `Teclado` en la barra superior para mostrar u ocultar el teclado de 5 octavas en web y en el plugin.
- **Descarga directa desde el sitio web:** Botón `VST / AU` en la barra superior apuntando al último release oficial.
- **Crédito en pie de página:** Enlace a `@extasisrecords` al fondo del instrumento.

## [1.3.0] — 2026-11-24

### Manual de usuario interactivo ilustrado, botón a GitHub y hoja de ruta VST
- **Manual de usuario ilustrado e interactivo en la aplicación web:**
  - Botón de acceso directo en la barra superior con icono de libro para consultar el manual sin salir del instrumento.
  - Fotografía frontal del sintetizador físico original de Raúl Pavón (CENIDIM, México) para comparación visual directa contra la reconstrucción virtual.
  - 5 secciones pedagógicas detalladas: Inicio rápido, Gestos y cables, Referencia visual de los 14 módulos, Banco de los 8 parches y Hoja de ruta VST.
  - Soporte bilingüe completo (Español e Inglés) sincronizado con el interruptor `ES/EN`.
- **Botón elegante y discreto a GitHub:**
  - Enlace directo al repositorio oficial `https://github.com/laurorobles/Omnifon` con logotipo vectorial SVG en la barra superior.
- **Hoja de ruta y plan de trabajo para port VST (`docs/ROADMAP_VST.md`):**
  - Plan de 5 fases para portar el motor DSP a formatos nativos de plugin VST3, AU, CLAP y Standalone usando C++20 y JUCE 8.
  - Mapeo directo entre los 14 AudioWorkletProcessors y clases DSP C++.
- **Actualización ilustrada del manual en repositorio (`docs/MANUAL.md`):**
  - Diagramas ASCII del gabinete y flujo de señal analógica, fotos históricas y enlaces cruzados.

## [1.2.0] — 2026-11-24

### Revisión ortográfica integral, proporciones físicas y banco de 8 parches
- **Ortografía verificada en las 14 placas:** Revisión completa contra el libro original de Raúl Pavón (1981) en español e inglés (`Salidas` en `Aleator` y `Reverberal`, `intensidad` y `tiempo` en `Reverberal`, `ataque` / `duración` / `decaimiento` en `Integrador Envolv.`, `Entradas` / `Salida` / `pulsos` / `reinicio` / `voltaje` en `Secuenciador`, y conmutador funcional `dir. / rec.` en `Oscilador`).
- **Ajuste de proporciones y tamaños físicos:** Gabinete calibrado a proporción clásica de estudio (`1220 px`), perillas de mayor diámetro y legibilidad, matriz `3 × 10` de perillas limpias sin marcas radiales exteriores en el `Secuenciador`, y alineación axial de conectores y trazos en todos los módulos.
- **Banco de 8 parches musicales y experimentales** (con **`1 · Fig. IV.38`** siempre al inicio + descripción activa en pantalla y botón independiente **`Sin cables`**): `1 · Fig. IV.38`, `2 · Teclado`, `3 · Bajo 8p`, `4 · Campanas`, `5 · Aleatorio`, `6 · Formantes`, `7 · Percusión` y `8 · Cosmos`.

## [1.1.0] — 2026-11-24

### Adecuación 1:1 a los paneles del aparato original
- Reconstrucción exacta de los controles, conectores, conmutadores, deslizadores y trazos serigrafiados de los 12 módulos superiores respecto al gabinete físico original:
  - **`Envolvedor`:** 2 entradas acopladas a sus perillas escalonadas `mín.–máx.` y doble salida vertical en paralelo.
  - **`Aleator` y `Ruidor`:** Módulos calibrados sin perillas, fieles a la placa física original.
  - **`Mod. Anular`:** 3 entradas a la izquierda, perilla central `mín.–máx.` y par de salidas en paralelo.
  - **`Integrador Envolv.`:** Topología original de 3 etapas (`ataque`, `duración`, `decaimiento` `5ms.–5seg.`), conmutador deslizante `ext. / int.` (permite autociclado) y pulsador metálico manual.
  - **`Oscilador` (×2):** Perilla blanca `frecuencia` (`5hz–20khz.`), `aj. fino` enlazado verticalmente, 4 salidas con símbolos de onda (`∿`, `∧`, `⩘`, `⊓`), `ancho` (`⊔–⊓`) a la derecha y `modular en frec.` blanco abajo.
  - **`Filtro-V`:** Perilla oscura `ancho`, deslizador horizontal `Corte`, perilla blanca `Centro` (`5Hz–15kHz`), deslizador horizontal `modulación` y salidas `baj.`, `alt.` y `banda`.
  - **`Filtro-O`:** Deslizador vertical `Corte` a la izquierda, 10 deslizadores horizontales (`25 Hz – 13 kHz`) y `Suma`.
  - **`Pulsador`:** Entradas `inicio` y `fin` enlazadas a pulsadores metálicos de arranque/paro, perillas `Pulsos` (`0–100`) y `reloj` blanca, y bus vertical de 3 salidas.
  - **`Secuenciador`:** Salidas por fila a la izquierda, 10 conectores superiores de pulso por paso (permitiendo puentear cualquier paso a `reinicio` para fijar la longitud del ciclo, tal como en la *Figura IV.38*) y 10 conmutadores inferiores de activación por paso.

## [1.0.0] — 2026-11-23

Primera versión pública completa del **Omnifón Virtual**.

### Agregado
- **Gabinete modular completo (14 módulos DSP independientes en `AudioWorklet`):**
  - `Envolvedor`, `Aleator`, `Mod. Anular`, `Ruidor`, `Reverberal`, `Integrador Envolv.`, `Oscilador 1`, `Oscilador 2`, `Filtro-V`, `Filtro-O` (banco de 10 octavas `25 Hz – 15 kHz`), `Pulsador`, `Secuenciador` (`3 × 10` pasos), `Teclado` (`5 octavas` + Web MIDI) y `Salida` estéreo con osciloscopio de fósforo verde.
- **Sistema de parcheo con cables virtuales en tiempo real** a frecuencia de audio (caída catenaria en SVG y modo *Atenuar cables*).
- **Perillas vectoriales estriadas mate** (negras estándar y blancas en controles maestros de `Frecuencia` y `Centro`).
- **5 Presets incluidos**, encabezados por **`Fig. IV.38`** (recreación fiel del ejemplo de alambrado documentado en el libro de Raúl Pavón Sarrelangue de 1981), seguido de `Teclado`, `Secuencia`, `Cósmico` y `Vacío`.
- **Interfaz bilingüe (`ES` / `EN`)** con Español por defecto y cambio dinámico sin interrumpir el audio.
- **Ventana histórica interactiva** con la lámina original *Figura IV.38* integrada y cronología documentada del instrumento.
- **Documentación completa del repositorio:** `docs/INVESTIGACION.md`, `docs/MANUAL.md`, `docs/ARCHITECTURE.md`, `CITATION.cff`, `LICENSE` (MIT) y metadatos SEO / Open Graph / Schema.org.

## [0.2.0] — 2026-11-23
- Migración de arquitectura fija a gabinete modular completo con cables arrastrables.

## [0.1.0] — 2026-11-23
- Prototipo inicial monofónico en Web Audio (`AudioWorklet`) con modo dual Prototipo / Estudio.
