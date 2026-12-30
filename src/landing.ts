import './landing.css';
import type { Lang } from './i18n';
import {
  getArchivePhotos,
  getAuthorBio,
  getResearchConsultationTabs,
  getResearchSummary,
} from './researchData';

const LANG_KEY = 'omnifon:lang';
const REL = 'https://github.com/laurorobles/Omnifon/releases/download/v2.1.0';
const BASE = import.meta.env.BASE_URL;

const urlLang = new URLSearchParams(window.location.search).get('lang');
let lang: Lang =
  urlLang === 'en' || urlLang === 'es'
    ? urlLang
    : localStorage.getItem(LANG_KEY) === 'en'
      ? 'en'
      : 'es';
let activeEdition = 0;
let activeResearchTab = 0;
let activeFm1Guide = 0;
let playingId: string | null = null;

interface Fm1GuideStep {
  btn: string;
  code: string;
  name: string;
  knobs: string;
  tip: string;
}

function getFm1GuideSteps(l: Lang): Fm1GuideStep[] {
  if (l === 'en') {
    return [
      {
        btn: 'HOME',
        code: 'CRT',
        name: 'HOME · CRT Scope & Icofón X-Y',
        knobs: 'K1: Centro · K2: Mod.CV · K3: Clock/BPM · K4: Reverb',
        tip: 'Displays the live green-phosphor waveform and 10-step red LED rail. Tap HOME a second time (or REC) to enter the 1976 Icofón X-Y Lissajous vector monitor.',
      },
      {
        btn: 'SEL',
        code: 'OSC',
        name: 'SEL · Dual VCOs (5 Hz – 20 kHz)',
        knobs: 'K1: Freq · K2: Fine · K3: Pulse Width · K4: FM Depth',
        tip: 'Monitors all 4 simultaneous outputs (SEN, TRI, RMP, PUL). Tap SEL again to switch between Oscilador 1 and Oscilador 2; tap REC to toggle Direct vs. Half-Wave Rectified FM.',
      },
      {
        btn: 'ENV',
        code: 'ENV',
        name: 'ENV · Envelope Integrator & VCA',
        knobs: 'K1: Attack · K2: Duration · K3: Decay · K4: Env VCA',
        tip: 'Pavón’s exponential Attack–Duration–Decay trapezoid generator (5 ms – 5 s) coupled to the Envolvedor VCA. Tap ENV again or REC for internal LFO self-cycling.',
      },
      {
        btn: 'LFO',
        code: 'F-V',
        name: 'LFO · Filtro-V & Noise Generator',
        knobs: 'K1: Centro · K2: Width Q · K3: Mod.CV · K4: Base VCA',
        tip: 'Zero-delay feedback multi-mode resonant filter (simultaneous LP / BP / HP taps, 5 Hz – 15 kHz) paired with calibrated White and Pink (−3 dB/oct) noise.',
      },
      {
        btn: 'ARP',
        code: 'F-O',
        name: 'ARP · Filtro-O (10 Octave Bands)',
        knobs: 'K1: Band A · K2: Band B · K3: Corte Tilt · K4: Suma',
        tip: 'Signature 10-band fixed octave filter bank (25 Hz to 13 kHz). Turn SELECT to choose the active band pair for vocal formants and spectral sculpting.',
      },
      {
        btn: 'FX',
        code: 'MOD',
        name: 'FX · Ring Modulator & Reverberal',
        knobs: 'K1: Ring Mix · K2: Rev Int. · K3: Rev Time · K4: Glide',
        tip: 'Four-quadrant analog ring multiplier (with 220 Hz internal carrier fallback), CENIDIM 1981 spring tank reverberator, and keyboard Portamento.',
      },
      {
        btn: 'SEQ',
        code: 'SEQ',
        name: 'SEQ · 3×10 Polymetric Sequencer',
        knobs: 'K1: Row 1 (st) · K2: Row 2 (%) · K3: Cycle (1–10p) · K4: Clock',
        tip: '10 analog steps with dual CV rows and polymetric reset jumper (1–10 steps). Spin SELECT to pick a step, ALGORITHM to toggle gate, and watch the first 10 white keys light up live.',
      },
      {
        btn: 'EDIT',
        code: 'MAT',
        name: 'EDIT · 27×22 Modular Pin Matrix',
        knobs: 'K1: Dest (In) · K2: Source (Out) · K3/REC: Patch · K4: Cables',
        tip: 'Re-patch the entire 14-module synthesizer on hardware: choose any of 22 inputs with K1, any of 27 outputs with K2, and press REC to connect or disconnect the virtual cable.',
      },
      {
        btn: 'GLO',
        code: 'GLO',
        name: 'GLO · Clock, MIDI Sync & Flash Save',
        knobs: 'K1: Sync Mode · K2: BPM · K3: Pulse Width · K4: Volume',
        tip: 'Switch between free analog Pulsador rate and rhythmic divisions (1/4–1/32, internal or 24 PPQN MIDI Clock). Tap SAVE to store in NOR Flash; hold SAVE 1.2 s to restore factory patch.',
      },
    ];
  }

  return [
    {
      btn: 'HOME',
      code: 'CRT',
      name: 'HOME · Monitor CRT e Icofón X-Y',
      knobs: 'K1: Centro · K2: Mod.CV · K3: Reloj/BPM · K4: Reverb',
      tip: 'Muestra la onda en fósforo verde y el riel de 10 LEDs rojos. Pulsa HOME una segunda vez (o REC) para conmutar al modo vectorial Lissajous X-Y en homenaje al Icofón (1976).',
    },
    {
      btn: 'SEL',
      code: 'OSC',
      name: 'SEL · Doble Oscilador (5 Hz – 20 kHz)',
      knobs: 'K1: Frecuen. · K2: Aj.Fino · K3: Ancho · K4: Mod.FM',
      tip: 'Visualiza en vivo las 4 salidas simultáneas (SEN, TRI, RMP, PUL). Pulsa SEL de nuevo para alternar entre Oscilador 1 y 2; pulsa REC para FM Directa vs. Rectificada.',
    },
    {
      btn: 'ENV',
      code: 'ENV',
      name: 'ENV · Integrador Envolvente y VCA',
      knobs: 'K1: Ataque · K2: Duración · K3: Decaim. · K4: Env.VCA',
      tip: 'Generador trapezoidal exponencial Ataque–Duración–Decaimiento (5 ms – 5 s) acoplado al Envolvedor. Pulsa ENV otra vez o REC para activar el auto-ciclo LFO.',
    },
    {
      btn: 'LFO',
      code: 'F-V',
      name: 'LFO · Filtro-V y Ruidor',
      knobs: 'K1: Centro · K2: Ancho Q · K3: Mod.CV · K4: Niv.Base',
      tip: 'Filtro multimodo resonante ZDF (salidas simultáneas BAJ / BAN / ALT, 5 Hz – 15 kHz) junto con el generador calibrado de ruido Blanco y Rosa (−3 dB/oct).',
    },
    {
      btn: 'ARP',
      code: 'F-O',
      name: 'ARP · Filtro-O (10 Bandas de Octava)',
      knobs: 'K1: Banda A · K2: Banda B · K3: Corte · K4: Suma',
      tip: 'El emblemático banco espectral fijo de 10 octavas (25 Hz a 13 kHz). Gira SELECT para elegir el par de bandas activas y esculpir formantes vocales.',
    },
    {
      btn: 'FX',
      code: 'MOD',
      name: 'FX · Mod. Anular y Reverberal',
      knobs: 'K1: Anular · K2: Rev.Int · K3: Rev.Tmp · K4: Portam.',
      tip: 'Multiplicador en anillo de cuatro cuadrantes (con portadora interna de 220 Hz), tanque de resortes Reverberal CENIDIM 1981 y Portamento del teclado.',
    },
    {
      btn: 'SEQ',
      code: 'SEQ',
      name: 'SEQ · Secuenciador 3×10 Polimétrico',
      knobs: 'K1: Fila 1 (st) · K2: Fila 2 (%) · K3: Ciclo (1–10p) · K4: Reloj',
      tip: '10 pasos analógicos con 2 filas CV y puente de reinicio polimétrico (1–10 pasos). Gira SELECT para elegir paso, ALGORITHM para su compuerta y observa las 10 teclas blancas iluminarse.',
    },
    {
      btn: 'EDIT',
      code: 'MAT',
      name: 'EDIT · Matriz de Alambrado (27×22)',
      knobs: 'K1: Destino · K2: Origen · K3/REC: Conectar · K4: Cables',
      tip: 'Recablea libremente los 14 módulos desde el hardware: elige cualquiera de las 22 entradas con K1, cualquiera de las 27 salidas con K2 y pulsa REC para tender o quitar el cable.',
    },
    {
      btn: 'GLO',
      code: 'GLO',
      name: 'GLO · Reloj, MIDI Sync y Guardado',
      knobs: 'K1: Modo Sync · K2: BPM · K3: Ancho Pulso · K4: Salida',
      tip: 'Alterna entre reloj libre del Pulsador y divisiones rítmicas (1/4–1/32 o MIDI Clock externo 24 PPQN). Un toque en SAVE guarda en Flash; mantener SAVE 1.2 s restaura el parche.',
    },
  ];
}

interface EditionItem {
  tab: string;
  shortName: string;
  badge: string;
  title: string;
  desc: string;
  img: string;
  bullets: string[];
  primaryText: string;
  primaryHref: string;
  secondaryText: string;
  secondaryHref: string;
}

interface AudioDemoItem {
  id: string;
  cat: string;
  name: string;
  desc: string;
  mode: 'fig38' | 'proto60' | 'cnm70' | 'organ' | 'gamelan' | 'chaos';
}

