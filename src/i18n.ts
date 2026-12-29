export type Lang = 'es' | 'en';

/** Diccionario ES → EN para etiquetas de módulos, conectores y controles. */
const EN_LABELS: Record<string, string> = {
  // Títulos de módulos
  'Envolvedor': 'Enveloper',
  'Aleator': 'Randomizer',
  'Mod. Anular': 'Ring Mod.',
  'Ruidor': 'Noise Gen.',
  'Reverberal': 'Reverberator',
  'Integrador Envolv.': 'Env. Integrator',
  'Oscilador': 'Oscillator',
  'Filtro-V': 'V-Filter',
  'Filtro-O': 'O-Filter',
  'Pulsador': 'Pulser',
  'Secuenciador': 'Sequencer',
  'S E C U E N C I A D O R': 'S E Q U E N C E R',
  'Teclado': 'Keyboard',
  'Salida': 'Output',

  // Secciones E/S
  'Entradas': 'Inputs',
  'Salidas': 'Outputs',
  'entrada': 'input',
  'salida': 'output',

  // Conectores y parámetros
  'Entrada': 'Input',
  'Entrada 1': 'Input 1',
  'Entrada 2': 'Input 2',
  'Entrada 3': 'Input 3',
  'Entrada A': 'Input A',
  'Entrada B': 'Input B',
  'Salida 1': 'Output 1',
  'Salida 2': 'Output 2',
  'Control': 'Control',
  'Mínimo': 'Min',
  'Máximo': 'Max',
  'Escalón': 'Stepped',
  'Suave': 'Smooth',
  'Velocidad': 'Rate',
  'Nivel': 'Level',
  'Portadora': 'Carrier',
  'Blanco': 'White',
  'blanco': 'white',
  'Rosa': 'Pink',
  'rosa': 'pink',
  'Intensidad': 'Intensity',
  'intensidad': 'intensity',
  'Intensid.': 'Intensity',
  'Tiempo': 'Decay',
  'tiempo': 'time',
  'Pulso': 'Pulse',
  'pulso': 'pulse',
  'pulsos': 'pulses',
  'Pulsos': 'Pulses',
  'Pulsos 1': 'Pulses 1',
  'Pulsos 2': 'Pulses 2',
  'Pulsos 3': 'Pulses 3',
  'env.': 'env.',
  'env. 1': 'env. 1',
  'env. 2': 'env. 2',
  'ataque': 'attack',
  'duración': 'hold',
  'decaimiento': 'decay',
  'ext.': 'ext.',
  'int.': 'int.',
  'Disparo': 'Trigger',
  'frecuencia': 'frequency',
  'Frecuencia': 'Frequency',
  'aj. fino': 'fine tune',
  'ancho': 'width',
  'Ancho': 'Width',
  'modular en frec.': 'freq. mod.',
  'dir.': 'dir.',
  'd.': 'dir.',
  'rec.': 'rect.',
  'Corte': 'Cutoff',
  'Centro': 'Center',
  'modulación': 'modulation',
  'baj.': 'low',
  'alt.': 'high',
  'banda': 'band',
  'Suma': 'Sum',
  'inicio': 'start',
  'fin': 'stop',
  'reloj': 'clock',
  'reinicio': 'reset',
  'Fila 1': 'Row 1',
  'Fila 2': 'Row 2',
  'Fila 3': 'Row 3',
  'voltaje': 'voltage',
  'Voltaje': 'Voltage',
  'Portamento': 'Glide',
  'Izquierda': 'Left',
  'Derecha': 'Right',
  'Volumen': 'Volume',

  // Marcas de escala
  'mín.': 'min.',
  'máx.': 'max.',
  '5ms.': '5ms.',
  '5seg.': '5sec.',

  // Osciloscopio
  'Rápida': 'Fast',
  'Media': 'Med',
  'Lenta': 'Slow',
};

export function tr(text: string, lang: Lang): string {
  if (lang === 'es') return text;
  return EN_LABELS[text] ?? text;
}

export interface UiStrings {
  subtitle: string;
  byLabel: string;
  presets: string;
  dimCables: string;
  clearCables: string;
  unpatchedDesc: string;
  info: string;
  manual: string;
  powerOn: string;
  powerOff: string;
  keysHintHtml: string;
  footerHtml: string;
  close: string;
  loadFigPreset: string;
  audioError: string;
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  es: {
    subtitle: 'Raúl Pavón Sarrelangue · México · c. 1960',
    byLabel: 'Recreación virtual por',
    presets: 'Parches',
    dimCables: 'Atenuar cables',
    clearCables: 'Sin cables',
    unpatchedDesc: 'Gabinete desconectado: arrastra desde cualquier conector para crear tu propio parche.',
    info: 'Información',
    manual: 'Manual Ilustrado',
    powerOn: 'Encender',
    powerOff: 'Activo',
    keysHintHtml:
      'Teclas <kbd>A</kbd>–<kbd>Ñ</kbd><br><kbd>Z</kbd>/<kbd>X</kbd> octava: <b id="octave-label">C3</b>',
    footerHtml:
      'Arrastra desde un conector para tender un cable · arrastra desde una entrada ocupada para desconectar · ' +
      'perillas: arrastre vertical (Shift = fino, doble clic = inicial).<br />' +
      'Reconstrucción históricamente informada del Omnifón (c. 1960–64 / 1981). No es una emulación de circuito: no existen esquemáticos publicados.<br />' +
      'Recreación virtual por <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer" class="footer-link">Lauro Robles (@laurorobles)</a> · ' +
      '<a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer" class="footer-link">@extasisrecords</a>',
    close: 'Cerrar',
    loadFigPreset: 'Cargar preset Fig. IV.38',
    audioError: 'No se pudo iniciar el audio: ',
  },
  en: {
    subtitle: 'Raúl Pavón Sarrelangue · Mexico · c. 1960',
    byLabel: 'Virtual recreation by',
    presets: 'Patches',
    dimCables: 'Dim cables',
    clearCables: 'Unpatch all',
    unpatchedDesc: 'Unpatched cabinet: drag from any jack to build your own patch.',
    info: 'History & Info',
    manual: 'Illustrated Manual',
    powerOn: 'Power On',
    powerOff: 'Running',
    keysHintHtml:
      'Keys <kbd>A</kbd>–<kbd>;</kbd><br><kbd>Z</kbd>/<kbd>X</kbd> octave: <b id="octave-label">C3</b>',
    footerHtml:
      'Drag from any jack to patch a cable · drag from an occupied input to unplug · ' +
      'knobs: vertical drag (Shift = fine, double-click = reset).<br />' +
      'Historically informed reconstruction of the Omnifón (c. 1960–64 / 1981). Not a circuit-level clone: no schematics have been published.<br />' +
      'Virtual recreation by <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer" class="footer-link">Lauro Robles (@laurorobles)</a> · ' +
      '<a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer" class="footer-link">@extasisrecords</a>',
    close: 'Close',
    loadFigPreset: 'Load Fig. IV.38 preset',
    audioError: 'Could not start audio: ',
  },
};

