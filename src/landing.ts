import './landing.css';
import type { Lang } from './i18n';

const LANG_KEY = 'omnifon:lang';
const REL = 'https://github.com/laurorobles/Omnifon/releases/download/v2.1.0';
const BASE = import.meta.env.BASE_URL;

let lang: Lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'es';
let activeEdition = 0;
let playingId: string | null = null;

interface EditionItem {
  tab: string;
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
  };
  if (l === 'en') {
    return [
      {
        tab: 'Plugin DAW (VST3 / AU)',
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
        secondaryText: '🎛 Audition Fig. IV.38',
        secondaryHref: './app.html?patch=fig-iv-38&lang=en',
      },
      {
        tab: 'VCV Rack 2 (12 Modules)',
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
    ];
  }

  return [
    {
      tab: 'Plugin DAW (VST3 / AU)',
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
    // Caos FM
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

function renderEditionViewer(): void {
  const container = document.getElementById('edition-viewer-mount');
  if (!container) return;
  const list = getEditions(lang);
  const ed = list[activeEdition] ?? list[0];
  container.innerHTML = `
    <div class="edition-viewer">
      <div class="edition-screen" data-zoom="${ed.img}" data-zoom-title="${ed.title}">
        <img src="${ed.img}" alt="${ed.title}" />
        <span class="edition-zoom-pill">🔍 ${lang === 'en' ? 'Click to zoom' : 'Clic para ampliar'}</span>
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
  container.querySelector<HTMLElement>('[data-zoom]')?.addEventListener('click', (e) => {
    const el = e.currentTarget as HTMLElement;
    openZoom(el.dataset.zoom!, el.dataset.zoomTitle!);
  });
}

function renderLanding(): void {
  document.documentElement.lang = lang;
  const root = document.getElementById('landing-root')!;
  const isEn = lang === 'en';
  const editions = getEditions(lang);
  const demos = getDemos(lang);
  const vstHeroImg = `${BASE}screenshots/omnifon-vst-screenshot.png`;
  const hwImg = `${BASE}omnifon-hardware.jpg`;
  const figImg = `${BASE}fig-iv-38.jpg`;
  const appUrl = `./app.html?lang=${lang}`;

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
          <a href="#ediciones">${isEn ? 'Editions' : 'Ediciones'}</a>
          <a href="#sonido">${isEn ? 'Sound' : 'Sonido'}</a>
          <a href="#caracteristicas">${isEn ? 'Features' : 'Características'}</a>
          <a href="#historia">${isEn ? 'History' : 'Historia'}</a>
          <a href="#descargas">${isEn ? 'Downloads' : 'Descargas'}</a>
        </div>

        <div class="lp-actions">
          <div class="lp-lang" role="group" aria-label="Language">
            <button type="button" data-set-lang="es" class="${!isEn ? 'active' : ''}">ES</button>
            <button type="button" data-set-lang="en" class="${isEn ? 'active' : ''}">EN</button>
          </div>
          <a href="${appUrl}" class="btn btn-sm btn-glass">▶ ${isEn ? 'Virtual Synth' : 'Versión Virtual'}</a>
          <a href="#descargas" class="btn btn-sm btn-amber">⬇ ${isEn ? 'Free Download' : 'Descargar Plugin'}</a>
        </div>
      </nav>
    </header>

    <!-- HERO: BRIEF INTRO + IMMEDIATE LINKS TO VIRTUAL, VST/AU, VCV & CARDINAL -->
    <section id="inicio" class="lp-hero">
      <div class="lp-container">
        <div class="hero-eyebrow">
          <span class="pulse-dot green"></span>
          <span>${isEn ? 'Raúl Pavón Sarrelangue (c. 1960–1981) · Free & Open Source MIT' : 'Raúl Pavón Sarrelangue (c. 1960–1981) · Gratis y Código Abierto MIT'}</span>
        </div>

        <h1 class="hero-h1">
          ${isEn
            ? 'Mexico’s first analog synthesizer.<br />Reborn for the modern studio.'
            : 'El primer sintetizador analógico mexicano.<br />Renacido para el estudio moderno.'}
        </h1>

        <p class="hero-intro">
          ${isEn
            ? 'Conceived between 1960 and 1981 by Mexican electrical pioneer and composer <strong>Raúl Pavón Sarrelangue</strong>, <strong>Omnifón</strong> brings all 14 original voltage-controlled modules—including its unique 10-band octave filter bank and 3×10 step matrix—to your browser, DAW, and Eurorack setup.'
            : 'Concebido entre 1960 y 1981 por el ingeniero y compositor <strong>Raúl Pavón Sarrelangue</strong>, <strong>Omnifón</strong> lleva sus 14 módulos originales controlados por voltaje —incluyendo su singular banco espectral de 10 octavas y su matriz de 3×10 pasos— directo a tu navegador, tu DAW y tu rack modular.'}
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
        </div>

        <div class="hero-quick-formats" aria-label="Direct platform links">
          <span>${isEn ? 'Direct access:' : 'Acceso directo:'}</span>
          <a href="${appUrl}">🌐 ${isEn ? 'Web App (No Install)' : 'Versión Virtual Web'}</a>
          <a href="${REL}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip">🍎 macOS VST3 · AU · App</a>
          <a href="${REL}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip">🪟 Windows VST3 · Exe</a>
          <a href="${REL}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip">🐧 Linux VST3 · App</a>
          <a href="#descargas">🎛 VCV Rack 2 &amp; Cardinal</a>
          <a href="./investigacion.html">📖 ${isEn ? 'Research Annex' : 'Investigación'}</a>
        </div>

        <div class="hero-product-stage">
          <img
            src="${vstHeroImg}"
            alt="Omnifón Native Audio Plugin (VST3 / AU / Standalone)"
            data-hero-zoom="${vstHeroImg}"
          />
          <div class="hero-stage-bar">
            <span>${isEn ? 'Omnifón v2.1 · Photorealistic Native C++20 / JUCE 8 Interface' : 'Omnifón v2.1 · Interfaz Fotorrealista Nativa en C++20 / JUCE 8'}</span>
            <div class="format-chips">
              <span class="format-chip">VST3</span>
              <span class="format-chip">AU</span>
              <span class="format-chip">Standalone</span>
              <span class="format-chip">VCV Rack 2</span>
              <span class="format-chip">Cardinal</span>
              <span class="format-chip">Web Audio</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 1: INTERACTIVE 4-EDITION VIEWER -->
    <section id="ediciones" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'One DSP Core · Four Environments' : 'Un Mismo Motor DSP · Cuatro Entornos'}</p>
          <h2 class="sec-title">${isEn ? 'Designed for Every Workflow' : 'Diseñado para Cada Flujo de Trabajo'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Switch between the native DAW plugin, the instant browser instrument, and the 12-module Eurorack suites for VCV Rack 2 and Cardinal.'
              : 'Explora el plugin nativo para DAW, el instrumento virtual instantáneo en navegador y la colección de 12 módulos Eurorack para VCV Rack 2 y Cardinal.'}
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
      </div>
    </section>

    <!-- SECTION 2: LIVE AUDIO AUDITION -->
    <section id="sonido" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? '25 Factory Patches · Live Web Audio Preview' : '25 Parches de Fábrica · Audición en Tiempo Real'}</p>
          <h2 class="sec-title">${isEn ? 'Hear the Laboratory Character' : 'Escucha su Carácter de Laboratorio'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Preview six signature timbres synthesized live right here, or open any patch directly inside the full-screen Virtual Synth to re-cable it.'
              : 'Escucha seis timbres emblemáticos sintetizados en vivo aquí mismo, o ábrelos con un clic en la Versión Virtual completa para modificar su cableado.'}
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
      </div>
    </section>

    <!-- SECTION 3: MODERN BENTO FEATURE GRID -->
    <section id="caracteristicas" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'Precision DSP Engineering' : 'Ingeniería DSP de Precisión'}</p>
          <h2 class="sec-title">${isEn ? 'Vintage Mexican Topology. Modern Studio Specs.' : 'Topología Histórica Mexicana. Estándar de Estudio Actual.'}</h2>
        </div>

        <div class="bento-grid">
          <div class="bento-card wide">
            <span class="bento-icon">01 · FILTRO-O SPECTRAL BANK</span>
            <h3>${isEn ? '10-Band Fixed Octave Filter Bank (25 Hz – 13 kHz)' : 'Banco Espectral Fijo de 10 Octavas (25 Hz – 13 kHz)'}</h3>
            <p>
              ${isEn
                ? 'Inspired by Pavón’s acoustic research with Danish Brüel & Kjær analyzers, Filtro-O splits any signal into 10 resonant octave bands with individual direct taps, spectral Corte tilt, and master Suma—ideal for vocal formants and spectral timbre sculpting.'
                : 'Inspirado en los analizadores acústicos Brüel & Kjær utilizados por Pavón, el Filtro-O divide la señal en 10 bandas de octava con salidas individuales directas, inclinación espectral Corte y mezcla Suma—ideal para formantes vocales y escultura armónica.'}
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
            <span class="bento-icon">02 · DUAL VCOs</span>
            <h3>${isEn ? '5 Hz–20 kHz PolyBLEP Purity' : 'Pureza PolyBLEP (5 Hz–20 kHz)'}</h3>
            <p>
              ${isEn
                ? ' nearly 11 continuous octaves with simultaneous Sine, Triangle, Ramp, and PWM Pulse outputs plus Direct or Half-Wave Rectified FM (dir. / rec.).'
                : 'Casi 11 octavas continuas con salidas simultáneas Senoidal, Triangular, Rampa y Pulso PWM, más FM Directa o Rectificada de media onda (dir. / rec.).'}
            </p>
          </div>

          <div class="bento-card">
            <span class="bento-icon">03 · 3×10 MATRIX</span>
            <h3>${isEn ? 'Polymetric Step-Reset Jumpers' : 'Secuenciador 3×10 Polimétrico'}</h3>
            <p>
              ${isEn
                ? '30 analog knobs (quantized 1V/oct Row 1 + continuous CV Rows 2–3) and 10 per-step pulse jacks—patch any step back to reinicio for N-step cycles.'
                : '30 perillas (Fila 1 cuantizada a semitonos + Filas 2–3 continuas) y 10 salidas individuales por paso para puentear a reinicio y crear ciclos de N tiempos.'}
            </p>
          </div>

          <div class="bento-card">
            <span class="bento-icon">04 · DAW & EURORACK INTEGRATION</span>
            <h3>${isEn ? 'DAW Sync, MIDI CC & 16-Voice Polyphony' : 'DAW Sync, MIDI CC y 16 Voces Polifónicas'}</h3>
            <p>
              ${isEn
                ? 'Lock Pulsador to host BPM & PPQ subdivisions (1/1 to 1/32T) in VST3/AU, or patch 16-channel polyphonic voices in VCV Rack 2 and Cardinal.'
                : 'Engancha el Pulsador al BPM y posición PPQ del DAW (1/1 a 1/32T) en VST3/AU, o toca hasta 16 voces polifónicas por cable en VCV Rack 2 y Cardinal.'}
            </p>
          </div>

          <div class="bento-card">
            <span class="bento-icon">05 · ZERO-BLOAT C++20</span>
            <h3>${isEn ? 'Zero WebView. Instant Load.' : '0% WebView. Carga Instantánea.'}</h3>
            <p>
              ${isEn
                ? 'Lock-free, zero-allocation audio thread in C++20 / JUCE 8 (< 1% CPU at 48 kHz) with native Retina hardware graphics across Mac, PC, and Linux.'
                : 'Hilo de audio sin bloqueos ni asignaciones dinámicas en C++20 / JUCE 8 (< 1% de CPU a 48 kHz) con gráficos nativos Retina en Mac, Windows y Linux.'}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: HERITAGE & ARCHIVAL STORY -->
    <section id="historia" class="lp-section">
      <div class="lp-container">
        <div class="story-grid">
          <div class="story-copy">
            <p class="sec-kicker">${isEn ? 'Historical Context · Mexico City' : 'Legado Histórico · Ciudad de México'}</p>
            <h3>${isEn ? 'The Pioneer Vision of Ing. Raúl Pavón Sarrelangue' : 'La Visión Pionera del Ing. Raúl Pavón Sarrelangue'}</h3>
            <p>
              ${isEn
                ? 'Developed independently in Mexico in parallel to Robert Moog, Donald Buchla, Paolo Ketoff, and Erkki Kurenniemi, the Omnifón (“all sounds”) bridged electrical engineering and electroacoustic composition.'
                : 'Desarrollado de forma independiente en México en paralelo a los primeros instrumentos de Robert Moog, Donald Buchla, Paolo Ketoff y Erkki Kurenniemi, el Omnifón («todos los sonidos») unió la ingeniería electrónica con la vanguardia musical.'}
            </p>
            <p>
              ${isEn
                ? 'Because no circuit schematics survive in public archives, Omnifón v2.1 is presented with full musicological rigor as a historically informed DSP reconstruction faithful to Pavón’s 1981 CENIDIM panels and signal architecture.'
                : 'Dado que no existen esquemáticos electrónicos publicados, Omnifón v2.1 se presenta con total transparencia musicológica como una reconstrucción históricamente informada en DSP, fiel a los paneles y arquitectura documentados en su libro de 1981.'}
            </p>

            <div class="story-milestones">
              <div class="ms-box">
                <strong>1960–1964</strong>
                <span>${isEn ? 'First voltage-controlled Omnifón prototype built in Mexico.' : 'Construcción del primer prototipo del Omnifón controlado por voltaje.'}</span>
              </div>
              <div class="ms-box">
                <strong>1970 · CNM</strong>
                <span>${isEn ? 'Co-founds Mexico’s first Electronic Music Lab with Héctor Quintanar.' : 'Cofunda junto a Héctor Quintanar el primer Laboratorio de Música Electrónica en el CNM.'}</span>
              </div>
              <div class="ms-box">
                <strong>1981 · CENIDIM</strong>
                <span>${isEn ? 'Publishes La electrónica en la música… y en el arte & Fig. IV.38.' : 'Publica La electrónica en la música… y en el arte y la lámina Figura IV.38.'}</span>
              </div>
              <div class="ms-box">
                <strong>2026 · v2.1</strong>
                <span>${isEn ? 'Open-source ecosystem across Web, VST3/AU, VCV Rack & Cardinal.' : 'Ecosistema abierto en Web Audio, VST3/AU, VCV Rack 2 y Cardinal.'}</span>
              </div>
            </div>

            <div class="edition-actions">
              <a href="./investigacion.html" class="btn btn-glass">📚 ${isEn ? 'Read Full Documentary Research' : 'Leer Investigación Documental Completa'}</a>
              <a href="./app.html?modal=manual&lang=${lang}" class="btn btn-glass">📖 ${isEn ? 'User Manual' : 'Manual Ilustrado'}</a>
            </div>
          </div>

          <div class="story-photos">
            <figure class="story-photo-card full" data-zoom="${hwImg}" data-zoom-title="${isEn ? 'Original Omnifón Hardware Console (CENIDIM, Mexico)' : 'Gabinete Original del Omnifón (CENIDIM, México)'}">
              <img src="${hwImg}" alt="Original Omnifón hardware cabinet" loading="lazy" />
              <figcaption>${isEn ? 'Original 14-module Omnifón physical hardware cabinet (CENIDIM, Mexico).' : 'Gabinete físico original de 14 módulos del Omnifón (CENIDIM, México).'}</figcaption>
            </figure>
            <figure class="story-photo-card full" data-zoom="${figImg}" data-zoom-title="Figura IV.38 — Raúl Pavón Sarrelangue (CENIDIM, 1981)">
              <img src="${figImg}" alt="Figura IV.38 original wiring diagram 1981" loading="lazy" />
              <figcaption>${isEn ? 'Plate Fig. IV.38 (1981) — preserved as Patch #1 across every edition.' : 'Lámina Figura IV.38 (1981) — preservada como Parche #1 en todas las ediciones.'}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: UNIFIED DOWNLOAD MATRIX -->
    <section id="descargas" class="lp-section">
      <div class="lp-container">
        <div class="sec-header">
          <p class="sec-kicker">${isEn ? 'Free & Open Source · Release v2.1.0' : 'Gratis y Código Abierto · Versión v2.1.0'}</p>
          <h2 class="sec-title">${isEn ? 'Get Omnifón Today' : 'Obtén Omnifón Gratis'}</h2>
          <p class="sec-desc">
            ${isEn
              ? 'Play immediately in your browser or download verified 64-bit native builds for your operating system.'
              : 'Tócalo al instante en tu navegador o descarga los paquetes nativos verificados de 64 bits para tu sistema operativo.'}
          </p>
        </div>

        <div class="dl-matrix">
          <!-- Web Virtual -->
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

          <!-- macOS -->
          <div class="os-card">
            <span class="os-kicker">macOS 11+ · Universal</span>
            <h3>🍎 macOS</h3>
            <p class="os-meta">${isEn ? 'Native Apple Silicon (M1–M4) & Intel universal binaries.' : 'Binarios universales nativos para Apple Silicon (M1–M4) e Intel.'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · AU · App</span>
                <small>18.8 MB</small>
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

          <!-- Windows -->
          <div class="os-card">
            <span class="os-kicker">Windows 10 / 11 · 64-bit</span>
            <h3>🪟 Windows</h3>
            <p class="os-meta">${isEn ? '100% self-contained C++20 plugin & standalone (no WebView2 needed).' : 'Plugin C++20 y ejecutable autónomo (sin dependencia de WebView2).'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · Standalone</span>
                <small>8.6 MB</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-win-x64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (x64)</span>
                <small>.vcvplugin</small>
              </a>
            </div>
          </div>

          <!-- Linux -->
          <div class="os-card">
            <span class="os-kicker">Linux x86_64 · ALSA / JACK</span>
            <h3>🐧 Linux</h3>
            <p class="os-meta">${isEn ? 'Native X11/Freetype VST3 & ALSA/JACK Standalone + VCV / Cardinal.' : 'VST3 nativo X11 y Standalone ALSA/JACK + paquete VCV / Cardinal.'}</p>
            <div class="os-links">
              <a href="${REL}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip" class="os-dl-btn primary">
                <span>⬇ VST3 · Standalone</span>
                <small>8.2 MB</small>
              </a>
              <a href="${REL}/ExtasisRecords-Omnifon-2.1.0-lin-x64.vcvplugin" class="os-dl-btn">
                <span>⬇ VCV Rack (x64)</span>
                <small>.vcvplugin</small>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="lp-footer">
      <div class="lp-container footer-grid">
        <div class="footer-credits-line">
          <p style="margin:0 0 8px;color:#f3efe4;font-weight:700;letter-spacing:0.14em;">OMNIFÓN · EXTASIS RECORDS</p>
          <p style="margin:0 0 8px;">
            ${isEn
              ? 'Original synthesizer & 1981 documentation by <strong>Ing. Raúl Pavón Sarrelangue</strong> (1927–2008).<br />Research, DSP & interfaces by <a href="https://www.instagram.com/laurorobles/" target="_blank" rel="noopener noreferrer">@laurorobles</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">@extasisrecords</a>.'
              : 'Diseño original y documentación de 1981 por el <strong>Ing. Raúl Pavón Sarrelangue</strong> (1927–2008).<br />Investigación, arquitectura DSP e interfaces por <a href="https://www.instagram.com/laurorobles/" target="_blank" rel="noopener noreferrer">@laurorobles</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">@extasisrecords</a>.'}
          </p>
          <p style="margin:0 0 12px;">
            ${isEn
              ? 'Developed with <strong>Google Antigravity + Gemini Neon &amp; Carbon</strong> · Open Source <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">GitHub (MIT)</a>.'
              : 'Desarrollado con <strong>Google Antigravity + Gemini Neon y Carbon</strong> · Código abierto en <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">GitHub (MIT)</a>.'}
          </p>
        </div>

        <div class="cite-card">
          <div class="cite-top">
            <span>${isEn ? 'Academic Citation (APA)' : 'Cita Académica (APA)'}</span>
            <button type="button" class="btn btn-sm btn-glass" data-copy-cite>${isEn ? 'Copy' : 'Copiar'}</button>
          </div>
          <pre id="lp-cite-text">Robles, L. (2026). Omnifón: Historically informed DSP reconstruction across Web Audio, VST3/AU, VCV Rack 2 &amp; Cardinal (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/</pre>
        </div>
      </div>
    </footer>
  `;

  renderEditionViewer();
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

  // Edition tabs
  root.querySelectorAll<HTMLButtonElement>('[data-ed-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEdition = Number(btn.dataset.edTab);
      root.querySelectorAll<HTMLButtonElement>('[data-ed-tab]').forEach((b, i) => {
        const isSel = i === activeEdition;
        b.classList.toggle('active', isSel);
        b.setAttribute('aria-selected', String(isSel));
      });
      renderEditionViewer();
    });
  });

  // Hero & Story image zoom
  root.querySelector<HTMLElement>('[data-hero-zoom]')?.addEventListener('click', (e) => {
    const el = e.currentTarget as HTMLElement;
    openZoom(el.dataset.heroZoom!, 'Omnifón Native Plugin (VST3 / AU / Standalone)');
  });
  root.querySelectorAll<HTMLElement>('.story-photo-card[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => openZoom(el.dataset.zoom!, el.dataset.zoomTitle!));
  });

  // Live audio demo buttons
  root.querySelectorAll<HTMLButtonElement>('[data-play-demo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = demos.find((d) => d.id === btn.dataset.playDemo);
      if (item) playDemo(item);
    });
  });

  // Copy citation
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-copy-cite]');
  const citePre = root.querySelector<HTMLElement>('#lp-cite-text');
  if (copyBtn && citePre) {
    copyBtn.addEventListener('click', () => {
      void navigator.clipboard?.writeText(citePre.textContent ?? '').then(() => {
        copyBtn.textContent = isEn ? '✓ Copied' : '✓ Copiado';
        setTimeout(() => {
          copyBtn.textContent = isEn ? 'Copy' : 'Copiar';
        }, 1600);
      });
    });
  }
}

renderLanding();