function getEditions(l: Lang): EditionItem[] {
  const imgs = {
    vst: `${BASE}screenshots/omnifon-vst-screenshot.png`,
    web: `${BASE}screenshots/omnifon-web-screenshot.png`,
    vcv: `${BASE}screenshots/omnifon-vcv-screenshot.png`,
    card: `${BASE}screenshots/omnifon-cardinal-screenshot.png`,
    fm1: `${BASE}screenshots/omnifon-fm1-screenshot.png`,
  };
  if (l === 'en') {
    return [
      {
        tab: 'Plugin DAW (VST3 / AU)',
        shortName: 'VST3 · AU · Standalone',
        badge: 'C++20 · JUCE 8 · ZERO WEBVIEW',
        title: 'Native Studio Plugin & Standalone',
        desc: 'Photorealistic walnut and brushed-aluminum interface engineered in pure C++20 for instant loading and ultra-low CPU in Ableton Live, Logic Pro, Reaper, Bitwig, and FL Studio.',
        img: imgs.vst,
        bullets: [
          '64-bit VST3, Audio Unit (AU) & Standalone under Extasis Records',
          'Host DAW Sync (BPM + PPQ phase lock + Transport follow)',
          '25 categorized patches, MIDI Pitch Bend & full MIDI CC mapping',
          'Verified native builds for macOS Universal, Windows x64 & Linux x64',
        ],
        primaryText: '⬇ Download VST3 / AU',
        primaryHref: '#descargas',
        secondaryText: '📖 Illustrated Manual',
        secondaryHref: './app.html?modal=manual&lang=en',
      },
      {
        tab: 'Virtual Synth (Web App)',
        shortName: 'Omnifón Virtual (Web)',
        badge: 'WEB AUDIO WORKLETS · WEB MIDI',
        title: 'Omnifón Virtual in Your Browser',
        desc: 'Play and patch the complete 14-module synthesizer immediately with zero installation. Every module runs at native audio rate inside its own dedicated AudioWorkletProcessor.',
        img: imgs.web,
        bullets: [
          'Instant full-screen modular studio right in your browser',
          'Draggable catenary patch cables with Dim & Unpatch modes',
          '5-octave collapsible keyboard, QWERTY keys & plug-and-play USB MIDI',
          'Bilingual ES / EN interface + built-in historical documentation',
        ],
        primaryText: '▶ Launch Virtual Synth',
        primaryHref: './app.html?lang=en',
        secondaryText: '🎛 Open Fig. IV.38',
        secondaryHref: './app.html?patch=fig-iv-38&lang=en',
      },
      {
        tab: 'VCV Rack 2 (12 Modules)',
        shortName: 'VCV Rack 2 · 12 Modules',
        badge: 'EURORACK · 16-VOICE POLYPHONIC',
        title: 'Complete 12-Module Eurorack Collection',
        desc: 'Unlocks Raúl Pavón’s 11 individual 1981 modules for cross-patching with the entire Eurorack ecosystem—plus the all-in-one semi-modular Omnifón 60 prototype voice.',
        img: imgs.vcv,
        bullets: [
          '16-channel polyphony across VCO, Filtro-V, Integrador & Envolvedor',
          'Filtro-O 10-band octave bank with 10 individual direct band outputs',
          '3×10 analog step matrix with 10 per-step reset jumper outputs',
          'Includes .vcvm vocal formants & full Fig. IV.38 .vcvs rack selection',
        ],
        primaryText: '⬇ Download .vcvplugin',
        primaryHref: '#descargas',
        secondaryText: '📐 VCV Architecture',
        secondaryHref: 'https://github.com/laurorobles/Omnifon/blob/main/docs/ROADMAP_VCV_CARDINAL.md',
      },
      {
        tab: 'DISTRHO Cardinal',
        shortName: 'Cardinal Dark Studio',
        badge: 'FOSS MIT · DARK STUDIO PANELS',
        title: 'Cardinal Dark Anodized Edition',
        desc: 'Built with 100% pure-vector NanoVG <path> panels (supporting both Light Brushed Aluminum and Dark Studio themes), strict C++11 portability, and zero external dependencies.',
        img: imgs.card,
        bullets: [
          'Automatic Light & Dark anodized panel switching in VCV & Cardinal',
          '100% self-contained deterministic DSP (zero network or OS calls)',
          'Open-source MIT license compatible with DISTRHO Cardinal',
          'Run modular patches inside any DAW via Cardinal VST3 / CLAP / LV2',
        ],
        primaryText: '📦 View vcv/ Source',
        primaryHref: 'https://github.com/laurorobles/Omnifon/tree/main/vcv',
        secondaryText: '⬇ Download Packages',
        secondaryHref: '#descargas',
      },
      {
        tab: 'M-VAVE FM-1 (Hardware)',
        shortName: 'M-VAVE FM-1 · Hardware',
        badge: 'POCKET SYNTH FIRMWARE · AC791N FPU · 24-BIT',
        title: 'M-VAVE FM-1 Pocket Hardware Edition',
        desc: 'Flash Raúl Pavón’s complete 14-module synthesizer onto the pocket M-VAVE FM-1 hardware synth (or play the exact firmware right in your browser). Engineered in native 32-bit float with green-phosphor CRT & Icofón (1976) Lissajous monitor, interactive Pin Matrix patchbay, and 1-click Chrome USB-MIDI installer.',
        img: imgs.fm1,
        bullets: [
          'All 14 modules & 25 factory patches (starting on 01 Fig. IV.38) in 44.1 kHz / 24-bit stereo + USB-C Audio',
          '9 hardware screens on the 240×240 TFT: CRT/Icofón X-Y, Dual VCOs, Filtro-O 10-band bank, 3×10 Sequencer & Pin Matrix',
          '27 velocity-sensitive keys, TRS & USB MIDI In/Out, MIDI Clock sync, and NOR Flash patch saving',
          '1-click Chrome / Edge Web MIDI USB flasher with automatic backup & safe rollback to M-VAVE stock firmware',
        ],
        primaryText: '▶ Live Emulator & Guide',
        primaryHref: '#fm1-hardware',
        secondaryText: '⚡ Direct USB Flasher',
        secondaryHref: '#fm1-installer-box',
      },
    ];
  }

  return [
    {
      tab: 'Plugin DAW (VST3 / AU)',
      shortName: 'VST3 · AU · Standalone',
      badge: 'C++20 · JUCE 8 · 0% WEBVIEW',
      title: 'Plugin Nativo de Estudio y Standalone',
      desc: 'Interfaz fotorrealista en nogal y aluminio cepillado programada en C++20 puro para carga instantánea y mínimo consumo de CPU en Ableton Live, Logic Pro, Reaper, Bitwig y FL Studio.',
      img: imgs.vst,
      bullets: [
        'VST3, Audio Unit (AU) y Standalone de 64 bits bajo Extasis Records',
        'Sincronización DAW Sync exacta (BPM + fase PPQ + Transport)',
        '25 parches categorizados, Pitch Bend y mapa completo de MIDI CC',
        'Compilaciones verificadas para macOS Universal, Windows x64 y Linux x64',
      ],
      primaryText: '⬇ Descargar VST3 / AU',
      primaryHref: '#descargas',
      secondaryText: '📖 Manual Ilustrado',
      secondaryHref: './app.html?modal=manual&lang=es',
    },
    {
      tab: 'Versión Virtual (Web App)',
      shortName: 'Omnifón Virtual (Web)',
      badge: 'WEB AUDIO WORKLETS · WEB MIDI',
      title: 'Omnifón Virtual Directo en el Navegador',
      desc: 'Toca y cablea los 14 módulos al instante sin instalar nada. Cada módulo procesa audio muestra a muestra dentro de su propio hilo AudioWorkletProcessor.',
      img: imgs.web,
      bullets: [
        'Estudio modular a pantalla completa listo en un clic',
        'Cables virtuales con caída catenaria, Atenuar cables y Sin cables',
        'Teclado plegable de 5 octavas, teclas QWERTY y controladores USB MIDI',
        'Interfaz bilingüe ES / EN con láminas históricas integradas',
      ],
      primaryText: '▶ Abrir Versión Virtual',
      primaryHref: './app.html?lang=es',
      secondaryText: '🎛 Abrir con Fig. IV.38',
      secondaryHref: './app.html?patch=fig-iv-38&lang=es',
    },
    {
      tab: 'VCV Rack 2 (12 Módulos)',
      shortName: 'VCV Rack 2 · 12 Módulos',
      badge: 'EURORACK · POLIFONÍA 16 VOCES',
      title: 'Colección Modular Eurorack de 12 Módulos',
      desc: 'Libera los 11 módulos individuales de 1981 para cruzarlos con todo tu ecosistema Eurorack, más el módulo compacto todo-en-uno Omnifón 60 (voz del prototipo de 1960–64).',
      img: imgs.vcv,
      bullets: [
        'Polifonía de 16 canales en Oscilador, Filtro-V, Integrador y Envolvedor',
        'Banco Filtro-O de 10 octavas con 10 salidas individuales por banda',
        'Matriz 3×10 con 10 salidas de pulso por paso puenteables a reinicio',
        'Incluye formantes vocales .vcvm y selección completa Fig. IV.38 (.vcvs)',
      ],
      primaryText: '⬇ Descargar .vcvplugin',
      primaryHref: '#descargas',
      secondaryText: '📐 Arquitectura VCV',
      secondaryHref: 'https://github.com/laurorobles/Omnifon/blob/main/docs/ROADMAP_VCV_CARDINAL.md',
    },
    {
      tab: 'DISTRHO Cardinal',
      shortName: 'Cardinal Estudio Oscuro',
      badge: 'FOSS MIT · PANELES OSCUROS',
      title: 'Edición Estudio Oscuro para Cardinal',
      desc: 'Diseñado con paneles vectoriales puros en curvas <path> para NanoVG (con soporte nativo de paneles claros y oscuros), C++11 estricto y cero dependencias externas.',
      img: imgs.card,
      bullets: [
        'Cambio automático entre aluminio claro y anodizado oscuro de estudio',
        'Motor DSP 100% determinista sin llamadas de red ni bloqueos',
        'Licencia abierta MIT compatible con el ecosistema DISTRHO Cardinal',
        'Ejecuta parches modulares dentro de tu DAW con Cardinal VST3 / CLAP',
      ],
      primaryText: '📦 Ver Código vcv/',
      primaryHref: 'https://github.com/laurorobles/Omnifon/tree/main/vcv',
      secondaryText: '⬇ Ver Descargas',
      secondaryHref: '#descargas',
    },
    {
      tab: 'M-VAVE FM-1 (Hardware)',
      shortName: 'M-VAVE FM-1 · Hardware',
      badge: 'FIRMWARE PORTÁTIL · AC791N FPU · 24-BIT',
      title: 'Edición Hardware Portátil para M-VAVE FM-1',
      desc: 'Instala los 14 módulos completos del Omnifón de Raúl Pavón en el sintetizador portátil M-VAVE FM-1 (o prueba el firmware exacto aquí mismo en el emulador WebAssembly). Programado en coma flotante nativa con monitor CRT / Lissajous X-Y (Icofón, 1976), matriz de alambrado interactiva e instalador USB-MIDI de 1 clic.',
      img: imgs.fm1,
      bullets: [
        'Los 14 módulos y 25 parches de fábrica (iniciando en 01 Fig. IV.38) a 44.1 kHz / 24-bit estéreo + Audio USB-C',
        '9 pantallas de hardware en 240×240 px: CRT/Icofón X-Y, Osciladores, Filtro-O de 10 octavas, Secuenciador 3×10 y Matriz',
        'Teclado capacitivo de 27 teclas con velocidad, TRS/USB MIDI, MIDI Clock y guardado en memoria Flash',
        'Instalador Web USB-MIDI en 1 clic desde Chrome/Edge con respaldo y retorno seguro al firmware original M-VAVE',
      ],
      primaryText: '▶ Emulador y Manual en Vivo',
      primaryHref: '#fm1-hardware',
      secondaryText: '⚡ Flashear por USB',
      secondaryHref: '#fm1-installer-box',
    },
  ];
}

