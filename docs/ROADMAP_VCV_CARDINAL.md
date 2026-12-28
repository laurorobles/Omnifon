# Plan de Arquitectura y Desarrollo: Omnifón para VCV Rack 2 y Cardinal

> **Proyecto:** Colección modular **Extasis Records · Omnifón** (`slug: ExtasisRecords-Omnifon`)  
> **Estado actual (`v2.1.0` — Implementado y compilado en `vcv/`):** Los **12 módulos C++**, sus **24 paneles vectoriales SVG** (temas claro y oscuro sin `<text>` ni `<image>`), presets `.vcvm`, selección `.vcvs` de la *Figura IV.38* y flujo CI multiplataforma (`mac-arm64`, `mac-x64`, `win-x64`, `lin-x64`) ya están implementados y publicados en **[GitHub Releases](https://github.com/laurorobles/Omnifon/releases/latest)**.  
> **Autoría:** Lauro Robles ([@laurorobles](https://www.instagram.com/laurorobles/)) · Extasis Records ([@extasisrecords](https://extasisrecords.bandcamp.com))  
> **Ingeniería asistida por IA:** Antigravity + Gemini Neon y Carbon  
> **Licencia:** `MIT` (100% compatible con la librería oficial de **VCV Rack 2** y elegible para inclusión nativa en **DISTRHO Cardinal**).

---

## 1. Veredicto arquitectónico: ¿Paquete de módulos individuales o un solo módulo?

### Recomendación: **Un solo plugin (`ExtasisRecords-Omnifon`) con enfoque híbrido (Colección de 11 módulos Eurorack + 1 módulo compacto «Prototipo 60s»)**

En **VCV Rack** y **Cardinal**, un *plugin* es un único paquete descargable (`plugin.json`) que puede contener tantos módulos como quieras. Hacer **solamente un mega-módulo gigante** con los 14 bloques adentro sería contraproducente en el ecosistema Eurorack por tres razones:

1. **Filosofía Eurorack / VCV:** Quien usa VCV Rack o Cardinal quiere cruzar el **`Filtro-O`** de 10 octavas de Raúl Pavón con un oscilador de Mutable Instruments (*Plaits*), o disparar el **`Secuenciador 3×10`** y el **`Aleator`** del Omnifón contra módulos de Befaco, Bogaudio o Surge XT. Si todo está encerrado en un monolito, los módulos pierden su valor combinatorio.
2. **Ergonomía visual en altura `3U` (`128.5 mm` / `380 px`):** El gabinete completo de 1981 tiene 3 filas apiladas; meter las 3 filas en la altura fija `3U` de Eurorack obligaría a hacer un panel de `> 90 HP` o perillas minúsculas difíciles de operar. En cambio, cada módulo original del libro de Pavón (1981) tiene proporciones naturales de panel vertical `3U` (`6 HP` a `28 HP`).
3. **Lo mejor de ambos mundos (Híbrido):** Además de los **11 módulos individuales del sistema de 1981**, podemos incluir dentro del mismo paquete un **módulo #12 llamado `Omnifón 60` (Voz Completa Prototipo 1960–64, `26 HP`)** pre-ruteado internamente (*normalled*) como voz sustractiva lista para sonar con sólo conectar `1V/Oct` y `Gate` — ideal para quien quiera cargar "el sonido Omnifón" en un solo módulo rápido dentro de Cardinal.

---

## 2. Ventaja técnica decisiva: Reutilización directa de `OmnifonDSP.h`

Ya tenemos todo el motor escrito en C++ puro, sin asignaciones dinámicas y muestra por muestra (`processSample`) en [`vst/Source/DSP/OmnifonDSP.h`](../vst/Source/DSP/OmnifonDSP.h). Eso encaja **1:1** con `Module::process(const ProcessArgs& args)` del Rack SDK, que precisamente se ejecuta muestra por muestra (`args.sampleRate`, `args.sampleTime`)!

Solo necesitamos añadir una capa delgada de adaptación de niveles al estándar Eurorack de VCV Rack / Cardinal:

| Señal | Escala interna actual (`OmnifonDSP.h`) | Estándar VCV Rack / Cardinal | Conversión en el wrapper VCV |
|---|---|---|---|
| **Audio** | `−1.0 .. +1.0` | **`±5 V`** (`10 Vpp`) | `outV = dspOut * 5.0f` / `dspIn = inV * 0.2f` |
| **Pitch CV (`1 V/oct`)** | `+1.0 = +1 octava` (`C4 = 261.63 Hz` base) | **`0 V = C4 (261.6256 Hz)`**, `+1 V = +1 oct` | **¡Idéntica `1:1`!** (`cvF = inputs[PITCH_INPUT].getVoltage()`) |
| **Envolventes / CV unipolar** | `0.0 .. +1.0` | **`0 V .. +10 V`** | `outV = env * 10.0f` / `cv = clamp(inV * 0.1f, 0.f, 1.f)` |
| **CV bipolar (`Aleator`, LFO)** | `−0.8 .. +0.8` | **`±5 V`** | `outV = val * 6.25f` |
| **Gate / Trigger / Clock** | `0.0` / `1.0` (umbral `0.5`) | **`0 V` / `+10 V`** (Schmitt trigger `0.1 V – 2.0 V`) | `dsp::SchmittTrigger` + `dsp::PulseGenerator` (`1 ms`) |
| **Polifonía VCV (hasta 16 canales)** | Monofónico (`1` instancia) | Cables polifónicos `1..16` canales SIMD | Instanciar `OsciladorDSP dsp[16]` en módulos de voz (`Oscilador`, `Filtro-V`, `Envolvedor`, `Integrador`) |

> **Bonus Eurorack:** Al instanciar un arreglo fijo `dsp[16]` por módulo (`int channels = std::max(1, inputs[...].getChannels())`), ¡el **Omnifón se vuelve polifónico de hasta 16 voces** en VCV Rack y Cardinal casi gratis!

---

## 3. Catálogo propuesto del paquete `ExtasisRecords-Omnifon` (12 módulos)

Todos los paneles comparten la estética física de aluminio cepillado claro (`#e7e4db`), serigrafía negra en español fiel al libro de CENIDIM (1981), tornillos Phillips en las esquinas, líneas negras de flujo y perillas vectoriales SVG estriadas (negras mate y plateadas para controles maestros).

| # | Slug del Módulo | Nombre en Panel | Anchura Eurorack | Basado en (`OmnifonDSP.h`) | Características clave para VCV / Cardinal |
|---|---|---|---|---|---|
| 1 | `Omnifon-Oscilador` | **OSCILADOR** | `12 HP` | `OsciladorDSP` | VCO `5 Hz – 20 kHz` (modo Audio + LFO), salidas simultáneas `∿` `∧` `⩘` `⊓` (`±5 V`), `aj. fino`, PWM CV, FM con switch `dir. / rec.`, **polifónico 16 voces**. |
| 2 | `Omnifon-FiltroV` | **FILTRO-V** | `10 HP` | `FiltroVDSP` | VCF multimodo resonante con salidas `baj.`, `alt.` y `banda` simultáneas, CV de `Centro` (`1V/oct`), `Corte`, `ancho` (Q) y `modulación`, **polifónico 16 voces**. |
| 3 | `Omnifon-FiltroO` | **FILTRO-O** | `18 HP` | `FiltroODSP` | **Joya única en VCV:** Banco fijo de 10 octavas (`25 Hz – 13 kHz`) con fader `Corte`, 10 faders horizontales, **10 salidas individuales por banda** + salida `Suma`. Ideal para síntesis de formantes y *spectral patching*. |
| 4 | `Omnifon-Integrador` | **INTEGRADOR ENVOLV.** | `10 HP` | `IntegradorDSP` | Generador trapezoidal exponencial de 3 etapas (`ataque`, `duración`, `decaimiento` `5 ms – 5 s`), switch `ext. / int.` (autociclado LFO), botón manual, salidas `env.` (`0–10 V`) y `pulso` (EOC/Gate), **polifónico**. |
| 5 | `Omnifon-Envolvedor` | **ENVOLVEDOR** | `8 HP` | `EnvolvedorDSP` | VCA dual/offset fiel al panel de Pavón: ganancia base manual (`Entrada 1`) + modulación dinámica (`Entrada 2` `0–10 V`) y doble salida en paralelo, **polifónico**. |
| 6 | `Omnifon-ModAnular` | **MOD. ANULAR** | `8 HP` | `AnilloDSP` | Modulador en anillo de 4 cuadrantes con **portadora senoidal interna normalizada a `220 Hz`** cuando la entrada B está desconectada + entrada CV para modular la frecuencia/nivel de la portadora. |
| 7 | `Omnifon-Aleator` | **ALEATOR** | `6 HP` | `AleatorDSP` | Generador aleatorio compacto estilo laboratorio (sin perillas o con trim opcional en menú contextual): reloj interno autónomo (`2.5 Hz`) normalizado a entrada `Pulso`, salidas `Escalón` (S&H) y `Suave` (Slew). |
| 8 | `Omnifon-Ruidor` | **RUIDOR** | `4 HP` | `RuidorDSP` | Utilidad ultra-compacta de referencia con ruido `blanco` y `rosa` (`−3 dB/oct` Paul Kellet) calibrados a `±5 V`. |
| 9 | `Omnifon-Reverberal` | **REVERBERAL** | `10 HP` | `ReverberalDSP` | Reverberador dual con entradas sumadas `E1 + E2`, controles `intensidad` y `tiempo` (+ entradas CV adicionales opcionales) y salidas estéreo `S1 / S2`. |
| 10 | `Omnifon-Pulsador` | **PULSADOR** | `8 HP` | `PulsadorDSP` | Reloj maestro (`0.1 – 40 Hz`) con entradas/botones `inicio` y `fin`, control y CV de ancho `Pulsos` (`PWM clock`), CV de `reloj` y salidas en fase + invertida (antifase). |
| 11 | `Omnifon-Secuenciador` | **SECUENCIADOR** | `28 HP` | `SecuenciadorDSP` | Matriz analógica `3 × 10` pasos: 10 LEDs rojos, **10 salidas individuales de trigger por paso** (para puentear cualquier paso a `reinicio` igual que en la *Fig. IV.38*), Fila 1 cuantizada (`1V/oct`) + salida `voltaje` sin cuantizar, Filas 2–3 (`0–10 V`) y 10 switches de compuerta. |
| 12 | `Omnifon-Prototipo60` | **OMNIFÓN 60 (VOZ)** | `24 HP` | Cadena completa | **Módulo todo-en-uno (*Synth Voice*):** Reúne el prototipo histórico de 1960–64 (`Oscilador` + `Ruidor` + `Filtro-V` + `Integrador` + `Envolvedor`) pre-cableado internamente con puntos de inserción semi-modulares para sonar al instante en 1 solo módulo. |

---

## 4. Requisitos específicos de compatibilidad: VCV Rack 2 vs. Cardinal

Para que el paquete funcione tanto en **VCV Rack 2** (Standalone / Pro VST) como dentro de **Cardinal** (que es 100% libre, autocontenido y muy estricto con las reglas de portabilidad):

1. **Gráficos 100% SVG vectoriales (NanoVG compatibles):**
   - VCV Rack y Cardinal renderizan paneles con `NanoVG` (que solo soporta formas vectoriales `<path>`, `<rect>`, `<circle>`, gradientes simples y trazos — **no soporta imágenes bitmap `<image>` incrustadas ni texto `<text>` dependiente de fuentes del sistema**).
   - **Solución:** Exportar todos los textos de las placas (`OMNIFÓN`, `ENVOLVEDOR`, `Filtro-O`, escalas) convertidos a curvas `<path>` en SVG (`components/*.svg` y `res/panels/*.svg`), lo cual además garantiza nitidez infinita al hacer zoom `400%` en VCV Rack.
   - Soportar **Dark Panels / Light Panels**: En VCV Rack 2.4+ y Cardinal, los usuarios pueden alternar entre panel claro (nuestro aluminio original `#e7e4db`) y panel oscuro de estudio (`#23211e` anodizado) mediante `createPanel(asset::plugin(pluginInstance, "res/Oscilador.svg"), asset::plugin(pluginInstance, "res/Oscilador-dark.svg"))`.
2. **Cero dependencias externas ni llamadas de red/sistema:**
   - Cardinal prohíbe `std::filesystem` no estándar, descargas HTTP, fuentes externas sin licencia libre o subprocesos bloqueantes. Nuestro `OmnifonDSP.h` usa únicamente `<cmath>`, `<array>`, `<vector>` y `<cstdint>`, por lo que es **100% puro y determinista**.
3. **Licencia abierta clara (`MIT`):**
   - Nuestro repositorio ya es `MIT`. Cardinal exige licencias FOSS aprobadas (`MIT`, `BSD`, `GPL-3.0+`, `CC0`) tanto para el código como para los SVGs de los paneles (`res/`), por lo que cumple de inmediato los criterios para abrir un Pull Request al repositorio oficial de **VCV Library** (`VCVRack/library`) y a **DISTRHO/Cardinal**.
4. **Presets de módulo (`.vcvm`) y selecciones completas (`.vcvs`):**
   - En VCV Rack 2 y Cardinal podemos incluir **Model Presets** (`presets/Omnifon-FiltroO/*.vcvm` para vocales A-E-I-O-U) y ** Rack Selections** (`.vcvs`) con el gabinete completo ya cableado con la **`Figura IV.38`** y los **25 parches**, de modo que el usuario pueda importar el gabinete entero de un clic (*File → Import Selection*).

---

## 5. Estructura propuesta en el repositorio (`vcv/`)

Podemos mantener el código en una carpeta hermana `vcv/` dentro de este mismo repositorio, compartiendo directamente `../vst/Source/DSP/OmnifonDSP.h` para no duplicar jamás el DSP:

```text
Omnifon/
├── src/                      # Web Audio + TypeScript
├── vst/
│   └── Source/DSP/
│       └── OmnifonDSP.h      # Núcleo DSP C++ compartido entre VST3/AU y VCV/Cardinal
└── vcv/
    ├── Makefile              # Incluye $(RACK_DIR)/plugin.mk
    ├── plugin.json           # Metadatos VCV Library (slug: ExtasisRecords-Omnifon, version: 2.1.0)
    ├── res/
    │   ├── panels/           # 12 paneles SVG (claro aluminio + variante oscura) con textos en <path>
    │   └── components/       # Knobs estriados SVG, faders Filtro-O, jacks 3.5mm, switches y tornillos
    ├── presets/              # Presets .vcvm por módulo + Selecciones completas .vcvs (Fig. IV.38, etc.)
    └── src/
        ├── plugin.hpp        # Registro de los 12 Models y widgets personalizados (OmnifonKnob, etc.)
        ├── plugin.cpp
        ├── Oscilador.cpp
        ├── FiltroV.cpp
        ├── FiltroO.cpp
        ├── Integrador.cpp
        ├── Envolvedor.cpp
        ├── ModAnular.cpp
        ├── Aleator.cpp
        ├── Ruidor.cpp
        ├── Reverberal.cpp
        ├── Pulsador.cpp
        ├── Secuenciador.cpp
        └── Prototipo60.cpp   # Voz completa semi-modular todo-en-uno
```

---

## 6. Plan de ejecución en 4 Fases

### Fase 1 — Infraestructura Rack SDK, Componentes SVG y Núcleo Sustractivo (4 módulos base)
- Configurar `vcv/Makefile` y `vcv/plugin.json` con `RACK_DIR` (Rack SDK `2.6.x`) y pipeline de GitHub Actions multi-arquitectura (`mac-x64`, `mac-arm64`, `win-x64`, `lin-x64` mediante `qno/rack-plugin-toolchain`).
- Diseñar la librería de componentes vectoriales SVG compatibles con NanoVG:
  - `OmnifonBlackKnob` (24 estrías negro mate), `OmnifonSilverKnob` (aluminio cepillado para `frecuencia`, `Centro`, `reloj`), `OmnifonSlider` (horizontal y vertical), `OmnifonInPort` / `OmnifonOutPort` diferenciados, y `OmnifonPushButton`.
- Implementar y probar los primeros 4 módulos (con polifonía de 16 canales):
  1. `Oscilador` (`12 HP`)
  2. `Filtro-V` (`10 HP`)
  3. `Integrador Envolv.` (`10 HP`)
  4. `Envolvedor` (`8 HP`)

### Fase 2 — Módulos Espectrales, Aleatorios y Espaciales (5 módulos)
- Implementar los módulos que hacen único al Omnifón en Eurorack:
  5. `Filtro-O` (`18 HP`, 10 bandas con salidas individuales + presets `.vcvm` de formantes vocales)
  6. `Mod. Anular` (`8 HP`, portadora interna normalizada a `220 Hz`)
  7. `Aleator` (`6 HP`, Escalón + Suave)
  8. `Ruidor` (`4 HP`, Blanco + Rosa)
  9. `Reverberal` (`10 HP`, estéreo con CV de intensidad y tiempo)

### Fase 3 — Secuenciación Histórica y Voz Completa «Prototipo 60s» (3 módulos + `.vcvs`)
- Implementar la sección rítmica y el módulo compacto:
  10. `Pulsador` (`8 HP`, reloj con PWM, inicio/fin y salida antifase)
  11. `Secuenciador` (`28 HP`, matriz `3 × 10` con las 10 salidas de paso puenteables a `reinicio` + menú contextual de escala de cuantización)
  12. `Omnifón 60` (`24 HP`, voz completa pre-ruteada del prototipo 1960–64)
- Armar las selecciones `.vcvs` del gabinete completo incluyendo **`1 · Fig. IV.38`** listo para importar en un clic.

### Fase 4 — Validación y Publicación Oficial en VCV Library y Cardinal
1. **Pruebas locales y CI:** Validar cero fugas, bajo uso de CPU (`< 0.5%` por módulo en el medidor interno de VCV Rack), comportamiento correcto al cambiar sample rate (`44.1 – 192 kHz`) y compatibilidad total de SVGs en NanoVG.
2. **Publicación en VCV Rack Library:** Abrir Issue/PR en [`VCVRack/library`](https://github.com/VCVRack/library) con el commit hash de `vcv/` para que todos los usuarios de VCV Rack puedan suscribirse gratis con un clic bajo la marca **Extasis Records**.
3. **Integración en Cardinal:** Probar compilación dentro del árbol de plugins de [`DISTRHO/Cardinal`](https://github.com/DISTRHO/Cardinal) y enviar PR para que el primer sintetizador mexicano forme parte nativa de Cardinal en Linux, macOS, Windows y WebAssembly.