export function renderInfoModal(lang: Lang, imgSrc: string): string {
  if (lang === 'en') {
    return `
      <div class="modal-header">
        <div>
          <p class="modal-kicker">History & Technical Context</p>
          <h2>The Omnifón of Raúl Pavón Sarrelangue</h2>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <div class="modal-body">
        <p class="modal-lead">
          The <strong>Omnifón</strong> (meaning <em>“all sounds”</em>) is recognized as the <strong>first analog voltage-controlled synthesizer designed and built in Mexico</strong>, and one of the earliest instruments of its kind developed independently in Latin America alongside pioneers such as Robert Moog, Donald Buchla, Paolo Ketoff, and Erkki Kurenniemi.
        </p>

        <div class="modal-grid">
          <div class="modal-text">
            <h3>1. Pioneer & Origins (1958–1970)</h3>
            <p>
              Engineered by Mexican electrical/computing pioneer and composer <strong>Raúl Pavón Sarrelangue</strong> (1927–2008)—who authored Mexico’s first computing paper at a U.S. national conference in 1958 and studied electroacoustic music in Milan and Cologne—the project began after a 1958 <em>musique concrète</em> concert in Paris inspired him to build a 1-octave magnetic tape-loop keyboard.
            </p>
            <p>
              Between <strong>1960 and 1964</strong> (dated 1960 by Pavón and Ricardo Dal Farra; ~1964 by Gabriel Pareyón), Pavón built the first Omnifón prototype. Although local electronics manufacturers declined commercial production, his work led directly to the founding in <strong>1970</strong> of Mexico’s first <strong>Electronic Music Laboratory</strong> at the National Conservatory of Music (CNM) alongside composer Héctor Quintanar and backed by Carlos Chávez.
            </p>

            <h3>2. Two Stages Under One Name — and Disambiguation</h3>
            <ul>
              <li><strong>The 1960s Prototype:</strong> A compact voltage-controlled subtractive instrument featuring a remarkably pure continuous oscillator (<code>10 Hz – 20 kHz</code>, sine, square, and ramp waves), white noise, voltage-controlled filtering, envelope shaping, and keyboard control.</li>
              <li><strong>The 1981 Modular System:</strong> In his landmark book <em>La electrónica en la música… y en el arte</em> (CENIDIM, 1981, Ch. IV), Pavón expanded and documented the Omnifón as a complete didactic modular studio—featuring dual VCOs, ring modulation (<em>Mod. Anular</em>), stepped/smooth random generator (<em>Aleator</em>), voltage and 10-band octave filters (<em>Filtro-V</em>, <em>Filtro-O</em>), reverberation, pulser clock, and a 3×10 analog sequencer.</li>
              <li><strong>Not to be confused with the Icofón (1976):</strong> A separate audiovisual instrument created later by Pavón that translated sound into laser/oscilloscope color projections.</li>
            </ul>

            <h3>3. About This Virtual Reconstruction</h3>
            <p>
              Because the Omnifón was never mass-produced, <strong>no electronic circuit schematics, bills of materials, or certified dry recordings have been published</strong>. This web synthesizer is a <em>historically informed DSP reconstruction</em>: every module runs at audio rate inside its own <code>AudioWorkletProcessor</code>, faithfully following Pavón’s documented panel architecture, signal ranges, and patching workflow.
            </p>
            <div class="modal-fig-actions" style="margin-top:14px;">
              <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="bar-btn" style="display:inline-flex;text-decoration:none;">
                Open Annex: Complete Documentary Research (Tables &amp; Graphics) →
              </a>
            </div>
          </div>

          <figure class="modal-figure">
            <img src="${imgSrc}" alt="Figura IV.38 Un ejemplo del alambrado en el omnifón — Raúl Pavón, 1981" />
            <figcaption>
              <strong>Figure IV.38 — “An example of wiring on the Omnifón”</strong><br />
              Original plate from Raúl Pavón Sarrelangue’s book <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM, Mexico, 1981). Notice how one voice pairs the 10-step melodic sequence and ring modulator through the octave filter bank, while a second voice routes pink noise into the voltage filter under programmed sequencer control.
              <div class="modal-fig-actions">
                <button type="button" class="bar-btn" data-load-fig>Load Preset #1 (Fig. IV.38)</button>
              </div>
            </figcaption>
          </figure>
        </div>

        <div class="modal-footer">
          <span>Virtual instrument created by <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">Lauro Robles (@laurorobles)</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records</a></span>
          <span>Sources: R. Pavón (CENIDIM, 1981) · R. Dal Farra (UQAM, 2006) · M. Rocha Iturbide · M. Matus Lerner (NIME, 2019)</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="modal-header">
      <div>
        <p class="modal-kicker">Historia y contexto técnico</p>
        <h2>El Omnifón de Raúl Pavón Sarrelangue</h2>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="Cerrar">✕</button>
    </div>
    <div class="modal-body">
      <p class="modal-lead">
        El <strong>Omnifón</strong> (<em>«todos los sonidos»</em>) es reconocido como el <strong>primer sintetizador analógico controlado por voltaje diseñado y construido en México</strong>, desarrollado de manera independiente en paralelo a los primeros instrumentos de Robert Moog, Donald Buchla, Paolo Ketoff y Erkki Kurenniemi.
      </p>

      <div class="modal-grid">
        <div class="modal-text">
          <h3>1. Pionero y origen (1958–1970)</h3>
          <p>
            Creado por el ingeniero electricista, pionero del cómputo y compositor mexicano <strong>Raúl Pavón Sarrelangue</strong> (1927–2008) —autor de la primera ponencia mexicana de computación en EE. UU. en 1958 y formado en los estudios electroacústicos de Milán y Colonia—, su búsqueda inició tras escuchar música concreta en París en 1958, construyendo primero un teclado de una octava basado en cintas magnéticas en bucle.
          </p>
          <p>
            Entre <strong>1960 y 1964</strong> (fechado en 1960 por Pavón y Ricardo Dal Farra; hacia 1964 por Gabriel Pareyón), Pavón diseñó y construyó el prototipo del Omnifón. Aunque la industria nacional no se interesó en fabricarlo comercialmente, este trabajo desembocó en la fundación en <strong>1970</strong> del primer <strong>Laboratorio de Música Electrónica</strong> de México en el Conservatorio Nacional de Música (CNM), junto con Héctor Quintanar y con el respaldo de Carlos Chávez.
          </p>

          <h3>2. Dos etapas bajo el mismo nombre (y deslinde histórico)</h3>
          <ul>
            <li><strong>El prototipo de los años 60:</strong> Sintetizador sustractivo controlado por voltaje con un oscilador continuo de gran pureza armónica (<code>10 Hz – 20 kHz</code> en ondas senoidal, cuadrada y rampa), generador de ruido blanco, filtro por voltaje, envolvente y teclado.</li>
            <li><strong>El sistema modular de 1981:</strong> En el capítulo IV de su libro fundamental <em>La electrónica en la música… y en el arte</em> (CENIDIM, 1981), Pavón sistematizó el Omnifón como un gabinete modular completo: doble oscilador, modulador anular (<em>Mod. Anular</em>), generador aleatorio (<em>Aleator</em>), filtro por voltaje (<em>Filtro-V</em>), banco de 10 octavas (<em>Filtro-O</em>), reverberador, reloj (<em>Pulsador</em>) y secuenciador analógico de 3×10 pasos.</li>
            <li><strong>Deslinde del Icofón (1976):</strong> Instrumento audiovisual distinto creado posteriormente por Pavón para traducir sonido electrónico en proyecciones cromáticas mediante osciloscopio.</li>
          </ul>

          <h3>3. Sobre esta reconstrucción virtual</h3>
          <p>
            Al tratarse de un desarrollo de taller no comercializado, <strong>no existen esquemáticos electrónicos de circuito ni grabaciones secas certificadas en fuentes públicas</strong>. Esta versión es una <em>reconstrucción históricamente informada en DSP</em>: cada módulo opera a frecuencia de audio en su propio <code>AudioWorkletProcessor</code>, respetando la arquitectura de paneles, rangos y flujo de alambrado documentados por su creador.
          </p>
          <div class="modal-fig-actions" style="margin-top:14px;">
            <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="bar-btn" style="display:inline-flex;text-decoration:none;">
              Abrir Anexo: Investigación Documental Completa (Tablas y Gráficos) →
            </a>
          </div>
        </div>

        <figure class="modal-figure">
          <img src="${imgSrc}" alt="Figura IV.38 Un ejemplo del alambrado en el omnifón — Raúl Pavón, 1981" />
          <figcaption>
            <strong>Figura IV.38 — «Un ejemplo del alambrado en el omnifón»</strong><br />
            Lámina original del libro <em>La electrónica en la música… y en el arte</em> de Raúl Pavón Sarrelangue (SEP / INBA-CENIDIM, México, 1981). En este parche documental, una voz articula la secuencia melódica y la modulación anular a través del banco de octavas, mientras una segunda voz procesa ruido rosa con filtrado programado desde el secuenciador.
            <div class="modal-fig-actions">
              <button type="button" class="bar-btn" data-load-fig>Cargar Preset #1 (Fig. IV.38)</button>
            </div>
          </figcaption>
        </figure>
      </div>

      <div class="modal-footer">
        <span>Recreación virtual desarrollada por <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">Lauro Robles (@laurorobles)</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records</a></span>
        <span>Fuentes: R. Pavón (CENIDIM, 1981) · R. Dal Farra (UQAM, 2006) · M. Rocha Iturbide · M. Matus Lerner (NIME, 2019)</span>
      </div>
    </div>
  `;
}

export function renderManualModal(lang: Lang, hardwareImgSrc: string): string {
  if (lang === 'en') {
    return `
      <div class="modal-header">
        <div>
          <p class="modal-kicker">Interactive Guide & User Manual</p>
          <h2>Omnifón Virtual · Complete Operating Guide</h2>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="Close">✕</button>
      </div>
      <div class="modal-body manual-content">
        <div class="manual-hero">
          <img src="${hardwareImgSrc}" alt="Original Omnifón Hardware Console" class="manual-hero-img" />
          <div class="manual-hero-caption">
            <strong>Recreation vs. Original Hardware:</strong> Front view of the Omnifón synthesizer built by Raúl Pavón Sarrelangue (CENIDIM, Mexico). Notice the exact 14-module layout, panel typography, and control arrangements replicated in this software.
          </div>
        </div>

        <nav class="manual-quick-nav">
          <a href="#man-quickstart">1. Quickstart</a>
          <a href="#man-gestures">2. Controls & Patching</a>
          <a href="#man-modules">3. Module Reference</a>
          <a href="#man-patches">4. 25 Factory Patches</a>
          <a href="#man-vst">5. Native VST3 / AU / Standalone</a>
        </nav>

        <section id="man-quickstart" class="manual-section">
          <h3>1. Quickstart Guide</h3>
          <div class="steps-grid">
            <div class="step-card">
              <span class="step-num">1</span>
              <h4>Power On Audio</h4>
              <p>Click <strong>Power On</strong> in the top bar. The red indicator lamp will illuminate and the Web Audio DSP engine will immediately activate.</p>
            </div>
            <div class="step-card">
              <span class="step-num">2</span>
              <h4>Explore 25 Patches</h4>
              <p>Use the <strong>◀ / ▶</strong> selector or open <strong>Catalog (25)</strong>. Patch #1 is the historic <strong>Fig. IV.38</strong> layout. Choose <strong>2 · Keyboard</strong> or any <em>Keys &amp; Leads</em> patch to play melodies.</p>
            </div>
            <div class="step-card">
              <span class="step-num">3</span>
              <h4>Play Notes</h4>
              <p>Use your mouse on the collapsible 5-octave keybed, computer keys (<kbd>A</kbd>–<kbd>;</kbd>), or connect any USB/Bluetooth MIDI keyboard (Web MIDI auto-detects instantly).</p>
            </div>
          </div>
        </section>

        <section id="man-gestures" class="manual-section">
          <h3>2. Patch Cables & Control Gestures</h3>
          <div class="manual-grid-2col">
            <div class="manual-panel-box">
              <h4>Connecting & Unpatching</h4>
              <ul>
                <li><strong>Draw Cable:</strong> Click & drag from any jack (input or output). Connecting to an already occupied input will replace it cleanly.</li>
                <li><strong>Unplug Cable:</strong> Click and drag from an <em>occupied input jack</em> and release in empty space to remove it.</li>
                <li><strong>Multiple Destinations:</strong> Any output jack can feed multiple inputs simultaneously.</li>
                <li><strong>Dim Cables:</strong> Click <strong>Dim Cables</strong> in the top header to make wires translucent while adjusting knobs.</li>
              </ul>
            </div>
            <div class="manual-panel-box">
              <h4>Knob & Slider Manipulation</h4>
              <ul>
                <li><strong>Knobs:</strong> Drag vertically or use mouse wheel.</li>
                <li><strong>Fine Tune:</strong> Hold <kbd>Shift</kbd> while dragging for high-precision tuning.</li>
                <li><strong>Reset:</strong> Double-click any knob or slider to return to its default position.</li>
                <li><strong>O-Filter Sliders:</strong> Horizontal faders control 10 individual octave bands plus Master Sum.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="man-modules" class="manual-section">
          <h3>3. Visual Module Reference (14 Units)</h3>
          
          <div class="module-cards-flow">
            <div class="module-card">
              <div class="module-badge">Row 1 · Audio & FX</div>
              <h4>ENVOLVEDOR (VCA)</h4>
              <p>Voltage-controlled dual amplifier. <code>Entrada 1</code> sets baseline bleed; <code>Entrada 2</code> sets dynamic gain governed by envelope CV.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 1 · Random</div>
              <h4>ALEATOR (Random S&H)</h4>
              <p>Stepped & smooth voltage generator. Oscillates autonomously or samples new values upon incoming pulse triggers.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 1 · FX</div>
              <h4>MOD. ANULAR (Ring Modulator)</h4>
              <p>Four-quadrant analog multiplier creating metallic sidebands and inharmonic bell partials with internal or external carrier.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 1 · Source</div>
              <h4>RUIDOR (Noise Source)</h4>
              <p>Calibrated noise generator providing simultaneous flat <strong>White</strong> and −3dB/oct <strong>Pink</strong> noise outputs.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 1 · FX</div>
              <h4>REVERBERAL (Dual Spring Reverb)</h4>
              <p>Summing reverb processor with dedicated <code>intensidad</code> (wet/dry depth) and <code>tiempo</code> (dispersion decay) controls.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 2 · Modulation</div>
              <h4>INTEGRADOR ENVOLV. (Trapezoidal Env)</h4>
              <p>3-stage envelope: <code>ataque</code>, <code>duración</code> (hold), and <code>decaimiento</code> (decay). Toggle <code>ext.</code> for gate triggers or <code>int.</code> for continuous trapezoidal LFO cycling.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 2 · Audio Core</div>
              <h4>OSCILADOR 1 & 2 (Dual VCOs)</h4>
              <p>Continuous 5Hz–20kHz oscillators with Sine (<code>∿</code>), Triangle (<code>∧</code>), Ramp (<code>⩘</code>), and Variable Pulse (<code>⊓</code>). Includes linear/exponential FM inputs with Direct/Rectified selector.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 2 · Filter</div>
              <h4>FILTRO-V (Voltage-Controlled Filter)</h4>
              <p>State-variable filter with simultaneous Low-pass (<code>baj.</code>), High-pass (<code>alt.</code>), and Band-pass (<code>banda</code>) outputs, resonance bandwidth control, and center CV modulation.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 2 · Filter Bank</div>
              <h4>FILTRO-O (10-Band Octave Bank)</h4>
              <p>Fixed-Q inductor-style filter bank at 25, 50, 100, 200, 400, 800, 1.6k, 3.2k, 6.5k, and 13kHz, each with individual direct output tap and master Sum slider.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 3 · Timing</div>
              <h4>PULSADOR (Master Clock)</h4>
              <p>Variable pulse train generator (0.1Hz – 40Hz) with Start/Stop push buttons, pulse width CV, and anti-phase inverted pulse output.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Row 3 · Matrix</div>
              <h4>S E C U E N C I A D O R (3×10 Sequencer)</h4>
              <p>10-step, 3-row CV matrix. Row 1 is quantized to musical semitones; Rows 2 & 3 provide continuous microtonal voltages. Jump/loop any step by cabling step outputs to <code>reinicio</code>.</p>
            </div>

            <div class="module-card">
              <div class="module-badge">Bottom · Input & Output</div>
              <h4>TECLADO & SALIDA</h4>
              <p>5-octave keybed with adjustable glide portamento and pitch CV + gate. Master output stage includes volume limiter and real-time CRT-style oscilloscope.</p>
            </div>
          </div>
        </section>

        <section id="man-patches" class="manual-section">
          <h3>4. 25 Categorized Factory Patches</h3>
          <div class="patches-overview-grid">
            <div class="patch-guide-item">
              <strong>Historical (#1, #9, #10):</strong> <code>1 · Fig. IV.38</code> (Raúl Pavón’s 1981 book patch), <code>9 · Prototipo 60s</code> (dry 1960–64 lab voice), and <code>10 · CNM Studio 70</code>.
            </div>
            <div class="patch-guide-item">
              <strong>Keys &amp; Leads (#2, #11–#14):</strong> <code>2 · Keyboard</code>, <code>11 · Brass Lead</code>, <code>12 · Theremin</code>, <code>13 · Octave Organ</code>, and <code>14 · Breath Flute</code>.
            </div>
            <div class="patch-guide-item">
              <strong>Bass &amp; Sequences (#3, #15–#18):</strong> <code>3 · 8-Step Bass</code>, <code>15 · 10-Step Berlin</code>, <code>16 · 6-Step Groove</code>, <code>17 · Sub Bass</code>, and <code>18 · Crystal Arp</code>.
            </div>
            <div class="patch-guide-item">
              <strong>Bells &amp; Percussion (#4, #7, #19–#21):</strong> <code>4 · Ring Bells</code>, <code>7 · Percussion</code>, <code>19 · Ring Gamelan</code>, <code>20 · Wood Marimba</code>, and <code>21 · Industrial Pulse</code>.
            </div>
            <div class="patch-guide-item">
              <strong>Drones, Formants &amp; Generative (#5, #6, #8, #22–#25):</strong> <code>5 · Random</code>, <code>6 · Formants</code>, <code>8 · Cosmos</code>, <code>22 · Open Choir</code>, <code>23 · Solar Wind</code>, <code>24 · Electronic Rain</code>, and <code>25 · FM Chaos</code>.
            </div>
          </div>
        </section>

        <section id="man-vst" class="manual-section">
          <h3>5. Native Plugin &amp; Standalone (macOS, Windows &amp; Linux)</h3>
          <p>
            Omnifón v2.1 is available as a 100% native C++20 / JUCE 8 plugin and standalone instrument (<strong>VST3, Audio Unit &amp; Standalone</strong> under manufacturer <code>Extasis Records</code>) with photorealistic hardware graphics, all 25 patches, MIDI CC, and host <strong>DAW Sync</strong> (BPM/PPQ + Transport). Download verified builds for <strong>macOS Universal, Windows x64, and Linux x64</strong> from <a href="https://github.com/laurorobles/Omnifon/releases/latest" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.
          </p>
        </section>

        <div class="modal-footer">
          <span>Omnifón Virtual created by <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">Lauro Robles (@laurorobles)</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records</a></span>
          <span>Source Code: <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">github.com/laurorobles/Omnifon</a></span>
        </div>
      </div>
    `;
  }

  return `
    <div class="modal-header">
      <div>
        <p class="modal-kicker">Guía interactiva y manual de usuario</p>
        <h2>Omnifón Virtual · Manual Completo de Uso</h2>
      </div>
      <button type="button" class="modal-close" data-close-modal aria-label="Cerrar">✕</button>
    </div>
    <div class="modal-body manual-content">
      <div class="manual-hero">
        <img src="${hardwareImgSrc}" alt="Gabinete original del Omnifón de Raúl Pavón" class="manual-hero-img" />
        <div class="manual-hero-caption">
          <strong>Aparato original vs. Recreación virtual:</strong> Fotografía frontal del sintetizador Omnifón construido por Raúl Pavón Sarrelangue (CENIDIM, México). Observa la correspondencia idéntica de sus 14 módulos, tipografías, selectores y controles reproducidos en esta recreación.
        </div>
      </div>

      <nav class="manual-quick-nav">
        <a href="#man-quickstart">1. Inicio rápido</a>
        <a href="#man-gestures">2. Cables y controles</a>
        <a href="#man-modules">3. Módulos explicados</a>
        <a href="#man-patches">4. Los 25 parches</a>
        <a href="#man-vst">5. Plugin Nativo Mac/Win/Linux</a>
      </nav>

      <section id="man-quickstart" class="manual-section">
        <h3>1. Inicio rápido en 3 pasos</h3>
        <div class="steps-grid">
          <div class="step-card">
            <span class="step-num">1</span>
            <h4>Encender el audio</h4>
            <p>Haz clic en el botón <strong>Encender</strong> en la barra superior. La lámpara roja se iluminará y el motor de síntesis Web Audio comenzará a sonar de inmediato.</p>
          </div>
          <div class="step-card">
            <span class="step-num">2</span>
            <h4>Explorar los 25 parches</h4>
            <p>Usa el navegador <strong>◀ / ▶</strong> o abre el <strong>Catálogo (25)</strong> organizado en 5 categorías. El preset #1 es la <strong>Fig. IV.38</strong> original de 1981; para tocar melodías libres elige <strong>2 · Teclado</strong>.</p>
          </div>
          <div class="step-card">
            <span class="step-num">3</span>
            <h4>Tocar notas y experimentar</h4>
            <p>Toca con el ratón o pantalla táctil en el teclado ocultable de 5 octavas, usa tu teclado (<kbd>A</kbd>–<kbd>Ñ</kbd>) o conecta un controlador MIDI USB (se detecta automáticamente).</p>
          </div>
        </div>
      </section>

      <section id="man-gestures" class="manual-section">
        <h3>2. Alambrado de cables y gestos de control</h3>
        <div class="manual-grid-2col">
          <div class="manual-panel-box">
            <h4>Conexión y desconexión de cables</h4>
            <ul>
              <li><strong>Tender un cable:</strong> Haz clic y arrastra desde cualquier conector (entrada o salida). Al soltar sobre otro conector compatible se enlazará automáticamente.</li>
              <li><strong>Desenchufar / mover:</strong> Haz clic sobre una <em>entrada ocupada</em> y arrastra. Si sueltas en un área vacía el cable se elimina; si lo llevas a otra entrada se reubica.</li>
              <li><strong>Múltiples destinos:</strong> Una sola salida puede alimentar simultáneamente varias entradas (distribución pasiva mult).</li>
              <li><strong>Atenuar cables:</strong> Pulsa el botón <strong>Atenuar cables</strong> en la barra superior para hacer transparentes los cables y poder ver y ajustar perillas con total comodidad.</li>
            </ul>
          </div>
          <div class="manual-panel-box">
            <h4>Perillas, deslizadores y pulsadores</h4>
            <ul>
              <li><strong>Perillas (knobs):</strong> Arrastre vertical continuo o rueda del ratón. Tienen diseño analógico estriado en negro mate y blanco crema.</li>
              <li><strong>Ajuste fino:</strong> Mantén pulsada la tecla <kbd>Shift</kbd> mientras arrastras para ajuste micrométrico.</li>
              <li><strong>Restablecer:</strong> Haz <strong>doble clic</strong> en cualquier perilla o deslizador para devolverlo a su valor calibrado inicial.</li>
              <li><strong>Deslizadores (Filtro-O):</strong> Arrastre horizontal para calibrar individualmente las 10 bandas de octava y la suma general.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="man-modules" class="manual-section">
        <h3>3. Guía visual de los 14 módulos</h3>
        
        <div class="module-cards-flow">
          <div class="module-card">
            <div class="module-badge">Fila 1 · Audio y Dinámica</div>
            <h4>ENVOLVEDOR (VCA)</h4>
            <p>Amplificador controlado por voltaje. <code>Entrada 1</code> define la fuga o volumen directo constante; <code>Entrada 2</code> modula la ganancia dinámica mediante voltaje de envolvente.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 1 · Aleatoriedad</div>
            <h4>ALEATOR (Sample & Hold)</h4>
            <p>Generador aleatorio de doble salida: <code>Escalón</code> (voltajes discretos escalonados) y <code>Suave</code> (curva continua filtrada). Oscila de forma autónoma o sincronizado a reloj externo.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 1 · Efectos</div>
            <h4>MOD. ANULAR (Ring Modulator)</h4>
            <p>Multiplicador analógico de cuatro cuadrantes. Produce timbres metálicos, campanas y parciales inarmónicos combinando señales externas o su portadora interna de 220 Hz.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 1 · Fuentes</div>
            <h4>RUIDOR (Generador de Ruido)</h4>
            <p>Fuente de ruido térmico calibrado con salidas simultáneas de <strong>ruido blanco</strong> (espectro plano uniforme) y <strong>ruido rosa</strong> (−3 dB/octava, ideal para percusiones o viento).</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 1 · Acústica</div>
            <h4>REVERBERAL (Reverberador Doble)</h4>
            <p>Unidad de reverberación con 2 entradas sumadas, control de <code>intensidad</code> (mezcla seca/procesada) y <code>tiempo</code> (longitud de decaimiento espacial en sala).</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 2 · Envolventes</div>
            <h4>INTEGRADOR ENVOLV. (Generador Trapezoidal)</h4>
            <p>Generador de envolvente de 3 fases: <code>ataque</code>, <code>duración</code> (retención en pico) y <code>decaimiento</code>. El selector <code>ext./int.</code> conmuta entre disparo por pulso o bucle LFO autónomo.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 2 · Núcleo Sonoro</div>
            <h4>OSCILADOR 1 y 2 (Doble VCO)</h4>
            <p>Generadores continuos de 5 Hz a 20 kHz con salidas simultáneas Senoidal (<code>∿</code>), Triangular (<code>∧</code>), Rampa (<code>⩘</code>) y Pulso (<code>⊓</code>) con ancho de pulso variable. Incluyen FM directa o rectificada.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 2 · Filtrado</div>
            <h4>FILTRO-V (Filtro por Voltaje)</h4>
            <p>Filtro de estado variable con salidas simultáneas Pasa-Bajos (<code>baj.</code>), Pasa-Altos (<code>alt.</code>) y Pasa-Banda (<code>banda</code>), resonancia controlada por voltaje y perilla de frecuencia <code>Centro</code>.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 2 · Banco Espectral</div>
            <h4>FILTRO-O (Banco de 10 Octavas)</h4>
            <p>Banco fijo de filtros ecualizadores centrados en 25, 50, 100, 200, 400, 800, 1.6k, 3.2k, 6.5k y 13 kHz. Cada banda tiene salida directa propia y un fader de mezcla maestra <code>Suma</code>.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 3 · Reloj</div>
            <h4>PULSADOR (Reloj Maestro)</h4>
            <p>Generador de tren de pulsos (0.1 a 40 Hz) con botones metálicos de marcha/paro (<code>inicio</code> / <code>fin</code>), control de ancho de pulso y salida invertida en antifase.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Fila 3 · Programación</div>
            <h4>S E C U E N C I A D O R (Matriz de 3 × 10 Pasos)</h4>
            <p>Secuenciador analógico de 10 pasos con 3 filas de perillas. La Fila 1 está cuantizada musicalmente en semitonos; Filas 2 y 3 entregan voltajes continuos. Permite crear bucles de cualquier longitud conectando el paso deseado a <code>reinicio</code>.</p>
          </div>

          <div class="module-card">
            <div class="module-badge">Consola Inferior · Control y Salida</div>
            <h4>TECLADO y SALIDA</h4>
            <p>Teclado de 5 octavas con portamento deslizable suave y salidas de voltaje y compuerta. La etapa de salida maestra integra control de volumen, limitador suave y un osciloscopio en tiempo real estilo CRT.</p>
          </div>
        </div>
      </section>

      <section id="man-patches" class="manual-section">
        <h3>4. Catálogo de 25 parches categorizados</h3>
        <div class="patches-overview-grid">
          <div class="patch-guide-item">
            <strong>Históricos (#1, #9, #10):</strong> <code>1 · Fig. IV.38</code> (alambrado original del libro de Pavón, 1981), <code>9 · Prototipo 60s</code> (voz seca c. 1960–64) y <code>10 · Estudio CNM 70</code>.
          </div>
          <div class="patch-guide-item">
            <strong>Teclado y Solistas (#2, #11–#14):</strong> <code>2 · Teclado</code>, <code>11 · Solista Bronce</code>, <code>12 · Theremin</code>, <code>13 · Órgano Octavas</code> y <code>14 · Flauta Concreta</code>.
          </div>
          <div class="patch-guide-item">
            <strong>Bajos y Secuencias (#3, #15–#18):</strong> <code>3 · Bajo 8p</code>, <code>15 · Secuencia 10p</code>, <code>16 · Polirritmia 6p</code>, <code>17 · Bajo Subarmónico</code> y <code>18 · Arpegio Cristal</code>.
          </div>
          <div class="patch-guide-item">
            <strong>Metalofonía y Percusión (#4, #7, #19–#21):</strong> <code>4 · Campanas</code>, <code>7 · Percusión</code>, <code>19 · Gamelán Anular</code>, <code>20 · Marimba Madera</code> y <code>21 · Pulso Industrial</code>.
          </div>
          <div class="patch-guide-item">
            <strong>Drones, Formantes y Generativos (#5, #6, #8, #22–#25):</strong> <code>5 · Aleatorio</code>, <code>6 · Formantes</code>, <code>8 · Cosmos</code>, <code>22 · Coro Abierto</code>, <code>23 · Viento Estelar</code>, <code>24 · Lluvia Electrónica</code> y <code>25 · Caos FM</code>.
          </div>
        </div>
      </section>

      <section id="man-vst" class="manual-section">
        <h3>5. Plugin Nativo VST3 / AU / Standalone (macOS, Windows y Linux)</h3>
        <p>
          Omnifón v2.1 cuenta con versión nativa en C++20 / JUCE 8 para estaciones de trabajo (Ableton Live, Logic Pro, Reaper, Bitwig, FL Studio) bajo el fabricante <code>Extasis Records</code> en formatos <strong>VST3, Audio Unit (AU) y Standalone</strong>, con panel fotorrealista, los 25 parches, MIDI CC y sincronización <strong>DAW Sync</strong> (BPM/PPQ + Transport). Descarga los instaladores verificados para <strong>macOS Universal, Windows x64 y Linux x64</strong> en <a href="https://github.com/laurorobles/Omnifon/releases/latest" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.
        </p>
      </section>

      <div class="modal-footer">
        <span>Omnifón Virtual desarrollado por <a href="https://laurorobles.github.io/" target="_blank" rel="noopener noreferrer">Lauro Robles (@laurorobles)</a> · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records</a></span>
        <span>Código fuente y documentación: <a href="https://github.com/laurorobles/Omnifon" target="_blank" rel="noopener noreferrer">github.com/laurorobles/Omnifon</a></span>
      </div>
    </div>
  `;
}

export function renderHeroBanner(lang: Lang): string {
  if (lang === 'en') {
    return `
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="hero-kicker">Mexican Electroacoustic Heritage · c. 1960–1981 · Open Source MIT</p>
          <h2 class="hero-title">Mexico’s First Analog Synthesizer — Reborn Across Web, DAW &amp; Eurorack.</h2>
          <p class="hero-lead">
            Historically informed DSP reconstruction of <strong>Raúl Pavón Sarrelangue’s Omnifón</strong> (CENIDIM, 1981).
            Play instantly in your browser, load the native 64-bit <strong>VST3 / AU / Standalone</strong> plugin in your DAW, or patch all <strong>12 polyphonic modules</strong> inside <strong>VCV Rack 2</strong> and <strong>DISTRHO Cardinal</strong>.
          </p>
          <div class="hero-ctas">
            <button type="button" class="hero-btn hero-btn-primary" data-hero-play>
              <span class="hero-play-dot"></span> Play Live in Browser
            </button>
            <a href="#ediciones" class="hero-btn hero-btn-secondary">⬇ Download VST3 / AU · Mac · Win · Linux</a>
            <a href="#ediciones" class="hero-btn hero-btn-secondary">⬇ VCV Rack 2 &amp; Cardinal (12 Modules)</a>
            <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="hero-btn hero-btn-ghost">📖 Documentary Research →</a>
          </div>
        </div>
        <div class="hero-metrics" aria-label="Technical specifications">
          <div class="metric-card">
            <span class="metric-val">14</span>
            <span class="metric-lbl">Audio-Rate DSP Modules</span>
          </div>
          <div class="metric-card">
            <span class="metric-val">25</span>
            <span class="metric-lbl">Categorized Factory Patches</span>
          </div>
          <div class="metric-card">
            <span class="metric-val">12</span>
            <span class="metric-lbl">16-Voice VCV / Cardinal Modules</span>
          </div>
          <div class="metric-card">
            <span class="metric-val">4</span>
            <span class="metric-lbl">Synced Open-Source Editions</span>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker">Patrimonio Sonoro Mexicano · c. 1960–1981 · Código Abierto MIT</p>
        <h2 class="hero-title">El primer sintetizador analógico mexicano — vivo en tu navegador, tu DAW y tu rack modular.</h2>
        <p class="hero-lead">
          Reconstrucción modular históricamente informada en DSP del <strong>Omnifón</strong> del Ing. <strong>Raúl Pavón Sarrelangue</strong> (CENIDIM, 1981).
          Tócalo ahora mismo aquí abajo, intégralo en tu estudio como plugin nativo <strong>VST3 / AU / Standalone</strong>, o parchea sus <strong>12 módulos polifónicos</strong> en <strong>VCV Rack 2</strong> y <strong>DISTRHO Cardinal</strong>.
        </p>
        <div class="hero-ctas">
          <button type="button" class="hero-btn hero-btn-primary" data-hero-play>
            <span class="hero-play-dot"></span> Encender y Tocar Ahora
          </button>
          <a href="#ediciones" class="hero-btn hero-btn-secondary">⬇ Descargar VST3 / AU · Mac · Win · Linux</a>
          <a href="#ediciones" class="hero-btn hero-btn-secondary">⬇ VCV Rack 2 y Cardinal (12 Módulos)</a>
          <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="hero-btn hero-btn-ghost">📖 Investigación Documental →</a>
        </div>
      </div>
      <div class="hero-metrics" aria-label="Especificaciones técnicas">
        <div class="metric-card">
          <span class="metric-val">14</span>
          <span class="metric-lbl">Módulos DSP en Tiempo Real</span>
        </div>
        <div class="metric-card">
          <span class="metric-val">25</span>
          <span class="metric-lbl">Parches Categorizados</span>
        </div>
        <div class="metric-card">
          <span class="metric-val">12</span>
          <span class="metric-lbl">Módulos VCV / Cardinal (16 voces)</span>
        </div>
        <div class="metric-card">
          <span class="metric-val">4</span>
          <span class="metric-lbl">Ediciones Sincronizadas</span>
        </div>
      </div>
    </div>
  `;
}

export function renderProjectShowcase(lang: Lang, baseUrl: string): string {
  const rel = 'https://github.com/laurorobles/Omnifon/releases/download/v2.1.0';
  const imgWeb = `${baseUrl}screenshots/omnifon-web-screenshot.png`;
  const imgVst = `${baseUrl}screenshots/omnifon-vst-screenshot.png`;
  const imgVcv = `${baseUrl}screenshots/omnifon-vcv-screenshot.png`;
  const imgCard = `${baseUrl}screenshots/omnifon-cardinal-screenshot.png`;
  const imgHw = `${baseUrl}omnifon-hardware.jpg`;
  const imgFig = `${baseUrl}fig-iv-38.jpg`;

  if (lang === 'en') {
    return `
      <!-- 1. FOUR EDITIONS & DOWNLOAD HUB -->
      <section id="ediciones" class="showcase-section">
        <div class="section-head">
          <p class="section-kicker">Unified DSP Engine · Release v2.1.0</p>
          <h2>Four Editions. Every Studio Environment.</h2>
          <p class="section-sub">
            All four editions share the exact sample-accurate PolyBLEP &amp; state-variable DSP formulas, 10-band octave filter bank, and Raúl Pavón’s 1981 signal architecture. Click any screenshot to inspect in full resolution.
          </p>
        </div>

        <div class="editions-grid">
          <article class="edition-card">
            <div class="edition-media" data-zoom-img="${imgWeb}" data-zoom-caption="Omnifón Virtual — Interactive Web Audio & Web MIDI Cabinet">
              <span class="edition-tag">01 · Browser Edition</span>
              <img src="${imgWeb}" alt="Omnifón Virtual Web Audio Edition" loading="lazy" />
              <span class="zoom-hint">🔍 Click to enlarge</span>
            </div>
            <div class="edition-body">
              <h3>Omnifón Virtual · Web Audio &amp; Web MIDI</h3>
              <p>Zero-install modular cabinet running 14 dedicated <code>AudioWorkletProcessor</code> threads at native sample rate, with draggable catenary cables, 25 categorized patches, bilingual UI (<code>ES / EN</code>), QWERTY, and USB MIDI.</p>
              <div class="dl-pills">
                <a href="#instrumento" class="dl-pill dl-pill-accent">▶ Play Above on This Page</a>
                <button type="button" class="dl-pill" data-open-manual-inline>📖 Open Illustrated Manual</button>
              </div>
            </div>
          </article>

          <article class="edition-card">
            <div class="edition-media" data-zoom-img="${imgVst}" data-zoom-caption="Omnifón Native VST3 / AU / Standalone Plugin (C++20 / JUCE 8)">
              <span class="edition-tag">02 · DAW &amp; Desktop Native</span>
              <img src="${imgVst}" alt="Omnifón Native VST3 AU Standalone Plugin" loading="lazy" />
              <span class="zoom-hint">🔍 Click to enlarge</span>
            </div>
            <div class="edition-body">
              <h3>Native Plugin · VST3 / AU / Standalone</h3>
              <p>100% pure C++20 / JUCE 8 hardware-rendered GUI (no WebView dependencies), 25 factory patches, host <strong>DAW Sync</strong> (BPM/PPQ + Transport), MIDI CC mapping, and CRT phosphor oscilloscope under manufacturer <code>Extasis Records</code>.</p>
              <div class="dl-pills">
                <a href="${rel}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip" class="dl-pill dl-pill-accent">⬇ macOS Universal (VST3·AU·App)</a>
                <a href="${rel}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip" class="dl-pill dl-pill-accent">⬇ Windows x64 (VST3·Exe)</a>
                <a href="${rel}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip" class="dl-pill dl-pill-accent">⬇ Linux x64 (VST3·ALSA/JACK)</a>
              </div>
            </div>
          </article>

          <article class="edition-card">
            <div class="edition-media" data-zoom-img="${imgVcv}" data-zoom-caption="ExtasisRecords-Omnifon in VCV Rack 2 (12 Modules · Brushed Aluminum)">
              <span class="edition-tag">03 · Eurorack Modular</span>
              <img src="${imgVcv}" alt="Omnifón 12-Module Collection in VCV Rack 2" loading="lazy" />
              <span class="zoom-hint">🔍 Click to enlarge</span>
            </div>
            <div class="edition-body">
              <h3>VCV Rack 2 Collection · 12 Eurorack Modules</h3>
              <p>Unlocks Pavón’s 11 individual 1981 modules for cross-patching across your Eurorack system—with <strong>16-voice polyphony</strong>, 10 direct octave outputs on <code>Filtro-O</code>, vocal presets (<code>.vcvm</code>), <code>Fig. IV.38</code> selection (<code>.vcvs</code>), plus the all-in-one <strong>Omnifón 60</strong> voice.</p>
              <div class="dl-pills">
                <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-mac-arm64.vcvplugin" class="dl-pill">⬇ macOS ARM64 (.vcvplugin)</a>
                <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-mac-x64.vcvplugin" class="dl-pill">⬇ macOS Intel (.vcvplugin)</a>
                <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-win-x64.vcvplugin" class="dl-pill">⬇ Windows x64 (.vcvplugin)</a>
                <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-lin-x64.vcvplugin" class="dl-pill">⬇ Linux x64 (.vcvplugin)</a>
              </div>
            </div>
          </article>

          <article class="edition-card">
            <div class="edition-media" data-zoom-img="${imgCard}" data-zoom-caption="Omnifón Dark Anodized Studio Edition in DISTRHO Cardinal">
              <span class="edition-tag">04 · FOSS Dark Studio</span>
              <img src="${imgCard}" alt="Omnifón Dark Edition in DISTRHO Cardinal" loading="lazy" />
              <span class="zoom-hint">🔍 Click to enlarge</span>
            </div>
            <div class="edition-body">
              <h3>DISTRHO Cardinal · Dark Anodized Edition</h3>
              <p>Engineered with 100% pure-vector NanoVG <code>&lt;path&gt;</code> panels (both Light Brushed Aluminum and Dark Studio Anodized themes), strict C++11 compatibility, zero external dependencies, and FOSS <code>MIT</code> licensing ready for Cardinal.</p>
              <div class="dl-pills">
                <a href="https://github.com/laurorobles/Omnifon/tree/main/vcv" target="_blank" rel="noopener noreferrer" class="dl-pill">📦 Source Tree (vcv/)</a>
                <a href="https://github.com/laurorobles/Omnifon/blob/main/docs/ROADMAP_VCV_CARDINAL.md" target="_blank" rel="noopener noreferrer" class="dl-pill">📐 VCV &amp; Cardinal Architecture</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 2. GUIDED SOUND TOUR & MODULE ARCHITECTURE -->
      <section id="modulos" class="showcase-section">
        <div class="section-head">
          <p class="section-kicker">Interactive Sound Tour &amp; Hardware Topology</p>
          <h2>Audition Iconic Patches Live &amp; Explore the Architecture</h2>
          <p class="section-sub">
            Click any patch card below to cable it instantly on the live synthesizer above and start listening.
          </p>
        </div>

        <div class="sound-tour-grid">
          <button type="button" class="tour-card" data-audition-patch="fig-iv-38">
            <span class="tour-cat">Historical · 1981 Book</span>
            <h4>1 · Fig. IV.38</h4>
            <p>Raúl Pavón’s original dual-voice wiring diagram: 5-step ring-modulated octave sequence + stepped bandpass pink noise.</p>
            <span class="tour-cta">▶ Load &amp; Audition Live</span>
          </button>

          <button type="button" class="tour-card" data-audition-patch="prototipo-60s">
            <span class="tour-cat">Historical · c. 1960–64</span>
            <h4>9 · Prototipo 60s</h4>
            <p>Dry laboratory subtractive voice recreating the early 1960s Mexican hardware prototype (playable on keyboard/MIDI).</p>
            <span class="tour-cta">▶ Load &amp; Play Keys</span>
          </button>

          <button type="button" class="tour-card" data-audition-patch="estudio-cnm-1970">
            <span class="tour-cat">Historical · CNM Lab</span>
            <h4>10 · CNM Studio 70</h4>
            <p>Tribute to Mexico’s first Electronic Music Laboratory (1970): detuned dual VCOs into ring modulation &amp; spring reverb.</p>
            <span class="tour-cta">▶ Load &amp; Play Keys</span>
          </button>

          <button type="button" class="tour-card" data-audition-patch="organo-octavas">
            <span class="tour-cat">Keys &amp; Spectral Bank</span>
            <h4>13 · Octave Organ</h4>
            <p>Uses all 10 sliders of the <code>Filtro-O</code> octave bank (25 Hz–13 kHz) like harmonic organ drawbars.</p>
            <span class="tour-cta">▶ Load &amp; Play Keys</span>
          </button>

          <button type="button" class="tour-card" data-audition-patch="gamelan-anular">
            <span class="tour-cat">Metallophone · 5 Steps</span>
            <h4>19 · Ring Gamelan</h4>
            <p>Inharmonic 5-step metallic sequence via four-quadrant ring modulation and resonant decay.</p>
            <span class="tour-cta">▶ Load &amp; Audition Live</span>
          </button>

          <button type="button" class="tour-card" data-audition-patch="caos-fm">
            <span class="tour-cat">Generative · Cross-FM</span>
            <h4>25 · FM Chaos</h4>
            <p>Cross-coupled rectified FM (<code>rec.</code>) between both oscillators driven by smooth <code>Aleator</code> drift.</p>
            <span class="tour-cta">▶ Load &amp; Audition Live</span>
          </button>
        </div>

        <div class="arch-highlights">
          <div class="arch-box">
            <span class="arch-kicker">Spectral Signature</span>
            <h3>Filtro-O · 10-Band Fixed Octave Bank</h3>
            <p>Inspired by Pavón’s experiments with Danish Brüel &amp; Kjær acoustic analyzers, <code>Filtro-O</code> splits the audible spectrum into 10 octave bands (<code>25 Hz</code> to <code>13 kHz</code>), each with its own individual output jack plus master <code>Corte</code> tilt and <code>Suma</code>.</p>
          </div>
          <div class="arch-box">
            <span class="arch-kicker">Algorithmic Rhythm</span>
            <h3>3×10 Analog Sequencer &amp; Step Jumpers</h3>
            <p>Features 30 rotary potentiometers (quantized 1V/oct Row 1 + continuous CV Rows 2 &amp; 3), 10 gate switches, and 10 per-step trigger outputs—patch any step N+1 back to <code>reinicio</code> for instant polymetric loops.</p>
          </div>
          <div class="arch-box">
            <span class="arch-kicker">Laboratory Purity</span>
            <h3>Dual 5 Hz–20 kHz VCOs &amp; Trapezoid Integrator</h3>
            <p>Pavón emphasized wave purity spanning nearly 11 continuous octaves with Direct and Half-Wave Rectified FM (<code>dir./rec.</code>), paired with an exponential Attack–Hold–Decay trapezoidal generator capable of LFO self-cycling (<code>int.</code>).</p>
          </div>
        </div>
      </section>

      <!-- 3. HISTORICAL TIMELINE & HARDWARE COMPARISON -->
      <section id="historia" class="showcase-section">
        <div class="section-head">
          <p class="section-kicker">Historical Chronology &amp; Archival Rigor</p>
          <h2>Raúl Pavón Sarrelangue &amp; the Birth of Synthesis in Mexico</h2>
          <p class="section-sub">
            Developed independently alongside pioneers Robert Moog, Donald Buchla, Paolo Ketoff, and Erkki Kurenniemi.
          </p>
        </div>

        <div class="history-layout">
          <div class="timeline">
            <div class="tl-item">
              <span class="tl-year">1958</span>
              <div>
                <h4>Computing Pioneer &amp; Paris Musique Concrète</h4>
                <p>Electrical engineer Raúl Pavón (1927–2008) presents Mexico’s first computing paper in the U.S., hears <em>musique concrète</em> at Radio France in Paris, and builds a 1-octave magnetic tape-loop keyboard.</p>
              </div>
            </div>
            <div class="tl-item">
              <span class="tl-year">1960–64</span>
              <div>
                <h4>The First Omnifón Prototype</h4>
                <p>Pavón designs and builds Mexico’s first voltage-controlled analog synthesizer (dated 1960 by Pavón and R. Dal Farra; ~1964 by G. Pareyón) featuring a high-purity 10 Hz–20 kHz VCO, white noise, VCF, envelope, and keyboard.</p>
              </div>
            </div>
            <div class="tl-item">
              <span class="tl-year">1970</span>
              <div>
                <h4>Mexico’s First Electronic Music Laboratory (CNM)</h4>
                <p>Alongside composer Héctor Quintanar and backed by Carlos Chávez, Pavón co-founds the Electronic Music Lab at the National Conservatory of Music, training a generation of Mexican composers.</p>
              </div>
            </div>
            <div class="tl-item">
              <span class="tl-year">1976</span>
              <div>
                <h4>The Icofón (Historical Disambiguation)</h4>
                <p>Pavón creates a separate audiovisual laser/oscilloscope color projection instrument—distinct from the Omnifón audio synthesizer.</p>
              </div>
            </div>
            <div class="tl-item">
              <span class="tl-year">1981</span>
              <div>
                <h4>CENIDIM Book &amp; Modular Studio System</h4>
                <p>Publishes <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM), documenting the complete 14-module Omnifón cabinet and the landmark <strong>Figure IV.38</strong> patch.</p>
              </div>
            </div>
            <div class="tl-item">
              <span class="tl-year">2026</span>
              <div>
                <h4>Open-Source Multi-Platform Reconstruction (v2.1)</h4>
                <p>Rebuilt in Web Audio, Native C++20 VST3/AU/Standalone, and 12 Eurorack modules for VCV Rack 2 &amp; Cardinal by <strong>Lauro Robles (@laurorobles)</strong> · <strong>Extasis Records</strong>.</p>
              </div>
            </div>
          </div>

          <div class="archival-plates">
            <figure class="archival-card" data-zoom-img="${imgHw}" data-zoom-caption="Original Omnifón Hardware Cabinet built by Raúl Pavón Sarrelangue (CENIDIM, Mexico)">
              <img src="${imgHw}" alt="Original Omnifón physical hardware cabinet" loading="lazy" />
              <figcaption><strong>Original Hardware Cabinet (CENIDIM, Mexico)</strong> — Physical 14-module aluminum &amp; walnut console built by Ing. Raúl Pavón Sarrelangue.</figcaption>
            </figure>
            <figure class="archival-card" data-zoom-img="${imgFig}" data-zoom-caption="Figure IV.38 — 'Un ejemplo del alambrado en el omnifón' (Raúl Pavón, CENIDIM, 1981)">
              <img src="${imgFig}" alt="Figure IV.38 wiring plate from Raúl Pavón 1981 book" loading="lazy" />
              <figcaption><strong>Figure IV.38 (CENIDIM, 1981)</strong> — Original wiring plate preserved as Default Patch #1 across Web, VST, and VCV Rack.</figcaption>
            </figure>
            <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="research-banner-link">
              <span>📚 Read the Complete Documentary Research Annex (Tables, Primary Sources &amp; DSP Criteria)</span>
              <strong>Open Annex →</strong>
            </a>
          </div>
        </div>
      </section>

      <!-- 4. CREDITS, AI ENGINEERING & ACADEMIC CITATION -->
      <footer id="creditos" class="site-footer-showcase">
        <div class="credits-grid">
          <div>
            <p class="section-kicker">Credits &amp; Authorship</p>
            <h3>Omnifón · Open Heritage Project</h3>
            <ul class="credits-list">
              <li><strong>Original Instrument &amp; 1981 Documentation:</strong> Ing. Raúl Pavón Sarrelangue (1927–2008), <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM, Mexico City, 1981).</li>
              <li><strong>Research, DSP Architecture &amp; Virtual Interfaces:</strong> Lauro Robles (<a href="https://www.instagram.com/laurorobles/" target="_blank" rel="noopener noreferrer">@laurorobles</a>) · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records (@extasisrecords)</a>.</li>
              <li><strong>Methodological Note &amp; License:</strong> Historically informed DSP reconstruction (no circuit schematics exist in public archives). Released under the <a href="https://github.com/laurorobles/Omnifon/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT License</a>.</li>
            </ul>
          </div>
          <div class="citation-box">
            <div class="citation-head">
              <strong>Academic Citation (APA / CITATION.cff)</strong>
              <button type="button" class="bar-btn" data-copy-citation>Copy Citation</button>
            </div>
            <pre id="citation-text">Robles, L. (2026). Omnifón: Historically informed modular DSP reconstruction across Web Audio, Native VST3/AU, VCV Rack 2 &amp; Cardinal (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/ · https://github.com/laurorobles/Omnifon</pre>
          </div>
        </div>
      </footer>
    `;
  }

  return `
    <!-- 1. LAS 4 EDICIONES Y CENTRO DE DESCARGAS -->
    <section id="ediciones" class="showcase-section">
      <div class="section-head">
        <p class="section-kicker">Motor DSP Unificado · Lanzamiento v2.1.0</p>
        <h2>Cuatro Ediciones. Todos los Entornos de Estudio.</h2>
        <p class="section-sub">
          Las cuatro ediciones comparten exactamente el mismo núcleo matemático anti-aliasing PolyBLEP, filtros de estado variable, banco de 10 octavas y arquitectura de paneles de Raúl Pavón (1981). Haz clic en cualquier captura para ampliarla en alta resolución.
        </p>
      </div>

      <div class="editions-grid">
        <article class="edition-card">
          <div class="edition-media" data-zoom-img="${imgWeb}" data-zoom-caption="Omnifón Virtual — Gabinete Interactivo en Web Audio y Web MIDI">
            <span class="edition-tag">01 · Edición Navegador</span>
            <img src="${imgWeb}" alt="Omnifón Virtual en Web Audio" loading="lazy" />
            <span class="zoom-hint">🔍 Clic para ampliar</span>
          </div>
          <div class="edition-body">
            <h3>Omnifón Virtual · Web Audio y Web MIDI</h3>
            <p>Gabinete modular interactivo sin instalación con 14 procesadores <code>AudioWorklet</code> a tasa de muestreo nativa, cables con caída catenaria, 25 parches categorizados, interfaz bilingüe (<code>ES / EN</code>), teclado QWERTY y soporte USB MIDI.</p>
            <div class="dl-pills">
              <a href="#instrumento" class="dl-pill dl-pill-accent">▶ Tocar Arriba en Esta Página</a>
              <button type="button" class="dl-pill" data-open-manual-inline>📖 Abrir Manual Ilustrado</button>
            </div>
          </div>
        </article>

        <article class="edition-card">
          <div class="edition-media" data-zoom-img="${imgVst}" data-zoom-caption="Plugin Nativo Omnifón VST3 / AU / Standalone (C++20 / JUCE 8)">
            <span class="edition-tag">02 · Nativo DAW y Escritorio</span>
            <img src="${imgVst}" alt="Plugin Nativo Omnifón VST3 AU Standalone" loading="lazy" />
            <span class="zoom-hint">🔍 Clic para ampliar</span>
          </div>
          <div class="edition-body">
            <h3>Plugin Nativo · VST3 / AU / Standalone</h3>
            <p>Interfaz fotorrealista 100% nativa en C++20 / JUCE 8 (libre de WebView), con los 25 parches, sincronización <strong>DAW Sync</strong> (BPM/PPQ + Transport), mapa MIDI CC y osciloscopio CRT bajo el fabricante <code>Extasis Records</code>.</p>
            <div class="dl-pills">
              <a href="${rel}/Omnifon-v2.1.0-macOS-Universal-VST3-AU-Standalone.zip" class="dl-pill dl-pill-accent">⬇ macOS Universal (VST3·AU·App)</a>
              <a href="${rel}/Omnifon-v2.1.0-Windows-x64-VST3-Standalone.zip" class="dl-pill dl-pill-accent">⬇ Windows x64 (VST3·Exe)</a>
              <a href="${rel}/Omnifon-v2.1.0-Linux-x64-VST3-Standalone.zip" class="dl-pill dl-pill-accent">⬇ Linux x64 (VST3·ALSA/JACK)</a>
            </div>
          </div>
        </article>

        <article class="edition-card">
          <div class="edition-media" data-zoom-img="${imgVcv}" data-zoom-caption="Colección ExtasisRecords-Omnifon en VCV Rack 2 (12 Módulos · Aluminio Cepillado)">
            <span class="edition-tag">03 · Modular Eurorack</span>
            <img src="${imgVcv}" alt="Colección de 12 módulos Omnifón en VCV Rack 2" loading="lazy" />
            <span class="zoom-hint">🔍 Clic para ampliar</span>
          </div>
          <div class="edition-body">
            <h3>Colección VCV Rack 2 · 12 Módulos Eurorack</h3>
            <p>Libera los 11 módulos de 1981 para interconectarlos con todo el ecosistema Eurorack—con <strong>polifonía de 16 voces</strong>, 10 salidas individuales por octava en <code>Filtro-O</code>, presets vocales (<code>.vcvm</code>), selección <code>Fig. IV.38</code> (<code>.vcvs</code>) y el módulo todo-en-uno <strong>Omnifón 60</strong>.</p>
            <div class="dl-pills">
              <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-mac-arm64.vcvplugin" class="dl-pill">⬇ macOS ARM64 (.vcvplugin)</a>
              <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-mac-x64.vcvplugin" class="dl-pill">⬇ macOS Intel (.vcvplugin)</a>
              <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-win-x64.vcvplugin" class="dl-pill">⬇ Windows x64 (.vcvplugin)</a>
              <a href="${rel}/ExtasisRecords-Omnifon-2.1.0-lin-x64.vcvplugin" class="dl-pill">⬇ Linux x64 (.vcvplugin)</a>
            </div>
          </div>
        </article>

        <article class="edition-card">
          <div class="edition-media" data-zoom-img="${imgCard}" data-zoom-caption="Omnifón Edición Anodizada Oscura en DISTRHO Cardinal">
            <span class="edition-tag">04 · Estudio Oscuro FOSS</span>
            <img src="${imgCard}" alt="Omnifón Edición Oscura en DISTRHO Cardinal" loading="lazy" />
            <span class="zoom-hint">🔍 Clic para ampliar</span>
          </div>
          <div class="edition-body">
            <h3>DISTRHO Cardinal · Edición Estudio Oscuro</h3>
            <p>Construido con paneles SVG 100% vectoriales en curvas <code>&lt;path&gt;</code> para NanoVG (con soporte nativo de paneles claros y oscuros), compatibilidad estricta C++11, cero dependencias externas y licencia libre <code>MIT</code>.</p>
            <div class="dl-pills">
              <a href="https://github.com/laurorobles/Omnifon/tree/main/vcv" target="_blank" rel="noopener noreferrer" class="dl-pill">📦 Código Fuente (vcv/)</a>
              <a href="https://github.com/laurorobles/Omnifon/blob/main/docs/ROADMAP_VCV_CARDINAL.md" target="_blank" rel="noopener noreferrer" class="dl-pill">📐 Arquitectura VCV y Cardinal</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- 2. RECORRIDO SONORO INTERACTIVO Y ARQUITECTURA -->
    <section id="modulos" class="showcase-section">
      <div class="section-head">
        <p class="section-kicker">Audición Guiada en Vivo y Topología</p>
        <h2>Escucha Parches Emblemáticos y Explora su Arquitectura</h2>
        <p class="section-sub">
          Haz clic en cualquiera de estas tarjetas para alambrar automáticamente el parche en el sintetizador de arriba y escucharlo al instante.
        </p>
      </div>

      <div class="sound-tour-grid">
        <button type="button" class="tour-card" data-audition-patch="fig-iv-38">
          <span class="tour-cat">Histórico · Libro 1981</span>
          <h4>1 · Fig. IV.38</h4>
          <p>El alambrado original de doble voz de Raúl Pavón: ciclo de 5 pasos en modulación anular por el banco de octavas + ruido rosa programado.</p>
          <span class="tour-cta">▶ Cargar y Escuchar en Vivo</span>
        </button>

        <button type="button" class="tour-card" data-audition-patch="prototipo-60s">
          <span class="tour-cat">Histórico · c. 1960–64</span>
          <h4>9 · Prototipo 60s</h4>
          <p>Voz sustractiva seca de laboratorio fiel al primer prototipo físico de principios de los años sesenta (tocable con teclado/MIDI).</p>
          <span class="tour-cta">▶ Cargar y Tocar Teclado</span>
        </button>

        <button type="button" class="tour-card" data-audition-patch="estudio-cnm-1970">
          <span class="tour-cat">Histórico · Laboratorio CNM</span>
          <h4>10 · Estudio CNM 70</h4>
          <p>Homenaje al primer Laboratorio de Música Electrónica de México (1970): doble VCO desafinado en anillo con reverberación.</p>
          <span class="tour-cta">▶ Cargar y Tocar Teclado</span>
        </button>

        <button type="button" class="tour-card" data-audition-patch="organo-octavas">
          <span class="tour-cat">Teclado · Banco Espectral</span>
          <h4>13 · Órgano Octavas</h4>
          <p>Esculpe armónicos usando los 10 deslizadores del <code>Filtro-O</code> (25 Hz–13 kHz) como registros de órgano electrónico.</p>
          <span class="tour-cta">▶ Cargar y Tocar Teclado</span>
        </button>

        <button type="button" class="tour-card" data-audition-patch="gamelan-anular">
          <span class="tour-cat">Metalofonía · 5 Pasos</span>
          <h4>19 · Gamelán Anular</h4>
          <p>Metalófono inarmónico de 5 pasos mediante multiplicación en anillo de cuatro cuadrantes y caída resonante.</p>
          <span class="tour-cta">▶ Cargar y Escuchar en Vivo</span>
        </button>

        <button type="button" class="tour-card" data-audition-patch="caos-fm">
          <span class="tour-cat">Generativo · FM Cruzada</span>
          <h4>25 · Caos FM</h4>
          <p>Modulación cruzada extrema entre ambos osciladores con acoplamiento rectificado (<code>rec.</code>) y deriva del <code>Aleator</code>.</p>
          <span class="tour-cta">▶ Cargar y Escuchar en Vivo</span>
        </button>
      </div>

      <div class="arch-highlights">
        <div class="arch-box">
          <span class="arch-kicker">Sello Espectral Único</span>
          <h3>Filtro-O · Banco Fijo de 10 Octavas</h3>
          <p>Inspirado en los filtros acústicos daneses Brüel &amp; Kjær empleados por Pavón, el <code>Filtro-O</code> divide el espectro audible en 10 bandas (<code>25 Hz</code> a <code>13 kHz</code>) con 10 salidas individuales directas, inclinación espectral <code>Corte</code> y mezcla maestra <code>Suma</code>.</p>
        </div>
        <div class="arch-box">
          <span class="arch-kicker">Secuenciación Polimétrica</span>
          <h3>Secuenciador 3×10 con Puentes de Paso</h3>
          <p>Matriz analógica de 30 potenciómetros (Fila 1 cuantizada a semitonos 1V/oct + Filas 2 y 3 continuas), 10 interruptores y 10 salidas de pulso por paso para puentear cualquier etapa a <code>reinicio</code> y fijar ciclos de 1 a 10 tiempos.</p>
        </div>
        <div class="arch-box">
          <span class="arch-kicker">Pureza de Laboratorio</span>
          <h3>Doble VCO (5 Hz–20 kHz) e Integrador Trapezoidal</h3>
          <p>Pavón destacó la pureza armónica de sus ondas a lo largo de casi 11 octavas continuas con FM directa o rectificada (<code>dir./rec.</code>), articuladas por una envolvente exponencial Ataque–Duración–Decaimiento con modo LFO autónomo (<code>int.</code>).</p>
        </div>
      </div>
    </section>

    <!-- 3. CRONOLOGÍA HISTÓRICA Y COMPARATIVA DOCUMENTAL -->
    <section id="historia" class="showcase-section">
      <div class="section-head">
        <p class="section-kicker">Cronología Documental y Rigor Musicológico</p>
        <h2>Raúl Pavón Sarrelangue y el Origen de la Síntesis en México</h2>
        <p class="section-sub">
          Un desarrollo pionero concebido en México en paralelo independiente a Robert Moog, Donald Buchla, Paolo Ketoff y Erkki Kurenniemi.
        </p>
      </div>

      <div class="history-layout">
        <div class="timeline">
          <div class="tl-item">
            <span class="tl-year">1958</span>
            <div>
              <h4>Pionero del Cómputo y Música Concreta en París</h4>
              <p>El ingeniero electricista Raúl Pavón (1927–2008) presenta la primera ponencia mexicana de computación en EE. UU., asiste a un concierto en Radio France en París y construye un teclado de cintas magnéticas en bucle.</p>
            </div>
          </div>
          <div class="tl-item">
            <span class="tl-year">1960–64</span>
            <div>
              <h4>Construcción del Primer Prototipo del Omnifón</h4>
              <p>Diseña y construye el primer sintetizador analógico controlado por voltaje en México (fechado en 1960 por Pavón y R. Dal Farra; hacia 1964 por G. Pareyón) con oscilador puro de 10 Hz–20 kHz, ruido blanco, filtro, envolvente y teclado.</p>
            </div>
          </div>
          <div class="tl-item">
            <span class="tl-year">1970</span>
            <div>
              <h4>Primer Laboratorio de Música Electrónica en México (CNM)</h4>
              <p>Junto con Héctor Quintanar y con apoyo de Carlos Chávez, funda el Laboratorio del Conservatorio Nacional de Música, formando a la primera generación electroacústica del país.</p>
            </div>
          </div>
          <div class="tl-item">
            <span class="tl-year">1976</span>
            <div>
              <h4>El Icofón (Deslinde Histórico)</h4>
              <p>Desarrolla el <em>Icofón</em>, instrumento audiovisual distinto dedicado a proyectar imágenes cromáticas desde el sonido mediante osciloscopio.</p>
            </div>
          </div>
          <div class="tl-item">
            <span class="tl-year">1981</span>
            <div>
              <h4>Libro Fundamental del CENIDIM y Gabinete Modular</h4>
              <p>Publica <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM), sistematizando los 14 módulos del Omnifón y el parche maestro <strong>Figura IV.38</strong>.</p>
            </div>
          </div>
          <div class="tl-item">
            <span class="tl-year">2026</span>
            <div>
              <h4>Ecosistema Abierto Multiplataforma (v2.1)</h4>
              <p>Reconstrucción integral en Web Audio, Plugin Nativo C++20 VST3/AU/Standalone y 12 módulos Eurorack para VCV Rack 2 y Cardinal por <strong>Lauro Robles (@laurorobles)</strong> · <strong>Extasis Records</strong>.</p>
            </div>
          </div>
        </div>

        <div class="archival-plates">
          <figure class="archival-card" data-zoom-img="${imgHw}" data-zoom-caption="Gabinete físico original del Omnifón construido por Raúl Pavón Sarrelangue (CENIDIM, México)">
            <img src="${imgHw}" alt="Fotografía histórica del gabinete original del Omnifón" loading="lazy" />
            <figcaption><strong>Gabinete Original del Omnifón (CENIDIM, México)</strong> — Consola física de 14 placas de aluminio y madera construida por el Ing. Raúl Pavón Sarrelangue.</figcaption>
          </figure>
          <figure class="archival-card" data-zoom-img="${imgFig}" data-zoom-caption="Figura IV.38 — «Un ejemplo del alambrado en el omnifón» (Raúl Pavón, CENIDIM, 1981)">
            <img src="${imgFig}" alt="Lámina original Figura IV.38 del libro de Raúl Pavón de 1981" loading="lazy" />
            <figcaption><strong>Figura IV.38 (CENIDIM, 1981)</strong> — Esquema original de alambrado preservado como Parche #1 en Web, VST y VCV Rack.</figcaption>
          </figure>
          <a href="./investigacion.html" target="_blank" rel="noopener noreferrer" class="research-banner-link">
            <span>📚 Consultar el Anexo de Investigación Documental Completa (Tablas, Fuentes Primarias y Criterios DSP)</span>
            <strong>Abrir Anexo →</strong>
          </a>
        </div>
      </div>
    </section>

    <!-- 4. CRÉDITOS, INGENIERÍA CON IA Y CITACIÓN ACADÉMICA -->
    <footer id="creditos" class="site-footer-showcase">
      <div class="credits-grid">
        <div>
          <p class="section-kicker">Créditos y Autoría</p>
          <h3>Omnifón · Proyecto Abierto de Patrimonio Sonoro</h3>
          <ul class="credits-list">
            <li><strong>Diseño original e investigación pionera (1960–1981):</strong> Ing. Raúl Pavón Sarrelangue (1927–2008), <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM, Ciudad de México, 1981).</li>
            <li><strong>Investigación, arquitectura DSP e interfaces virtuales:</strong> Lauro Robles (<a href="https://www.instagram.com/laurorobles/" target="_blank" rel="noopener noreferrer">@laurorobles</a>) · <a href="https://extasisrecords.bandcamp.com" target="_blank" rel="noopener noreferrer">Extasis Records (@extasisrecords)</a>.</li>
            <li><strong>Nota metodológica y licencia:</strong> Reconstrucción históricamente informada en DSP (no existen esquemáticos electrónicos publicados). Código abierto bajo <a href="https://github.com/laurorobles/Omnifon/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Licencia MIT</a>.</li>
          </ul>
        </div>
        <div class="citation-box">
          <div class="citation-head">
            <strong>Cómo citar este proyecto (APA / CITATION.cff)</strong>
            <button type="button" class="bar-btn" data-copy-citation>Copiar cita</button>
          </div>
          <pre id="citation-text">Robles, L. (2026). Omnifón: Reconstrucción modular históricamente informada en Web Audio, VST3/AU Nativo, VCV Rack 2 y Cardinal (v2.1.0) [Software]. Extasis Records. https://laurorobles.github.io/Omnifon/ · https://github.com/laurorobles/Omnifon</pre>
        </div>
      </div>
    </footer>
  `;
}