function getDemos(l: Lang): AudioDemoItem[] {
  if (l === 'en') {
    return [
      { id: 'fig-iv-38', cat: 'Historical · 1981 Book', name: '01 · Fig. IV.38', desc: 'Pavón’s dual-voice 5-step ring-modulated octave sequence + stepped bandpass pink noise.', mode: 'fig38' },
      { id: 'prototipo-60s', cat: 'Historical · c. 1960–64', name: '09 · Prototipo 60s', desc: 'Dry subtractive laboratory pulse wave with snappy trapezoidal filter sweep.', mode: 'proto60' },
      { id: 'estudio-cnm-1970', cat: 'Historical · CNM Lab', name: '10 · CNM Studio 70', desc: 'Detuned dual VCOs into four-quadrant ring modulation and warm studio space.', mode: 'cnm70' },
      { id: 'organo-octavas', cat: 'Spectral Bank · Keys', name: '13 · Octave Organ', desc: 'Harmonic chord sculpted across the 10 fixed octave bands of Filtro-O.', mode: 'organ' },
      { id: 'gamelan-anular', cat: 'Metallophone · 5 Steps', name: '19 · Ring Gamelan', desc: 'Inharmonic metallic chimes generated by carrier/modulator multiplication.', mode: 'gamelan' },
      { id: 'caos-fm', cat: 'Generative · Cross-FM', name: '25 · FM Chaos', desc: 'Half-wave rectified FM cross-modulation driven by smooth Aleator voltage drift.', mode: 'chaos' },
    ];
  }
  return [
    { id: 'fig-iv-38', cat: 'Histórico · Libro 1981', name: '01 · Fig. IV.38', desc: 'Secuencia original de 5 pasos en modulación anular por octavas + ruido rosa filtrado.', mode: 'fig38' },
    { id: 'prototipo-60s', cat: 'Histórico · c. 1960–64', name: '09 · Prototipo 60s', desc: 'Voz sustractiva seca de laboratorio con onda rectangular y barrido trapezoidal.', mode: 'proto60' },
    { id: 'estudio-cnm-1970', cat: 'Histórico · Lab CNM', name: '10 · Estudio CNM 70', desc: 'Doble oscilador desafinado en anillo con reverberación del estudio de 1970.', mode: 'cnm70' },
    { id: 'organo-octavas', cat: 'Banco Espectral · Teclado', name: '13 · Órgano Octavas', desc: 'Timbre armónico esculpido por las 10 bandas fijas del banco Filtro-O.', mode: 'organ' },
    { id: 'gamelan-anular', cat: 'Metalofonía · 5 Pasos', name: '19 · Gamelán Anular', desc: 'Campanas inarmónicas en ciclo de 5 tiempos mediante multiplicación anular.', mode: 'gamelan' },
    { id: 'caos-fm', cat: 'Generativo · FM Cruzada', name: '25 · Caos FM', desc: 'Modulación cruzada rectificada (rec.) gobernada por deriva suave del Aleator.', mode: 'chaos' },
  ];
}

// ── Lightweight Real-Time Web Audio Demo Previewer + Live CRT Scope
let audioCtx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let stopCurrentDemo: (() => void) | null = null;
let rafId = 0;

function stopDemo(): void {
  if (stopCurrentDemo) {
    stopCurrentDemo();
    stopCurrentDemo = null;
  }
  playingId = null;
  document.querySelectorAll<HTMLElement>('[data-demo-card]').forEach((card) => {
    const isPlaying = card.dataset.demoCard === playingId;
    card.classList.toggle('playing', isPlaying);
    const btn = card.querySelector<HTMLButtonElement>('[data-play-demo]');
    if (btn) btn.textContent = lang === 'en' ? '▶ Audition' : '▶ Escuchar';
  });
  const st = document.getElementById('scope-patch-name');
  if (st) st.textContent = lang === 'en' ? 'Ready · Click a patch below' : 'Listo · Elige un parche abajo';
}

function startScopeLoop(): void {
  cancelAnimationFrame(rafId);
  const draw = () => {
    const canvas = document.getElementById('lp-demo-scope') as HTMLCanvasElement | null;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        ctx.stroke();

        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (analyser && playingId) {
          const buf = new Float32Array(analyser.fftSize);
          analyser.getFloatTimeDomainData(buf);
          for (let i = 0; i < w; i++) {
            const idx = Math.floor((i / w) * buf.length);
            const y = (0.5 - buf[idx] * 0.42) * h;
            if (i === 0) ctx.moveTo(i, y);
            else ctx.lineTo(i, y);
          }
        } else {
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
        }
        ctx.stroke();
      }
    }
    rafId = requestAnimationFrame(draw);
  };
  draw();
}

function playDemo(item: AudioDemoItem): void {
  if (playingId === item.id) {
    stopDemo();
    return;
  }
  stopDemo();
  if (!audioCtx) {
    audioCtx = new AudioContext();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    analyser.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  const ctx = audioCtx;
  const dest = analyser!;

  const master = ctx.createGain();
  master.gain.value = 0.24;
  master.connect(dest);

  let timer = 0;
  const nodes: AudioNode[] = [master];

  if (item.mode === 'fig38' || item.mode === 'gamelan') {
    const notes = item.mode === 'fig38' ? [196, 293.66, 349.23, 233.08, 392] : [293.66, 329.63, 440, 493.88, 587.33];
    const carrierHz = item.mode === 'fig38' ? 293.66 : 711;
    let step = 0;
    const tick = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const car = ctx.createOscillator();
      const ring = ctx.createGain();
      const env = ctx.createGain();
      const bp = ctx.createBiquadFilter();
      osc.type = item.mode === 'fig38' ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      car.type = 'sine';
      car.frequency.setValueAtTime(carrierHz, now);
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520 + (step % 5) * 260, now);
      bp.Q.value = 3.2;

      ring.gain.value = 0;
      car.connect(ring.gain);
      osc.connect(ring);
      ring.connect(bp);
      bp.connect(env);
      env.connect(master);

      const dur = item.mode === 'fig38' ? 0.22 : 0.45;
      env.gain.setValueAtTime(0.001, now);
      env.gain.exponentialRampToValueAtTime(0.9, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.start(now);
      car.start(now);
      osc.stop(now + dur + 0.02);
      car.stop(now + dur + 0.02);
      step++;
    };
    tick();
    timer = window.setInterval(tick, item.mode === 'fig38' ? 230 : 330);
  } else if (item.mode === 'proto60' || item.mode === 'cnm70') {
    const notes = item.mode === 'proto60' ? [130.81, 196, 261.63, 220, 174.61, 196] : [220, 277.18, 329.63, 440];
    let step = 0;
    const tick = () => {
      const now = ctx.currentTime;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      const vcf = ctx.createBiquadFilter();
      const env = ctx.createGain();
      const f = notes[step % notes.length];
      o1.type = item.mode === 'proto60' ? 'square' : 'sawtooth';
      o1.frequency.setValueAtTime(f, now);
      o2.type = 'triangle';
      o2.frequency.setValueAtTime(item.mode === 'proto60' ? f * 1.001 : f * 1.498, now);

      vcf.type = 'lowpass';
      vcf.Q.value = 5.5;
      vcf.frequency.setValueAtTime(220, now);
      vcf.frequency.exponentialRampToValueAtTime(2400, now + 0.08);
      vcf.frequency.exponentialRampToValueAtTime(340, now + 0.42);

      env.gain.setValueAtTime(0.001, now);
      env.gain.exponentialRampToValueAtTime(0.7, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

      o1.connect(vcf);
      if (item.mode === 'cnm70') o2.connect(vcf);
      vcf.connect(env);
      env.connect(master);

      o1.start(now);
      o2.start(now);
      o1.stop(now + 0.46);
      o2.stop(now + 0.46);
      step++;
    };
    tick();
    timer = window.setInterval(tick, item.mode === 'proto60' ? 320 : 480);
  } else if (item.mode === 'organ') {
    const freqs = [130.81, 196, 261.63, 329.63, 392, 523.25];
    const now = ctx.currentTime;
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5.4;
    lfoGain.gain.value = 2.5;
    lfo.connect(lfoGain);
    lfo.start(now);
    nodes.push(lfo, lfoGain);

    freqs.forEach((f, idx) => {
      const o = ctx.createOscillator();
      const bp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = 'square';
      o.frequency.value = f;
      lfoGain.connect(o.frequency);
      bp.type = 'bandpass';
      bp.frequency.value = f * 2;
      bp.Q.value = 2.2;
      g.gain.value = 0.22 / (1 + idx * 0.25);
      o.connect(bp);
      bp.connect(g);
      g.connect(master);
      o.start(now);
      nodes.push(o, bp, g);
    });
  } else {
    const now = ctx.currentTime;
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const car = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const bp = ctx.createBiquadFilter();

    lfo.type = 'sine';
    lfo.frequency.value = 0.7;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);

    mod.type = 'sawtooth';
    mod.frequency.value = 68;
    lfoGain.connect(mod.frequency);
    modGain.gain.value = 260;
    mod.connect(modGain);

    car.type = 'sine';
    car.frequency.value = 185;
    modGain.connect(car.frequency);

    bp.type = 'lowpass';
    bp.frequency.value = 1650;
    bp.Q.value = 6;
    car.connect(bp);
    bp.connect(master);

    lfo.start(now);
    mod.start(now);
    car.start(now);
    nodes.push(lfo, lfoGain, mod, modGain, car, bp);
  }

  const autoStop = window.setTimeout(() => {
    if (playingId === item.id) stopDemo();
  }, 6500);

  stopCurrentDemo = () => {
    clearInterval(timer);
    clearTimeout(autoStop);
    nodes.forEach((n) => {
      try {
        if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') (n as OscillatorNode).stop();
        n.disconnect();
      } catch {
        // ignore
      }
    });
  };

  playingId = item.id;
  document.querySelectorAll<HTMLElement>('[data-demo-card]').forEach((card) => {
    const active = card.dataset.demoCard === playingId;
    card.classList.toggle('playing', active);
    const btn = card.querySelector<HTMLButtonElement>('[data-play-demo]');
    if (btn) btn.textContent = active ? (lang === 'en' ? '■ Stop' : '■ Detener') : (lang === 'en' ? '▶ Audition' : '▶ Escuchar');
  });
  const st = document.getElementById('scope-patch-name');
  if (st) st.textContent = item.name;
}

function openZoom(src: string, title: string): void {
  const dlg = document.getElementById('lp-lightbox') as HTMLDialogElement | null;
  if (!dlg) return;
  dlg.innerHTML = `
    <div class="lb-head">
      <span>${title}</span>
      <button type="button" class="lb-close" data-lb-close aria-label="Close">✕</button>
    </div>
    <div class="lb-body">
      <img src="${src}" alt="${title}" />
    </div>
  `;
  dlg.querySelector('[data-lb-close]')?.addEventListener('click', () => dlg.close());
  dlg.onclick = (e) => {
    if (e.target === dlg) dlg.close();
  };
  dlg.showModal();
}

function bindZoomTargets(scope: ParentNode): void {
  scope.querySelectorAll<HTMLElement>('[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openZoom(el.dataset.zoom!, el.dataset.zoomTitle || '');
    });
  });
}

function renderEditionViewer(): void {
  const container = document.getElementById('edition-viewer-mount');
  if (!container) return;
  const list = getEditions(lang);
  const ed = list[activeEdition] ?? list[0];
  container.innerHTML = `
    <div class="edition-viewer">
      <div class="edition-screen" data-zoom="${ed.img}" data-zoom-title="${ed.title}">
        <img src="${ed.img}" alt="${ed.title}" />
        <span class="edition-zoom-pill">🔍 ${lang === 'en' ? 'Click to enlarge' : 'Clic para ampliar'}</span>
      </div>
      <div class="edition-info">
        <span class="edition-badge">${ed.badge}</span>
        <h3>${ed.title}</h3>
        <p>${ed.desc}</p>
        <ul class="edition-bullets">
          ${ed.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <div class="edition-actions">
          <a href="${ed.primaryHref}" class="btn btn-amber">${ed.primaryText}</a>
          <a href="${ed.secondaryHref}" class="btn btn-glass">${ed.secondaryText}</a>
        </div>
      </div>
    </div>
  `;
  bindZoomTargets(container);
}

function renderResearchChapter(): void {
  const mount = document.getElementById('research-chapter-mount');
  if (!mount) return;
  const tabs = getResearchConsultationTabs(lang, BASE);
  const cur = tabs[activeResearchTab] ?? tabs[0];
  mount.innerHTML = `
    <article class="res-chapter-card">
      <header class="res-chapter-head">
        <span class="res-chapter-kicker">${cur.kicker}</span>
        <h3>${cur.title}</h3>
        <p class="res-chapter-lead">${cur.lead}</p>
      </header>
      <div class="res-chapter-body">
        ${cur.html}
      </div>
    </article>
  `;
  bindZoomTargets(mount);
}

function renderLanding(): void {
  document.documentElement.lang = lang;
  const root = document.getElementById('landing-root')!;
  const isEn = lang === 'en';
  const editions = getEditions(lang);
  const demos = getDemos(lang);
  const archivePhotos = getArchivePhotos(lang, BASE);
  const resSummary = getResearchSummary(lang);
  const resTabs = getResearchConsultationTabs(lang, BASE);
  const fm1Guide = getFm1GuideSteps(lang);
  const curFm1Step = fm1Guide[activeFm1Guide] ?? fm1Guide[0];
  const author = getAuthorBio(lang, BASE);
  const vstHeroImg = `${BASE}screenshots/omnifon-vst-screenshot.png`;
  const appUrl = `./app.html?lang=${lang}`;
  const annexUrl = `./investigacion.html?lang=${lang}`;

  const bands = [
    ['25', 72], ['50', 48], ['100', 78], ['200', 44], ['400', 84],
    ['800', 68], ['1.6k', 50], ['3.2k', 56], ['6.5k', 38], ['13k', 30],
  ] as const;

  root.innerHTML = `
    <header class="lp-header">
      <nav class="lp-nav">
        <a href="#inicio" class="lp-brand">
          <span class="lp-logo-mark" aria-hidden="true"></span>
          <span class="lp-wordmark">OMNIFÓN</span>
          <span class="lp-ver-tag">v2.1</span>
        </a>

        <div class="lp-links">
          <a href="#ediciones">${isEn ? 'Screenshots' : 'Ediciones'}</a>
          <a href="#sonido">${isEn ? 'Sound' : 'Sonido'}</a>
          <a href="#fm1-hardware">FM-1 Hardware</a>
          <a href="#archivo">${isEn ? 'Archive' : 'Archivo'}</a>
          <a href="#investigacion">${isEn ? 'Research' : 'Investigación'}</a>
          <a href="#descargas">${isEn ? 'Downloads' : 'Descargas'}</a>
          <a href="#creditos">${isEn ? 'About & Contact' : 'Créditos'}</a>
        </div>

        <div class="lp-actions">
          <div class="lp-lang" role="group" aria-label="Language">
            <button type="button" data-set-lang="es" class="${!isEn ? 'active' : ''}">ES</button>
            <button type="button" data-set-lang="en" class="${isEn ? 'active' : ''}">EN</button>
          </div>
          <a href="${appUrl}" class="btn btn-sm btn-glass">▶ ${isEn ? 'Virtual Synth' : 'Versión Virtual'}</a>
          <a href="#descargas" class="btn btn-sm btn-amber">⬇ ${isEn ? 'Download' : 'Descargar'}</a>
        </div>
      </nav>
    </header>

    <!-- 1. HERO PRESENTATION + DIRECT LINKS TO VIRTUAL & NATIVE VERSIONS -->
    <section id="inicio" class="lp-hero">
      <div class="lp-container">
        <div class="hero-eyebrow">
          <span class="pulse-dot green"></span>
          <span>${isEn ? 'Raúl Pavón Sarrelangue (c. 1960–1981) · Free & Open Source Heritage Instrument' : 'Raúl Pavón Sarrelangue (c. 1960–1981) · Patrimonio Sonoro Libre y Código Abierto'}</span>
        </div>

        <h1 class="hero-h1">
          ${isEn
            ? 'Mexico’s first analog synthesizer.<br />Reborn for the modern studio.'
            : 'El primer sintetizador analógico mexicano.<br />Renacido para el estudio moderno.'}
        </h1>

        <p class="hero-intro">
          ${isEn
            ? 'Conceived between 1960 and 1981 by Mexican electrical engineer and composer <strong>Raúl Pavón Sarrelangue</strong>, <strong>Omnifón</strong> brings all 14 documented voltage-controlled modules—including its signature 10-band octave filter bank and 3×10 step sequencer—to your browser, DAW, and Eurorack setup.'
            : 'Concebido entre 1960 y 1981 por el ingeniero electricista y compositor <strong>Raúl Pavón Sarrelangue</strong>, <strong>Omnifón</strong> lleva sus 14 módulos originales controlados por voltaje —incluyendo su singular banco espectral de 10 octavas y su secuenciador de 3×10 pasos— directo a tu navegador, tu DAW y tu rack modular.'}
        </p>

        <div class="hero-cta-row">
          <a href="${appUrl}" class="btn btn-amber">
            <span>▶</span>
            <span>${isEn ? 'Launch Virtual Synth (Web)' : 'Abrir Versión Virtual (Web)'}</span>
          </a>
          <a href="#descargas" class="btn btn-light">
            <span>⬇</span>
            <span>${isEn ? 'Download VST3 / AU / Standalone' : 'Descargar VST3 / AU / Standalone'}</span>
          </a>
          <a href="#descargas" class="btn btn-glass">
            <span>⬇</span>
            <span>${isEn ? 'VCV Rack 2 & Cardinal (12 Modules)' : 'VCV Rack 2 y Cardinal (12 Módulos)'}</span>
          </a>
          <a href="#fm1-hardware" class="btn btn-glass">
            <span>🎹</span>
            <span>${isEn ? 'M-VAVE FM-1 Emulator & USB Flasher' : 'Hardware M-VAVE FM-1 · Emulador y USB'}</span>
          </a>
        </div>

        <div class="hero-quick-formats" aria-label="Direct platform links">
          <span>${isEn ? 'Immediate access:' : 'Acceso directo:'}</span>
          <a href="${appUrl}">🌐 ${isEn ? 'Virtual Web App' : 'Omnifón Virtual Web'}</a>
          <a href="${REL}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip">🍎 macOS VST3 · AU · App</a>
          <a href="${REL}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip">🪟 Windows VST3 · Exe</a>
          <a href="${REL}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip">🐧 Linux VST3 · App</a>
          <a href="#descargas">🎛 VCV Rack 2 &amp; Cardinal</a>
          <a href="#fm1-hardware">⚡ ${isEn ? 'M-VAVE FM-1 Emulator & Flasher' : 'M-VAVE FM-1 Emulador + USB'}</a>
          <a href="#investigacion">📚 ${isEn ? 'Research & History' : 'Investigación Completa'}</a>
        </div>

        <div class="hero-product-stage">
          <img
            src="${vstHeroImg}"
            alt="Omnifón Native Audio Plugin (VST3 / AU / Standalone)"
            data-zoom="${vstHeroImg}"
            data-zoom-title="${isEn ? 'Omnifón v2.1 · Native C++20 / JUCE 8 Studio Plugin (VST3 / AU / Standalone)' : 'Omnifón v2.1 · Plugin Nativo de Estudio en C++20 / JUCE 8 (VST3 / AU / Standalone)'}"
          />
          <div class="hero-stage-bar">
            <span>${isEn ? 'Omnifón v2.1 · Photorealistic Native C++20 / JUCE 8 Interface (Default Patch #1: Fig. IV.38)' : 'Omnifón v2.1 · Interfaz Fotorrealista Nativa en C++20 / JUCE 8 (Parche #1: Fig. IV.38)'}</span>
            <div class="format-chips">
              <span class="format-chip">VST3</span>
              <span class="format-chip">AU</span>
              <span class="format-chip">Standalone</span>
              <span class="format-chip">VCV Rack 2</span>
              <span class="format-chip">Cardinal</span>
              <span class="format-chip">M-VAVE FM-1</span>
              <span class="format-chip">Web Audio</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. SCREENSHOTS & INTERACTIVE 4-EDITION SHOWCASE -->
    <section id="ediciones" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'Screenshots & Editions · Unified DSP Core' : 'Capturas y Ediciones · Motor DSP Unificado'}</p>
          <h2 class="sec-title">${isEn ? 'Five Editions. From Browser & DAW to Pocket Hardware.' : 'Cinco Ediciones. Del Navegador y el DAW al Hardware Portátil.'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Explore official screenshots and specifications across the native DAW plugin, the zero-install Web Audio instrument, the 12-module Eurorack suites for VCV Rack 2 & Cardinal, and the custom hardware firmware for the M-VAVE FM-1.'
              : 'Explora las capturas oficiales y especificaciones del plugin nativo para DAW, la versión virtual en navegador, la colección de 12 módulos Eurorack para VCV Rack 2 y Cardinal, y el firmware para el sintetizador físico M-VAVE FM-1.'}
          </p>
        </div>

        <div class="edition-tabs" role="tablist">
          ${editions
            .map(
              (ed, idx) => `
            <button type="button" role="tab" aria-selected="${idx === activeEdition}" class="edition-tab ${idx === activeEdition ? 'active' : ''}" data-ed-tab="${idx}">
              ${ed.tab}
            </button>`,
            )
            .join('')}
        </div>

        <div id="edition-viewer-mount"></div>

        <!-- 4-Screenshot Filmstrip Overview -->
        <div class="screenshot-strip">
          ${editions
            .map(
              (ed, idx) => `
            <figure class="shot-thumb ${idx === activeEdition ? 'selected' : ''}" data-select-ed="${idx}">
              <img src="${ed.img}" alt="${ed.shortName}" loading="lazy" />
              <figcaption>
                <strong>${ed.shortName}</strong>
                <span>${isEn ? 'Select / View' : 'Ver edición'}</span>
              </figcaption>
            </figure>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 3. LIVE SOUND AUDITION & DSP HIGHLIGHTS -->
    <section id="sonido" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? '25 Factory Patches · Live Web Audio Audition' : '25 Parches de Fábrica · Audición en Vivo'}</p>
          <h2 class="sec-title">${isEn ? 'Hear the Laboratory Character' : 'Escucha su Carácter de Laboratorio'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Audition six historical and experimental patches synthesized live right here, or open any patch directly inside Omnifón Virtual to re-patch its cables.'
              : 'Escucha seis parches históricos y experimentales sintetizados en tiempo real aquí mismo, o ábrelos directo en Omnifón Virtual para modificar su alambrado.'}
          </p>
        </div>

        <div class="scope-banner">
          <div class="scope-status">
            <span id="scope-patch-name">${isEn ? 'Ready · Click a patch below' : 'Listo · Elige un parche abajo'}</span>
            <small>CRT PHOSPHOR MONITOR · 48 kHz</small>
          </div>
          <canvas id="lp-demo-scope" width="460" height="46"></canvas>
        </div>

        <div class="audio-cards-grid">
          ${demos
            .map(
              (d) => `
            <article class="audio-card" data-demo-card="${d.id}">
              <div class="audio-card-top">
                <span class="audio-cat">${d.cat}</span>
              </div>
              <h4>${d.name}</h4>
              <p>${d.desc}</p>
              <div class="audio-card-btns">
                <button type="button" class="play-demo-btn" data-play-demo="${d.id}">
                  ▶ ${isEn ? 'Audition' : 'Escuchar'}
                </button>
                <a class="open-patch-link" href="./app.html?patch=${d.id}&lang=${lang}">
                  ${isEn ? 'Open in Virtual Synth ↗' : 'Abrir en Virtual ↗'}
                </a>
              </div>
            </article>`,
            )
            .join('')}
        </div>

        <div class="bento-grid" style="margin-top: 34px;">
          <div class="bento-card wide">
            <span class="bento-icon">01 · FILTRO-O SPECTRAL BANK</span>
            <h3>${isEn ? '10-Band Fixed Octave Filter Bank (25 Hz – 13 kHz)' : 'Banco Espectral Fijo de 10 Octavas (25 Hz – 13 kHz)'}</h3>
            <p>
              ${isEn
                ? 'Inspired by Pavón’s acoustic research with Danish Brüel & Kjær analyzers, Filtro-O splits any signal into 10 resonant octave bands with individual direct taps, spectral Corte tilt, and master Suma—ideal for vocal formants and harmonic timbre sculpting.'
                : 'Inspirado en los analizadores acústicos daneses Brüel & Kjær empleados por Pavón, el Filtro-O divide la señal en 10 bandas de octava con salidas individuales directas, inclinación espectral Corte y mezcla Suma—ideal para formantes vocales y escultura armónica.'}
            </p>
            <div class="filtroo-bars" aria-hidden="true">
              ${bands
                .map(
                  ([hz, pct]) => `
                <div class="fo-col">
                  <div class="fo-bar" style="height:${pct}%"></div>
                  <span>${hz}</span>
                </div>`,
                )
                .join('')}
            </div>
          </div>

          <div class="bento-card">
            <span class="bento-icon">02 · DUAL VCOs &amp; 3×10 SEQUENCER</span>
            <h3>${isEn ? '5 Hz–20 kHz Purity & Polymetric Cycles' : 'Pureza 5 Hz–20 kHz y Ciclos Polimétricos'}</h3>
            <p>
              ${isEn
                ? 'Nearly 11 continuous octaves with simultaneous Sine, Triangle, Ramp & PWM Pulse outputs, Direct/Rectified FM, and a 3×10 analog sequencer whose per-step pulse jacks patch back to reinicio for N-step loops.'
                : 'Casi 11 octavas continuas con 4 ondas simultáneas, FM Directa o Rectificada (dir./rec.) y matriz analógica 3×10 cuyos pulsos individuales por etapa permiten puentear a reinicio para ciclos de N pasos.'}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3B. M-VAVE FM-1 INTERACTIVE EMULATOR, LIVE HARDWARE MANUAL & DIRECT WEB USB FLASHER -->
    <section id="fm1-hardware" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'M-VAVE FM-1 Hardware Edition · Live WASM Emulator & Web MIDI Flasher' : 'Edición Hardware M-VAVE FM-1 · Emulador Interactivo y Flasheador USB'}</p>
          <h2 class="sec-title">${isEn ? 'Pocket Omnifón: Interactive Manual & Direct Browser Installer' : 'Omnifón de Bolsillo: Manual Interactivo e Instalador Directo'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Play the exact JieLi AC791N firmware live right below—click any of the 9 hardware module cards to jump directly to that screen on the FM-1 and learn its controls, or plug your M-VAVE FM-1 via USB-C and flash it right from this page.'
              : 'Prueba aquí mismo el firmware exacto del M-VAVE FM-1: haz clic en cualquiera de las 9 pantallas del manual interactivo para activarla en vivo sobre el instrumento, o conecta tu FM-1 por USB-C e instálalo directamente desde el navegador.'}
          </p>
        </div>

        <!-- Part A: Embedded Live FM-1 Emulator + Interactive 9-Screen Hardware Manual -->
        <div class="fm1-workbench">
          <div class="fm1-emu-col">
            <div class="fm1-frame-bar">
              <div class="fm1-frame-title">
                <span class="pulse-dot green"></span>
                <strong>OMNIFÓN FM-1 · WASM 44.1 kHz</strong>
                <small>${isEn ? '27 Keys · 8 Encoders · 240×240 CRT' : '27 Teclas · 8 Perillas · CRT 240×240'}</small>
              </div>
              <div class="fm1-quick-bar">
                <button type="button" class="fm1-mini-btn" data-fm1-preset="-1" title="${isEn ? 'Previous Patch' : 'Parche anterior'}">◀ ${isEn ? 'Patch' : 'Parche'}</button>
                <button type="button" class="fm1-mini-btn" data-fm1-preset="1" title="${isEn ? 'Next Patch' : 'Siguiente parche'}">${isEn ? 'Patch' : 'Parche'} ▶</button>
                <button type="button" class="fm1-mini-btn" data-fm1-btn="PLAY" title="PLAY / STOP">⏯ PLAY</button>
                <a href="./fm1/emu/?lang=${lang}" target="_blank" rel="noopener noreferrer" class="fm1-mini-btn link">↗ ${isEn ? 'Full Screen' : 'Pantalla Completa'}</a>
              </div>
            </div>
            <iframe
              id="lp-fm1-emu-frame"
              class="fm1-emu-iframe"
              src="./fm1/emu/?embed=1&lang=${lang}"
              title="${isEn ? 'Omnifón M-VAVE FM-1 Live Hardware Emulator' : 'Emulador Interactivo Hardware Omnifón M-VAVE FM-1'}"
              loading="lazy"
            ></iframe>
          </div>

          <aside class="fm1-manual-col" aria-label="${isEn ? 'Interactive FM-1 Hardware Guide' : 'Manual Interactivo de Hardware FM-1'}">
            <div class="fm1-manual-head">
              <span class="edition-badge">${isEn ? 'INTERACTIVE HARDWARE GUIDE · 9 PAGES' : 'MANUAL INTERACTIVO EN VIVO · 9 PANTALLAS'}</span>
              <h3>${isEn ? 'Click a Module Button to Inspect It Live' : 'Explora Cada Módulo en Tiempo Real'}</h3>
              <p>${isEn
                ? 'Selecting any module below powers on the emulator and switches the FM-1’s 240×240 screen and 4 bottom bakelite knobs automatically.'
                : 'Al elegir cualquier botón abajo, el emulador se enciende y cambia automáticamente la pantalla 240×240 del FM-1 y sus 4 perillas inferiores.'}</p>
            </div>

            <div class="fm1-guide-pills" role="tablist">
              ${fm1Guide
                .map(
                  (g, idx) => `
                <button type="button" role="tab" aria-selected="${idx === activeFm1Guide}" class="fm1-guide-pill ${idx === activeFm1Guide ? 'active' : ''}" data-fm1-guide="${idx}" data-fm1-target-btn="${g.btn}">
                  <span class="pill-code">${g.code}</span>
                  <span class="pill-btn">${g.btn}</span>
                </button>`,
                )
                .join('')}
            </div>

            <div class="fm1-guide-detail" id="fm1-guide-detail">
              <h4>${curFm1Step.name}</h4>
              <div class="fm1-knobs-tag">${curFm1Step.knobs}</div>
              <p>${curFm1Step.tip}</p>
            </div>

            <div class="fm1-global-cheatsheet">
              <div><strong>PRESETS:</strong> ${isEn ? '25 Factory Patches (01 Fig. IV.38 → 25 Caos FM)' : '25 Parches de fábrica (01 Fig. IV.38 → 25 Caos FM)'}</div>
              <div><strong>REC:</strong> ${isEn ? 'Icofón X-Y / Rectified FM / LFO Cycle / Connect Pin' : 'Icofón X-Y / FM Rectificada / Auto-ciclo / Conectar Pin'}</div>
              <div><strong>SAVE:</strong> ${isEn ? 'Tap = Save to Flash · Hold 1.2s = Reset Patch' : 'Toque = Guardar en Flash · 1.2 s = Reiniciar Parche'}</div>
            </div>

            <div class="fm1-manual-links">
              <a href="./fm1/manual/" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass">📖 ${isEn ? 'Full Hardware Manual' : 'Manual Completo FM-1'}</a>
              <a href="${REL}/Omnifon-FM1-v2.1.0.fwsc" class="btn btn-sm btn-glass">⬇ Omnifon-FM1-v2.1.0.fwsc</a>
            </div>
          </aside>
        </div>

        <!-- Part B: Direct Browser-to-FM-1 USB Web MIDI Installer -->
        <div id="fm1-installer-box" class="fm1-flasher-dock">
          <div class="fm1-flasher-copy">
            <span class="edition-badge">${isEn ? 'DIRECT WEB MIDI USB-C FLASHER · CHROME & EDGE' : 'INSTALADOR DIRECTO USB-C WEB MIDI · CHROME Y EDGE'}</span>
            <h3>${isEn ? 'Flash Directly from Your Browser to the M-VAVE FM-1' : 'Instálalo Directo del Navegador a tu M-VAVE FM-1'}</h3>
            <p>
              ${isEn
                ? 'No command-line tools, drivers, or external programmers needed. Built on the verified felucca-bsp OTA loader with integrity checks and 1-click restoration back to M-VAVE’s stock firmware whenever you wish.'
                : 'Sin consola, drivers adicionales ni programadores externos. Construido sobre el cargador verificado felucca-bsp con validación CRC y retorno seguro en 1 clic al firmware original de fábrica de M-VAVE cuando quieras.'}
            </p>
            <ol class="fm1-flash-steps">
              <li>${isEn ? 'Switch on your <strong>M-VAVE FM-1</strong> and connect it directly via a USB-C data cable.' : 'Enciende tu <strong>M-VAVE FM-1</strong> y conéctalo por USB-C (cable de datos) a tu computadora.'}</li>
              <li>${isEn ? 'In the installer panel on the right (in <strong>Chrome</strong> or <strong>Edge</strong>), click <strong>Install Omnifón FM-1</strong> and allow MIDI (SysEx).' : 'En el panel derecho (usando <strong>Chrome</strong> o <strong>Edge</strong>), pulsa <strong>Instalar Omnifón FM-1</strong> y acepta el permiso MIDI (SysEx).'}</li>
              <li>${isEn ? 'Wait ~60 seconds until the progress bar reaches 100%—your FM-1 reboots directly into <strong>01 Fig. IV.38</strong> as <em>Extasis Records · Omnifon FM-1</em> (24-bit USB Audio + USB/TRS MIDI).' : 'Espera ~60 s a que llegue al 100%: tu FM-1 reiniciará directamente en <strong>01 Fig. IV.38</strong> como <em>Extasis Records · Omnifon FM-1</em> (Audio USB 24-bit + MIDI).'}</li>
            </ol>
            <div class="edition-actions">
              <a href="./fm1/install/?lang=${lang}" target="_blank" rel="noopener noreferrer" class="btn btn-amber">⚡ ${isEn ? 'Open Standalone USB Installer' : 'Abrir Instalador USB en Pestaña Propia'}</a>
              <a href="${REL}/Omnifon-FM1-v2.1.0.fwsc" class="btn btn-glass">⬇ ${isEn ? 'Download .fwsc Package' : 'Descargar Paquete .fwsc'}</a>
            </div>
          </div>

          <div class="fm1-flasher-embed">
            <iframe
              id="lp-fm1-install-frame"
              class="fm1-install-iframe"
              src="./fm1/install/?embed=1&lang=${lang}"
              allow="midi *"
              title="${isEn ? 'Direct Web MIDI USB Installer for M-VAVE FM-1' : 'Instalador Directo USB Web MIDI para M-VAVE FM-1'}"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. HISTORICAL ARCHIVE: RAÚL PAVÓN SARRELANGUE & THE PHYSICAL INSTRUMENT -->
    <section id="archivo" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'Historical Visual Archive · Mexico City (1960–1981)' : 'Archivo Fotográfico e Histórico · Ciudad de México (1960–1981)'}</p>
          <h2 class="sec-title">${isEn ? 'Raúl Pavón Sarrelangue & the Original Omnifón' : 'Raúl Pavón Sarrelangue y el Instrumento Original'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Primary photographic evidence tracing Ing. Raúl Pavón Sarrelangue’s trajectory: from the 1960s vacuum-tube Omnifón generator chassis and the 1970 CNM Electronic Music Laboratory to the 1981 modular cabinet and treatise.'
              : 'Registro visual primario de la obra del Ing. Raúl Pavón Sarrelangue (1927–2008): desde el chasis original del Omnifón de los años sesenta y el Laboratorio del CNM de 1970 hasta el gabinete modular y tratado de 1981.'}
          </p>
        </div>

        <!-- Pioneer Profile Banner with Authentic Archival Portrait -->
        <div class="pavon-banner">
          <figure class="pavon-portrait-box" data-zoom="${BASE}archive/raul-pavon.jpg" data-zoom-title="${isEn ? 'Ing. Raúl Pavón Sarrelangue at the modular synthesizer (c. 1984 · CIIMM LP liner notes)' : 'Ing. Raúl Pavón Sarrelangue frente al sintetizador modular (c. 1984 · LP Música Electroacústica Mexicana, CIIMM)'}">
            <img src="${BASE}archive/raul-pavon.jpg" alt="Ing. Raúl Pavón Sarrelangue" loading="lazy" />
            <figcaption>${isEn ? 'Raúl Pavón Sarrelangue · Studio (CIIMM, 1984)' : 'Raúl Pavón Sarrelangue · Estudio (CIIMM, 1984)'}</figcaption>
          </figure>
          <div class="pavon-banner-main">
            <span class="pavon-dates">ING. RAÚL PAVÓN SARRELANGUE · 1927–2008 · MÉXICO</span>
            <h3>${isEn ? 'Electrical Engineer, Computing Pioneer & Electroacoustic Composer' : 'Ingeniero Electricista, Pionero del Cómputo y Compositor Electroacústico'}</h3>
            <p>
              ${isEn
                ? 'Engineer for the Mexican Light & Power Co. and CFE, author of Mexico’s first computing paper at a U.S. national conference (1958), student of guitar under Andrés Segovia and electroacoustic composition in Milan and Cologne. Co-founder with Héctor Quintanar of Mexico’s first Electronic Music Laboratory at the National Conservatory of Music (1970), collaborator with Julián Carrillo on microtonal keyboard engineering, creator of the Omnifón (c. 1960–64 / 1981) and the audiovisual Icofón (1976), and author of La electrónica en la música… y en el arte (CENIDIM, 1981).'
                : 'Ingeniero de la Mexican Light & Power Co. y de la CFE, autor en 1958 de la primera ponencia mexicana sobre computación en un congreso nacional estadounidense, discípulo de guitarra de Andrés Segovia y formado en los estudios electroacústicos de Milán y Colonia. Cofundador junto a Héctor Quintanar del primer Laboratorio de Música Electrónica de México en el Conservatorio Nacional de Música (1970), colaborador técnico de Julián Carrillo, creador del Omnifón (c. 1960–64 / 1981) y del Icofón (1976), y autor del tratado fundacional La electrónica en la música… y en el arte (CENIDIM, 1981).'}
            </p>
          </div>
          <blockquote class="pavon-quote">
            <p>${isEn
              ? '“An oscillator of sine, square, and ramp waves, continuously variable between 10 Hz and 20 kHz, with a waveform purity I have not seen to this day in any commercial synthesizer.”'
              : '«Un oscilador de ondas senoidal, cuadrada y rampa, variables continuamente entre 10 Hz y 20 kHz, y con una pureza de onda que no he visto hasta la fecha en ningún sintetizador comercial.»'}</p>
            <cite>— Raúl Pavón Sarrelangue, <em>La electrónica en la música… y en el arte</em> (CENIDIM, 1981)</cite>
          </blockquote>
        </div>

        <!-- 6 Authentic Archival Photographs Grid -->
        <div class="archive-gallery-grid">
          ${archivePhotos
            .map(
              (item) => `
            <figure class="archive-card" data-zoom="${item.src}" data-zoom-title="${item.title} (${item.year})">
              <div class="archive-img-wrap">
                <span class="archive-year-pill">${item.year}</span>
                <img src="${item.src}" alt="${item.title}" loading="lazy" />
                <span class="archive-zoom-icon">🔍</span>
              </div>
              <figcaption>
                <h4>${item.title}</h4>
                <p>${item.caption}</p>
                <small>${item.source}</small>
              </figcaption>
            </figure>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 5. RESEARCH INTRODUCTION + COMPLETE BILINGUAL CONSULTATION DOSSIER -->
    <section id="investigacion" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${resSummary.kicker}</p>
          <h2 class="sec-title">${resSummary.title}</h2>
          <p class="sec-desc">${resSummary.intro}</p>
        </div>

        <!-- Part A: Executive Summary (Accessible Introduction for Anyone) -->
        <div class="exec-pillars-grid">
          ${resSummary.pillars
            .map(
              (p) => `
            <article class="pillar-card">
              <span class="pillar-tag">${p.tag}</span>
              <h3>${p.title}</h3>
              <p>${p.body}</p>
            </article>`,
            )
            .join('')}
        </div>

        <!-- Part B: Complete Interactive Reference & Consultation Dossier -->
        <div class="consultation-hub">
          <div class="consultation-header">
            <div>
              <span class="sec-kicker">${isEn ? 'Complete Reference Dossier · Interactive Consultation' : 'Dossier Completo de Consulta · Referencia Académica y Técnica'}</span>
              <h3>${isEn ? 'Explore the Full Project Research' : 'Consulta Toda la Investigación del Proyecto'}</h3>
              <p>${isEn
                ? 'Switch between the five research chapters below to consult the full historical chronology, all 25 documented Chapter IV modules, archival certainty tables, DSP specifications, and primary bibliography.'
                : 'Navega por los cinco capítulos de consulta para revisar la cronología completa, el inventario íntegro de los 25 módulos del Capítulo IV, la matriz de vacíos técnicos, las especificaciones DSP y las fuentes primarias.'}</p>
            </div>
            <a href="${annexUrl}" class="btn btn-glass">
              📖 ${isEn ? 'Open Printable Monograph (ES / EN)' : 'Abrir Monografía Extensa (ES / EN)'}
            </a>
          </div>

          <div class="res-tabs" role="tablist">
            ${resTabs
              .map(
                (t, idx) => `
              <button type="button" role="tab" aria-selected="${idx === activeResearchTab}" class="res-tab-btn ${idx === activeResearchTab ? 'active' : ''}" data-res-tab="${idx}">
                ${t.tabLabel}
              </button>`,
              )
              .join('')}
          </div>

          <div id="research-chapter-mount"></div>
        </div>
      </div>
    </section>

    <!-- 6. UNIFIED DOWNLOADS -->
    <section id="descargas" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'Free & Open Source · Release v2.1.0' : 'Gratis y Código Abierto · Lanzamiento v2.1.0'}</p>
          <h2 class="sec-title">${isEn ? 'Play Online or Download for Your Studio' : 'Tócalo en Línea o Descárgalo para tu Estudio'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Launch the browser synthesizer immediately or download verified 64-bit native builds for macOS, Windows, and Linux.'
              : 'Inicia la versión virtual al instante o descarga los instaladores y paquetes nativos verificados de 64 bits para macOS, Windows y Linux.'}
          </p>
        </div>

        <div class="dl-matrix">
          <div class="os-card featured">
            <span class="os-kicker">Web Audio · Web MIDI</span>
            <h3>🌐 ${isEn ? 'Virtual Edition' : 'Versión Virtual'}</h3>
            <p class="os-meta">${isEn ? 'Zero install. Runs in Chrome, Safari, Edge & Firefox with USB MIDI.' : 'Sin instalación. Funciona al instante en cualquier navegador moderno con USB MIDI.'}</p>
            <div class="os-links">
              <a href="${appUrl}" class="os-dl-btn primary">
                <span>▶ ${isEn ? 'Launch Web Synth' : 'Abrir Sintetizador'}</span>
                <small>WEB APP</small>
              </a>
              <a href="./app.html?patch=fig-iv-38&lang=${lang}" class="os-dl-btn">
                <span>🎛 ${isEn ? 'Open Fig. IV.38' : 'Parche Fig. IV.38'}</span>
                <small>PRESET #1</small>
              </a>
            </div>
          </div>

          <div class="os-card">
            <span class="os-kicker">macOS 11+ · Universal</span>
            <h3>🍎 macOS</h3>
            <p class="os-meta">${isEn ? 'Native Apple Silicon (M1–M4) & Intel universal binaries.' : 'Binarios universales nativos para Apple Silicon (M1–M4) e Intel.'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · AU · App</span>
                <small>UNIVERSAL</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-mac-arm64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (ARM64)</span>
                <small>.vcvplugin</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-mac-x64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (Intel)</span>
                <small>.vcvplugin</small>
              </a>
            </div>
          </div>

          <div class="os-card">
            <span class="os-kicker">Windows 10 / 11 · 64-bit</span>
            <h3>🪟 Windows</h3>
            <p class="os-meta">${isEn ? '100% self-contained C++20 plugin & standalone (no WebView2 needed).' : 'Plugin C++20 y ejecutable autónomo (sin dependencia de WebView2).'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · Standalone</span>
                <small>WIN x64</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-win-x64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (x64)</span>
                <small>.vcvplugin</small>
              </a>
            </div>
          </div>

          <div class="os-card">
            <span class="os-kicker">Linux x86_64 · ALSA / JACK</span>
            <h3>🐧 Linux</h3>
            <p class="os-meta">${isEn ? 'Native X11/Freetype VST3 & ALSA/JACK Standalone + VCV / Cardinal.' : 'VST3 nativo X11 y Standalone ALSA/JACK + paquete VCV / Cardinal.'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · Standalone</span>
                <small>LINUX x64</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-lin-x64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (x64)</span>
                <small>.vcvplugin</small>
              </a>
            </div>
          </div>

          <div class="os-card featured">
            <span class="os-kicker">Pocket Synth · AC791N 24-bit</span>
            <h3>🎹 M-VAVE FM-1</h3>
            <p class="os-meta">${isEn ? 'Custom hardware firmware with 14 modules, CRT/Icofón X-Y scope, Pin Matrix & 1-click USB Web MIDI flasher.' : 'Firmware nativo con los 14 módulos, monitor CRT/Icofón X-Y, matriz de alambrado e instalador USB Web MIDI.'}</p>
            <div class="os-links">
              <a href="./fm1/install/" class="os-dl-btn primary">
                <span>⚡ ${isEn ? '1-Click USB Installer' : 'Instalador USB Web'}</span>
                <small>CHROME / EDGE</small>
              </a>
              <a href="./fm1/emu/" class="os-dl-btn">
                <span>▶ ${isEn ? 'FM-1 Emulator' : 'Emulador Web'}</span>
                <small>WASM</small>
              </a>
              <a href="${REL}/Omnifon-FM1-v2.1.0.fwsc" class="os-dl-btn">
                <span>⬇ Firmware v2.1.0</span>
                <small>.fwsc</small>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. AUTHOR BIOGRAPHY / SEMBLANZA, CREDITS & CONTACT -->
    <section id="creditos" class="lp-section">
      <div class="lp-container">
        <div class="author-bio-card">
          <div class="author-portrait-col">
            <img src="${author.portrait}" alt="${author.name}" loading="lazy" data-zoom="${author.portrait}" data-zoom-title="${author.name}" />
          </div>
          <div class="author-copy-col">
            <span class="sec-kicker">${author.kicker}</span>
            <h2>${author.name}</h2>
            <p class="author-role">${author.role}</p>
            ${author.bioParagraphs.map((p) => `<p class="author-p">${p}</p>`).join('')}
            <ul class="author-highlights">
              ${author.highlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>

            <div class="author-contact-bar">
              <div class="contact-mail-block">
                <span>${author.contactLabel}</span>
                <a href="mailto:${author.email}" class="contact-email-link">✉ ${author.email}</a>
              </div>
              <div class="author-links-row">
                ${author.links
                  .map(
                    (lnk) =>
                      `<a href="${lnk.href}" target="_blank" rel="noopener noreferrer" class="author-chip-link">${lnk.label} ↗</a>`,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Project Credits & Academic Citation -->
        <div class="credits-citation-grid">
          <div class="project-credits-box">
            <span class="sec-kicker">${isEn ? 'Project Credits & Heritage Notice' : 'Créditos del Proyecto y Nota Patrimonial'}</span>
            <h3>${isEn ? 'Omnifón · Open Mexican Sound Heritage' : 'Omnifón · Patrimonio Sonoro Abierto'}</h3>
            <ul class="clean-credits-list">
              <li>
                <strong>${isEn ? 'Original Synthesizer & 1981 Treatise:' : 'Sintetizador Original y Tratado de 1981:'}</strong>
                Ing. Raúl Pavón Sarrelangue (1927–2008), <em>La electrónica en la música… y en el arte</em> (SEP / INBA / CENIDIM, México, 1981).
              </li>
              <li>
                <strong>${isEn ? 'Research, DSP Architecture & Virtual Reconstruction:' : 'Investigación, Arquitectura DSP y Recreación Virtual:'}</strong>
                Lauro Robles (<a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">laurorobles.github.io</a>) · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records</a>.
              </li>
              <li>
                <strong>${isEn ? 'Archival & Musicological Sources:' : 'Fuentes Documentales y Musicológicas:'}</strong>
                CENIDIM / INBA Digital · Fonoteca Nacional de México · Ricardo Dal Farra (Fondation Daniel Langlois / UQAM) · Gabriel Pareyón · Manuel Rocha Iturbide · Martín Matus Lerner (NIME).
              </li>
              <li>
                <strong>${isEn ? 'License & Source Repository:' : 'Licencia y Repositorio Abierto:'}</strong>
                ${isEn
                  ? 'Free cultural and educational software released under the <a href="https://github.com/laurorobles/Omnifon/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT License</a> on <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">GitHub</a>.'
                  : 'Software libre educativo y cultural publicado bajo <a href="https://github.com/laurorobles/Omnifon/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Licencia MIT</a> en <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">GitHub</a>.'}
              </li>
            </ul>
          </div>

          <div class="cite-card">
            <div class="cite-top">
              <span>${isEn ? 'Academic Citation (APA / CITATION.cff)' : 'Cómo Citar este Proyecto (APA / CITATION.cff)'}</span>
              <button type="button" class="btn btn-sm btn-glass" data-copy-cite>${isEn ? 'Copy Citation' : 'Copiar Cita'}</button>
            </div>
            <pre id="lp-cite-text">${isEn
              ? 'Robles, L. (2026). Omnifón: Historically informed modular DSP reconstruction of Raúl Pavón Sarrelangue’s Mexican synthesizer across Web Audio, VST3/AU, VCV Rack 2, Cardinal & M-VAVE FM-1 Hardware (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/'
              : 'Robles, L. (2026). Omnifón: Reconstrucción modular históricamente informada en DSP del sintetizador mexicano de Raúl Pavón Sarrelangue en Web Audio, VST3/AU, VCV Rack 2, Cardinal y Hardware M-VAVE FM-1 (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/'}</pre>
          </div>
        </div>
      </div>
    </section>

    <footer class="lp-footer">
      <div class="lp-container footer-bottom-bar">
        <span>OMNIFÓN v2.1 · EXTASIS RECORDS · CIUDAD DE MÉXICO</span>
        <div class="footer-mini-links">
          <a href="${appUrl}">${isEn ? 'Virtual Synth' : 'Versión Virtual'}</a>
          <a href="./fm1/emu/?lang=${lang}">FM-1 Emulator</a>
          <a href="./fm1/install/?lang=${lang}">FM-1 USB Installer</a>
          <a href="${annexUrl}">${isEn ? 'Full Monograph' : 'Monografía'}</a>
          <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">Lauro Robles</a>
          <a href="mailto:laurorobles@gmail.com">laurorobles@gmail.com</a>
          <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">GitHub (MIT)</a>
        </div>
      </div>
    </footer>
  `;

  renderEditionViewer();
  renderResearchChapter();
  bindZoomTargets(root);
  startScopeLoop();

  // Language switcher
  root.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.setLang as Lang;
      if (next === lang) return;
      stopDemo();
      lang = next;
      localStorage.setItem(LANG_KEY, lang);
      renderLanding();
    });
  });

  // Edition tabs + filmstrip thumbnails
  const selectEdition = (idx: number) => {
    activeEdition = idx;
    root.querySelectorAll<HTMLButtonElement>('[data-ed-tab]').forEach((b, i) => {
      const isSel = i === activeEdition;
      b.classList.toggle('active', isSel);
      b.setAttribute('aria-selected', String(isSel));
    });
    root.querySelectorAll<HTMLElement>('[data-select-ed]').forEach((card, i) => {
      card.classList.toggle('selected', i === activeEdition);
    });
    renderEditionViewer();
  };

  root.querySelectorAll<HTMLButtonElement>('[data-ed-tab]').forEach((btn) => {
    btn.addEventListener('click', () => selectEdition(Number(btn.dataset.edTab)));
  });
  root.querySelectorAll<HTMLElement>('[data-select-ed]').forEach((thumb) => {
    thumb.addEventListener('click', () => selectEdition(Number(thumb.dataset.selectEd)));
  });

  // Research consultation tabs
  root.querySelectorAll<HTMLButtonElement>('[data-res-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeResearchTab = Number(btn.dataset.resTab);
      root.querySelectorAll<HTMLButtonElement>('[data-res-tab]').forEach((b, i) => {
        const isSel = i === activeResearchTab;
        b.classList.toggle('active', isSel);
        b.setAttribute('aria-selected', String(isSel));
      });
      renderResearchChapter();
    });
  });

  // Live audio demo buttons
  root.querySelectorAll<HTMLButtonElement>('[data-play-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = demos.find((d) => d.id === btn.dataset.playDemo);
      if (item) playDemo(item);
    });
  });

  // Embedded M-VAVE FM-1 Interactive Hardware Guide & Remote Panel Bridge
  const postToFm1Emu = (payload: Record<string, unknown>) => {
    const frame = document.getElementById('lp-fm1-emu-frame') as HTMLIFrameElement | null;
    frame?.contentWindow?.postMessage({ target: 'omnifon-fm1-emu', ...payload }, '*');
  };

  root.querySelectorAll<HTMLButtonElement>('[data-fm1-guide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopDemo();
      activeFm1Guide = Number(btn.dataset.fm1Guide);
      const step = fm1Guide[activeFm1Guide] ?? fm1Guide[0];
      root.querySelectorAll<HTMLButtonElement>('[data-fm1-guide]').forEach((b, i) => {
        const sel = i === activeFm1Guide;
        b.classList.toggle('active', sel);
        b.setAttribute('aria-selected', String(sel));
      });
      const detail = document.getElementById('fm1-guide-detail');
      if (detail) {
        detail.innerHTML = `
          <h4>${step.name}</h4>
          <div class="fm1-knobs-tag">${step.knobs}</div>
          <p>${step.tip}</p>
        `;
      }
      postToFm1Emu({ cmd: { btn: step.btn } });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-fm1-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopDemo();
      const delta = Number(btn.dataset.fm1Preset);
      postToFm1Emu({ cmd: { enc: 'PRESETS', delta } });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-fm1-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopDemo();
      postToFm1Emu({ cmd: { btn: btn.dataset.fm1Btn } });
    });
  });

  // Copy citation
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-copy-cite]');
  const citePre = root.querySelector<HTMLElement>('#lp-cite-text');
  if (copyBtn && citePre) {
    copyBtn.addEventListener('click', () => {
      void navigator.clipboard?.writeText(citePre.textContent ?? '').then(() => {
        copyBtn.textContent = isEn ? '✓ Copied' : '✓ Copiada';
        setTimeout(() => {
          copyBtn.textContent = isEn ? 'Copy Citation' : 'Copiar Cita';
        }, 1600);
      });
    });
  }
}

renderLanding();
