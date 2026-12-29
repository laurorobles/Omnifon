import type { Lang } from './i18n';

export interface ResearchSectionData {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  lead: string;
  html: string;
}

export interface ArchivePhotoItem {
  src: string;
  year: string;
  title: string;
  caption: string;
  source: string;
}

export function getArchivePhotos(lang: Lang, base: string): ArchivePhotoItem[] {
  if (lang === 'en') {
    return [
      {
        src: `${base}archive/omnifon-prototipo-60s.jpg`,
        year: 'c. 1960–1964 · Fig. IV.7',
        title: 'First Omnifón Prototype Chassis (1960s)',
        caption:
          'Historical photograph of Raúl Pavón’s original 1960s vacuum-tube/hybrid Omnifón generator module bearing its embossed Dymo tape labels: “OMNIFON”, “CUADRADA”, “TRIANGULAR”, “SENOIDAL”, and “60 VOLTS MAX.”',
        source: 'R. Pavón (1981, Fig. IV.7) · R. Dal Farra (UQAM, Fig. 23) · M. Matus Lerner (NIME 2019)',
      },
      {
        src: `${base}omnifon-hardware.jpg`,
        year: '1981 · CENIDIM',
        title: '14-Module Omnifón Studio Console',
        caption:
          'Physical 14-module brushed-aluminum and walnut console built by Ing. Raúl Pavón Sarrelangue, integrating dual VCOs, Aleator, Mod. Anular, Ruidor, Filtro-V, 10-band Filtro-O, Reverberal, Pulsador, and 3×10 Secuenciador.',
        source: 'CENIDIM / INBA Historical Documentation (Mexico City, 1981)',
      },
      {
        src: `${base}fig-iv-38.jpg`,
        year: '1981 · Fig. IV.38',
        title: 'Plate IV.38 — “Wiring Example on the Omnifón”',
        caption:
          'Closing plate of Chapter IV in La electrónica en la música… y en el arte (p. 208). Preserved faithfully as Default Patch #1 across Omnifón Virtual, VST3/AU, VCV Rack 2, and Cardinal.',
        source: 'R. Pavón Sarrelangue, La electrónica en la música… y en el arte (SEP / INBA-CENIDIM, 1981)',
      },
      {
        src: `${base}archive/laboratorio-cnm-1970.jpg`,
        year: '1970 · CNM Mexico',
        title: 'First Electronic Music Laboratory in Mexico (CNM)',
        caption:
          'Co-founded in 1970 at the National Conservatory of Music by Raúl Pavón (Technical Director) and composer Héctor Quintanar (Artistic Director) with support from Carlos Chávez—the first studio of its kind in Mexico.',
        source: 'R. Pavón (1981, Fig. IV.8) · R. Dal Farra Archive (Fondation Daniel Langlois / UQAM)',
      },
      {
        src: `${base}archive/libro-pavon-1981.jpg`,
        year: '1981 · Foundational Treatise',
        title: 'La electrónica en la música… y en el arte',
        caption:
          'First comprehensive Spanish-language treatise on electroacoustic music, analog voltage-controlled synthesis, and computer music in Mexico, published by SEP / INBA-CENIDIM in 1981.',
        source: 'INBA Digital Repository (handle 11271/769) · CENIDIM',
      },
      {
        src: `${base}archive/icofon-osciloscopio.jpg`,
        year: '1976–1983 · Disambiguation',
        title: 'Oscilloscope Sound-Forms & the Icofón',
        caption:
          'Lissajous and vector waveforms photographed by Raúl Pavón on an analog oscilloscope. Crucial historical distinction: the audiovisual Icofón (1976) was a separate color-projection instrument distinct from the Omnifón synthesizer.',
        source: 'R. Pavón Sarrelangue · Sul Ponticello / Fotozoom Archive',
      },
    ];
  }

  return [
    {
      src: `${base}archive/omnifon-prototipo-60s.jpg`,
      year: 'c. 1960–1964 · Fig. IV.7',
      title: 'Chasis Original del Prototipo Omnifón (Años 60)',
      caption:
        'Fotografía histórica de los generadores originales del Omnifón construidos por Raúl Pavón en los años sesenta, con sus rótulos Dymo originales: «OMNIFON», «CUADRADA», «TRIANGULAR», «SENOIDAL» y «60 VOLTS MAX.»',
      source: 'R. Pavón (1981, Fig. IV.7) · R. Dal Farra (UQAM, Fig. 23) · M. Matus Lerner (NIME 2019)',
    },
    {
      src: `${base}omnifon-hardware.jpg`,
      year: '1981 · CENIDIM',
      title: 'Gabinete Modular Omnifón de 14 Placas',
      caption:
        'Consola física de aluminio cepillado y madera construida por el Ing. Raúl Pavón Sarrelangue con doble Oscilador, Aleator, Mod. Anular, Ruidor, Filtro-V, Filtro-O de 10 octavas, Reverberal, Pulsador y Secuenciador 3×10.',
      source: 'Acervo documental CENIDIM / INBA (Ciudad de México, 1981)',
    },
    {
      src: `${base}fig-iv-38.jpg`,
      year: '1981 · Fig. IV.38',
      title: 'Figura IV.38 — «Un ejemplo del alambrado en el omnifón»',
      caption:
        'Lámina de cierre del Capítulo IV de La electrónica en la música… y en el arte (p. 208). Preservada fielmente como Parche #1 por defecto en las versiones Web, VST3/AU, VCV Rack 2 y Cardinal.',
      source: 'R. Pavón Sarrelangue, La electrónica en la música… y en el arte (SEP / INBA-CENIDIM, 1981)',
    },
    {
      src: `${base}archive/laboratorio-cnm-1970.jpg`,
      year: '1970 · CNM México',
      title: 'Primer Laboratorio de Música Electrónica en México',
      caption:
        'Fundado en 1970 en el Conservatorio Nacional de Música por Raúl Pavón (dirección técnica e instalación) y Héctor Quintanar (dirección artística) con respaldo de Carlos Chávez.',
      source: 'R. Pavón (1981, Fig. IV.8) · Archivo R. Dal Farra (Fondation Daniel Langlois / UQAM)',
    },
    {
      src: `${base}archive/libro-pavon-1981.jpg`,
      year: '1981 · Tratado Fundacional',
      title: 'Portada de La electrónica en la música… y en el arte',
      caption:
        'Primer gran tratado en español sobre síntesis analógica controlada por voltaje, acústica musical, música concreta y música por computadora editado en México por SEP / INBA-CENIDIM.',
      source: 'Repositorio INBA Digital (handle 11271/769) · CENIDIM',
    },
    {
      src: `${base}archive/icofon-osciloscopio.jpg`,
      year: '1976–1983 · Deslinde Histórico',
      title: 'Ondas en Osciloscopio y Deslinde del Icofón',
      caption:
        'Formas plásticas del sonido fotografiadas por Raúl Pavón en osciloscopio. Permite distinguir con rigor el Omnifón (sintetizador sonoro, 1960–81) del Icofón (instrumento audiovisual cromático creado aparte en 1976).',
      source: 'R. Pavón Sarrelangue · Archivo Sul Ponticello / Fotozoom',
    },
  ];
}

export function getResearchSummary(lang: Lang): {
  kicker: string;
  title: string;
  intro: string;
  pillars: Array<{ tag: string; title: string; body: string }>;
} {
  if (lang === 'en') {
    return {
      kicker: 'Musicological & Technical Research · Executive Introduction',
      title: 'Understanding the Omnifón: History, Architecture & DSP Methodology',
      intro:
        'Designed to introduce the instrument to musicians, researchers, and newcomers alike, our documentary investigation resolves a decisive historical finding: under the name “Omnifón” (“all sounds”) coexist two complementary milestones conceived twenty years apart by Mexican electrical engineer, computing pioneer, and composer Raúl Pavón Sarrelangue (1927–2008).',
      pillars: [
        {
          tag: '01 · Global Pioneer (1960–1964)',
          title: 'Mexico’s First Voltage-Controlled Synthesizer',
          body:
            'After attending a 1958 musique concrète concert at Radio France in Paris and building a 1-octave magnetic tape-loop keyboard, Pavón constructed the first Omnifón prototype between 1960 (Pavón & R. Dal Farra) and c. 1964 (G. Pareyón)—working independently in parallel to Robert Moog, Donald Buchla, Paolo Ketoff (Synket), and Erkki Kurenniemi.',
        },
        {
          tag: '02 · Two Stages Under One Name',
          title: '1960s Subtractive Prototype vs. 1981 Modular Studio',
          body:
            'The 1960s prototype was a compact monophonic subtractive instrument (pure 10 Hz–20 kHz sine/square/ramp VCO, white noise, voltage filter, envelope, keyboard). Twenty years later, in Chapter IV (pp. 163–209) of La electrónica en la música… y en el arte (CENIDIM, 1981), Pavón expanded it into a complete 6-subsystem modular studio.',
        },
        {
          tag: '03 · Critical Historical Disambiguation',
          title: 'Separating Omnifón, Icofón (1976) & Fantasía Cósmica (1984)',
          body:
            'Oral accounts sometimes conflate Pavón’s instruments. The Omnifón is strictly an analog sound synthesizer—distinct from his Danish Brüel & Kjær third-octave polyphonic filter, distinct from the Icofón (1976, an audiovisual color-oscilloscope projector), and prior to Fantasía Cósmica (composed 1982–84 in the CNM Moog/tape studio).',
        },
        {
          tag: '04 · Engineering Transparency',
          title: 'Historically Informed DSP Reconstruction',
          body:
            'Because Mexican manufacturers declined commercial production, no circuit schematics, transistor BOMs, or certified dry recordings survive. Rather than claiming a circuit clone, Omnifón v2.1 models Pavón’s documented laboratory wave purity, exponential RC envelopes, 10-band octave bank, and exact Chapter IV panel topology.',
        },
      ],
    };
  }

  return {
    kicker: 'Investigación Musicológica y Técnica · Resumen Introductorio',
    title: 'Qué es el Omnifón: Historia, Arquitectura y Metodología DSP',
    intro:
      'Pensada tanto para introducir el instrumento a cualquier persona por primera vez como para servir de fuente académica de consulta, nuestra investigación documental resuelve un hallazgo clave: bajo el nombre «Omnifón» («todos los sonidos») coexisten dos hitos complementarios concebidos con veinte años de distancia por el ingeniero electricista, pionero del cómputo y compositor mexicano Raúl Pavón Sarrelangue (1927–2008).',
    pillars: [
      {
        tag: '01 · Pionero Internacional (1960–1964)',
        title: 'El Primer Sintetizador Controlado por Voltaje en México',
        body:
          'Tras asistir en 1958 a un concierto de música concreta en Radio France (París) y construir un teclado de bucles de cinta magnética, Pavón diseñó el primer prototipo del Omnifón entre 1960 (datación de Pavón y R. Dal Farra) y c. 1964 (G. Pareyón), en paralelo independiente a Robert Moog, Donald Buchla, Paolo Ketoff (Synket) y Erkki Kurenniemi.',
      },
      {
        tag: '02 · Dos Etapas Bajo un Mismo Nombre',
        title: 'Del Prototipo Sustractivo al Sistema Modular de 1981',
        body:
          'El prototipo físico de los años 60 reunía un oscilador continuo de alta pureza (10 Hz–20 kHz en ondas senoidal, cuadrada y rampa), ruido blanco, filtro por voltaje, envolvente y teclado. En 1981, en el Capítulo IV (pp. 163–209) de La electrónica en la música… y en el arte (CENIDIM), Pavón lo expandió a un estudio modular completo de 6 subsistemas.',
      },
      {
        tag: '03 · Deslinde Histórico Riguroso',
        title: 'Diferencia frente al Icofón (1976) y Fantasía Cósmica (1984)',
        body:
          'La investigación deslinda el Omnifón de otros dos aparatos posteriores de Pavón: su filtro polifónico por tercios de octava (basado en equipo danés Brüel & Kjær) y el Icofón (1976), instrumento audiovisual para proyectar imágenes cromáticas en osciloscopio. Asimismo aclara que Fantasía Cósmica (1982–84) es posterior al prototipo de los años sesenta.',
      },
      {
        tag: '04 · Transparencia Metodológica',
        title: 'Reconstrucción Históricamente Informada en DSP',
        body:
          'Al no haberse fabricado comercialmente, no existen esquemáticos electrónicos de circuito ni grabaciones secas certificadas del prototipo original. Omnifón v2.1 se plantea honestamente como una reconstrucción históricamente informada en DSP que honra su pureza espectral de laboratorio, curvas exponenciales, banco de 10 octavas y paneles originales en español.',
      },
    ],
  };
}

export function getResearchConsultationTabs(lang: Lang, base: string): ResearchSectionData[] {
  if (lang === 'en') {
    return [
      {
        id: 'cronologia',
        tabLabel: '1. Historical Chronology (1958–1984)',
        kicker: 'Chapter I · Historical Context & Institutional Legacy',
        title: 'Raúl Pavón Sarrelangue & the Birth of Electronic Synthesis in Mexico',
        lead:
          'Dual-trained as an electrical/computing engineer (Mexican Light & Power Co., CFE; author of Mexico’s first computing paper presented at a U.S. national conference in 1958) and composer (guitar studies with Andrés Segovia; electroacoustic training in Milan and Cologne), Pavón embodied what he called “a hybrid generation of scientist-artists.”',
        html: `
          <div class="res-prose-grid">
            <div>
              <h4>Chronological Milestones</h4>
              <ul class="res-timeline-list">
                <li><strong>1958 · Paris & Computing Milestone:</strong> Presents Mexico’s first computer science paper in the U.S.; attends a <em>musique concrète</em> concert at Radio France and builds a 1-octave magnetic tape-loop keyboard (later set aside upon discovering prior tape-keyboard patents akin to Juan Blanco’s Cuban <em>Multiórgano</em>).</li>
                <li><strong>1960–1964 · The First Omnifón Prototype:</strong> Builds Mexico’s first voltage-controlled analog synthesizer (dated <strong>1960</strong> by Pavón in his 1981 treatise and by historian Ricardo Dal Farra; dated <strong>c. 1964</strong> by musicologist Gabriel Pareyón in <em>Diccionario Enciclopédico de Música en México</em>, 2007).</li>
                <li><strong>Commercial Rejection:</strong> Mexican electronics firms declined production—leading Pavón to lament <em>“an industry that died unborn, out of our traditional apathy and indifference,”</em> watching his keyboard fall silent before imported Moog, Buchla, and EMS systems.</li>
                <li><strong>1965–1970 · Founding the CNM Laboratory:</strong> Submits a studio proposal to the National Conservatory of Music (1965) and in <strong>1970</strong> co-founds Mexico’s first <strong>Electronic Music Laboratory</strong> alongside composer <strong>Héctor Quintanar</strong> with backing from <strong>Carlos Chávez</strong>.</li>
                <li><strong>1976 · The Icofón (Separate Instrument):</strong> Creates an audiovisual system translating electronic sound into color oscilloscope projections via rotating color-filter discs, performing concerts in 1980 and composing <em>Suite Icofónica</em> (1983).</li>
                <li><strong>1981 · CENIDIM Treatise:</strong> Publishes <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM, 384 pp.), systematizing the 6-group modular Omnifón in Chapter IV (pp. 163–209) and Plate <strong>Fig. IV.38</strong>.</li>
                <li><strong>1982–1984 · Fantasía Cósmica:</strong> Composes <em>Fantasía Cósmica</em> (released on the 1984 LP <em>Música Electroacústica Mexicana</em> alongside Antonio Russek, Roberto Morales, and Vicente Rojo Cama; remastered with Fonoteca Nacional)—a benchmark of Pavón’s spatial aesthetic, though produced two decades after the 1960s prototype.</li>
              </ul>
            </div>
            <figure class="res-infographic" data-zoom="${base}investigacion-images/image1.png" data-zoom-title="Historical Chronology of Raúl Pavón & the Omnifón (1958–1984)">
              <img src="${base}investigacion-images/image1.png" alt="Omnifón historical timeline 1958-1984" loading="lazy" />
              <figcaption>Documentary timeline comparing Pavón’s trajectory (1958–1984) with international voltage-controlled pioneers. Click to enlarge.</figcaption>
            </figure>
          </div>
        `,
      },
      {
        id: 'inventario',
        tabLabel: '2. Complete Chapter IV Inventory (25 Modules)',
        kicker: 'Chapter II · Modular Taxonomy (pp. 163–209)',
        title: 'Complete 6-Subsystem Inventory of the 1981 Didactic Omnifón',
        lead:
          'In Chapter IV of La electrónica en la música… y en el arte (pp. 170–204) and analyzed in Pauta (no. 141), Pavón organized the “ideal synthesizer — omnifón” into six functional studio groups, assigning standardized technical sheets (Name, Group, Function, Inputs, Outputs, Controls, Wiring, Commercial Variations) across Figures IV.2 to IV.38.',
        html: `
          <figure class="res-infographic wide-fig" data-zoom="${base}investigacion-images/image3.png" data-zoom-title="1960s Prototype Core vs. 1981 Six-Group Modular Architecture">
            <img src="${base}investigacion-images/image3.png" alt="Comparison between 1960s prototype and 1981 6-group Omnifón" loading="lazy" />
            <figcaption>Architectural evolution from the 1960–64 subtractive prototype to the 1981 six-group modular studio system. Click to enlarge.</figcaption>
          </figure>
          <div class="res-table-wrap">
            <table class="res-table">
              <thead>
                <tr>
                  <th>Functional Group</th>
                  <th>Original Module Name (Pavón)</th>
                  <th>Ch. IV Figure</th>
                  <th>Documented Function, I/O &amp; Controls</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1. Generation</td><td><strong>Oscilador</strong></td><td>Fig. IV.9</td><td>Four-waveform VCO (sine, triangle, ramp, and square convertible to pulse) with simultaneous individual waveform outputs (5/10 Hz – 20 kHz) and direct/rectified FM.</td></tr>
                <tr><td>1. Generation</td><td><strong>Ruidor</strong></td><td>—</td><td>Dual-spectrum noise generator providing simultaneous <strong>white</strong> and <strong>pink</strong> (-3 dB/oct) outputs.</td></tr>
                <tr><td>2. Mixing</td><td><strong>Mezclador M (manual)</strong></td><td>—</td><td>Manual 10-channel audio mixing console with 10 independent audio inputs plus 10 auxiliary control inputs.</td></tr>
                <tr><td>2. Mixing</td><td><strong>Mezclador V</strong></td><td>—</td><td>Voltage-controlled mixer capable of dynamic CV amplitude routing (e.g., driven by the 10-step sequencer).</td></tr>
                <tr><td>2. Mixing (Aux)</td><td><strong>Bloques pasivos de distribución</strong></td><td>—</td><td>Passive distribution blocks / multiples (“one input and a common pair of outputs”) with no front-panel controls.</td></tr>
                <tr><td>3. Control</td><td><strong>Aleator</strong></td><td>Fig. IV.13</td><td>Random control-voltage generator delivering stepped and smooth stochastic modulation voltages.</td></tr>
                <tr><td>3. Control</td><td><strong>Extractor de envolvente</strong></td><td>Fig. IV.14</td><td>Envelope follower converting audio amplitude into CV with documented output decay up to 5 seconds.</td></tr>
                <tr><td>3. Control</td><td><strong>Testigo</strong> (<em>sample &amp; hold</em>)</td><td>Fig. IV.17</td><td>“Test and hold” circuit equipped with a dedicated sampling pulse-duration control.</td></tr>
                <tr><td>3. Control</td><td><strong>Banda</strong> (<em>banda restirada</em>)</td><td>Fig. IV.19</td><td>Linear ribbon controller producing continuous unquantized pitch/modulation voltages.</td></tr>
                <tr><td>3. Control</td><td><strong>Teclado</strong></td><td>Fig. IV.20</td><td>Traditional 5-octave stepped-CV keyboard (standalone, coupled to sequencer, or differential tuning variants).</td></tr>
                <tr><td>3. Control</td><td><strong>Control táctil (múltiple)</strong></td><td>—</td><td>Multi-contact touch surface generating simultaneous expressive control voltages.</td></tr>
                <tr><td>3. Control</td><td><strong>Secuenciador (10 pasos)</strong></td><td>Fig. IV.22</td><td>10-step sequential CV generator (3×10 potentiometer rows, per-step switches, and individual step pulse outputs).</td></tr>
                <tr><td>4. Modification</td><td><strong>Filtro pasabanda</strong></td><td>Fig. IV.23 (p. 189)</td><td>Dedicated bandpass filter module with attenuator / trim adjustment.</td></tr>
                <tr><td>4. Modification</td><td><strong>Filtro-O (de octava)</strong></td><td>Fig. IV.24</td><td>Fixed 10-band octave filter bank dividing the audible spectrum (25 Hz – 13 kHz) with individual taps, <em>Corte</em> &amp; <em>Suma</em>.</td></tr>
                <tr><td>4. Modification</td><td><strong>Filtro-V (por voltaje)</strong></td><td>Fig. IV.25 (p. 191)</td><td>Voltage-controlled state-variable filter with main center cutoff knob, bandwidth/Q control, and LP/HP/BP outputs.</td></tr>
                <tr><td>4. Modification</td><td><strong>Reverberador / Reverberal</strong></td><td>Fig. IV.26</td><td>Spatial reverberation processor imparting depth, intensity, and decay time to the signal.</td></tr>
                <tr><td>4. Modification</td><td><strong>Modulador anular</strong></td><td>Fig. IV.27</td><td>Four-quadrant signal multiplier always patched in pairs (two carrier/modulator inputs) with depth modulation.</td></tr>
                <tr><td>4. Modification</td><td><strong>Integrador de envolvente</strong></td><td>Fig. IV.28</td><td>Trapezoidal Attack–Duration–Decay contour generator &amp; slew conditioner (5 ms – 5 s) with external or internal auto-cycle.</td></tr>
                <tr><td>4. Modification</td><td><strong>Envolvedor</strong> (&amp; VCA)</td><td>Fig. IV.29</td><td>Dynamic amplitude VCA processor with explicitly documented <strong>exponential</strong> response, clickless start &amp; global external CV.</td></tr>
                <tr><td>4. Modification</td><td><strong>Modificación de campos</strong></td><td>—</td><td>Conceptual/functional subsystem oriented toward varying parameter fields note-by-note.</td></tr>
                <tr><td>5. Recording</td><td><strong>Pre-magnetófono</strong></td><td>—</td><td>Tape recorder preamplifier &amp; transport interface (Pavón explicitly warns against button switching clicks).</td></tr>
                <tr><td>5. Recording</td><td><strong>Pre-manual</strong></td><td>Fig. IV.33</td><td>Manual external-source preamplifier for bringing microphones or external instruments into the modular chain.</td></tr>
                <tr><td>6. Playback</td><td><strong>Preamplificador general</strong></td><td>Fig. IV.35</td><td>Master studio control preamp centralizing microphones, tape machines, turntables, and synthesizer output.</td></tr>
                <tr><td>6. Playback</td><td><strong>Amplificador y salida</strong></td><td>Fig. IV.36</td><td>Power amplification, loudspeaker monitoring, public diffusion, and real-time CRT oscilloscope observation.</td></tr>
                <tr><td>Patch Synthesis</td><td><strong>Ejemplo de alambrado</strong></td><td><strong>Fig. IV.38</strong></td><td>Master dual-voice wiring plate closing Chapter IV—preserved as Default Patch #1 across all Omnifón v2.1 editions.</td></tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'vacios',
        tabLabel: '3. Archival Gaps & Engineering Criteria',
        kicker: 'Chapter III · Technical Audit & Honest Boundaries',
        title: 'Confirmed Documentary Gaps & DSP Reconstruction Decisions',
        lead:
          'Because Pavón’s 1981 book was written as a functional block-diagram treatise rather than a discrete circuit service manual, rigorous engineering requires explicitly separating documented facts from historically informed DSP choices.',
        html: `
          <figure class="res-infographic wide-fig" data-zoom="${base}investigacion-images/image4.png" data-zoom-title="Documentary Certainty Matrix & ~11-Octave VCO Sweep">
            <img src="${base}investigacion-images/image4.png" alt="Engineering certainty matrix and VCO octave chart" loading="lazy" />
            <figcaption>Engineering certainty matrix &amp; continuous ~11-octave oscillator span (10 Hz – 20 kHz). Click to enlarge.</figcaption>
          </figure>
          <div class="res-table-wrap">
            <table class="res-table">
              <thead>
                <tr>
                  <th>Technical Parameter</th>
                  <th>Confirmed Documentary Status (Ch. IV, pp. 163–209)</th>
                  <th>Adopted DSP Criterion in Omnifón v2.1</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Active Circuit Technology</strong></td>
                  <td>Fig. IV.7 photographs confirm vacuum-tube/chassis construction in the 1960s generator prototype, while 1970s–81 modules reflect solid-state studio design; no discrete schematics or transistor/tube BOMs were published.</td>
                  <td>Model a laboratory-pure, ultra-low-aliasing signal chain as baseline—honoring Pavón’s testimony of <em>“waveform purity unseen in any commercial synthesizer”</em>—without imposing artificial distortion.</td>
                </tr>
                <tr>
                  <td><strong>Exact CV Scaling Constant</strong></td>
                  <td>Direct polarity is confirmed (higher voltage = higher frequency, pp. 164–166), without specifying 1 V/oct vs. Hz/V voltage rails.</td>
                  <td>Use internal logarithmic 1 V/oct tracking for keyboard/sequencer Row 1 alongside continuous unquantized 5 Hz–20 kHz free sweep and 0–10 V Eurorack compatibility in VCV/Cardinal.</td>
                </tr>
                <tr>
                  <td><strong>Internal Filter-V Topology</strong></td>
                  <td>Three filter modules confirmed (Bandpass, Octave Filter-O, Voltage Filter-V) with center frequency, width/Q, and modulation controls, but no pole-count schematic.</td>
                  <td>Implement Andy Simper’s linear trapezoidal Zero-Delay Feedback SVF (Cytomic TPT) providing clean simultaneous Lowpass, Bandpass, and Highpass outputs without numerical instability.</td>
                </tr>
                <tr>
                  <td><strong>Envelope Curvature</strong></td>
                  <td>Pavón explicitly specifies that attack and decay curves are <strong>exponential rather than linear</strong>, click-free at onset, with global external CV control and trapezoidal integration.</td>
                  <td>Piecewise exponential RC charging/discharging curves across 5 ms – 5 s in <em>Integrador</em> (Attack–Duration–Decay + internal auto-cycle LFO) paired with clickless <em>Envolvedor</em> VCA modulation.</td>
                </tr>
                <tr>
                  <td><strong>Polyphony vs. Monophony</strong></td>
                  <td>1960s prototype was monophonic; the 1981 cabinet had two independent VCOs capable of duophonic/dual-voice patching (as in Fig. IV.38).</td>
                  <td>Preserve authentic dual-VCO monophonic/duophonic patching in Web &amp; VST, and unlock 16-voice polyphonic cables per module in the VCV Rack 2 &amp; Cardinal Eurorack collection.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'dsp',
        tabLabel: '4. Module-by-Module DSP Specification',
        kicker: 'Chapter IV · Unified Audio Engine Architecture',
        title: 'Shared Mathematical Core Across Web Audio, C++20 VST3/AU & VCV/Cardinal',
        lead:
          'All four editions share the exact same audio-rate DSP algorithms—running inside 14 dedicated AudioWorkletProcessors on the Web, a lock-free C++20 JUCE 8 graph in DAWs, and sample-by-sample Eurorack modules in VCV Rack 2 & Cardinal.',
        html: `
          <div class="res-table-wrap">
            <table class="res-table">
              <thead>
                <tr>
                  <th>Omnifón Module</th>
                  <th>Controls &amp; Ranges</th>
                  <th>DSP Algorithm Implementation</th>
                  <th>Historical Basis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Oscilador (×2)</strong></td>
                  <td>Frequency (5 Hz – 20 kHz log), Fine Tune (±7 st), Pulse Width (5%–95%), FM Depth, Mode (<code>dir.</code> / <code>rec.</code>), 1V/oct + FM CV, 4 simultaneous wave outputs.</td>
                  <td>64-bit phase accumulator with analytical <strong>PolyBLEP</strong> anti-aliasing on Ramp &amp; variable Pulse, leaky-integrated PolyBLEP Triangle, pure Sine, and optional half-wave rectified FM coupling.</td>
                  <td>1960s Prototype &amp; Fig. IV.9 (1981).</td>
                </tr>
                <tr>
                  <td><strong>Ruidor</strong></td>
                  <td>Simultaneous <code>blanco</code> (white) and <code>rosa</code> (pink) outputs.</td>
                  <td>High-period PRNG + <strong>Paul Kellet 3-pole / 6-state</strong> pinking filter matching -3 dB/octave spectral slope.</td>
                  <td>1960s White Noise &amp; Ch. IV Ruidor.</td>
                </tr>
                <tr>
                  <td><strong>Filtro-V</strong></td>
                  <td>Center Cutoff (5 Hz – 15 kHz), Bandwidth/Resonance Q, Base Cut trim, Bipolar CV Attenuverter; <code>baj.</code> (LP), <code>alt.</code> (HP), <code>banda</code> (BP) outputs.</td>
                  <td><strong>Zero-Delay Feedback TPT State-Variable Filter</strong> modulated at audio rate with smooth coefficient clamping up to Nyquist.</td>
                  <td>Fig. IV.23 &amp; Fig. IV.25 (p. 191).</td>
                </tr>
                <tr>
                  <td><strong>Filtro-O</strong></td>
                  <td>10 Octave Sliders (<code>25, 50, 100, 200, 400, 800, 1.6k, 3.2k, 6.5k, 13k Hz</code>), spectral tilt <code>Corte</code>, master <code>Suma</code> + 10 individual band jacks.</td>
                  <td>Parallel bank of 10 constant-Q 1-octave SVF bandpass resonators inspired by Pavón’s Danish Brüel &amp; Kjær acoustic filter experiments.</td>
                  <td>Fig. IV.24 &amp; B&amp;K filter research.</td>
                </tr>
                <tr>
                  <td><strong>Integrador Envolv.</strong></td>
                  <td>Attack (5 ms – 5 s), Sustain Duration (5 ms – 5 s), Decay (5 ms – 5 s), External Trigger vs. Internal LFO (<code>ext./int.</code>), end-of-cycle pulse output.</td>
                  <td>3-stage trapezoidal generator with true <strong>exponential RC trajectories</strong> and end-of-decay trigger pulse for self-patched polymetric loops.</td>
                  <td>Fig. IV.6 &amp; Fig. IV.28.</td>
                </tr>
                <tr>
                  <td><strong>Envolvedor</strong></td>
                  <td>Dual audio/CV inputs, base bias level &amp; external modulation depth, dual phase outputs.</td>
                  <td>Clickless linear/exponential VCA multiplier supporting both standard gated articulation and continuous drone biasing.</td>
                  <td>Fig. IV.29 (VCA &amp; global CV).</td>
                </tr>
                <tr>
                  <td><strong>Mod. Anular &amp; Reverberal</strong></td>
                  <td>Ring Mod: Carrier A, Modulator B (or internal ref) + Depth. Reverb: Intensity (wet/dry) &amp; Decay Time.</td>
                  <td>True four-quadrant bipolar audio-rate multiplier; stereo Schroeder-Moorer comb/allpass studio reverberation network.</td>
                  <td>Fig. IV.26 &amp; Fig. IV.27.</td>
                </tr>
                <tr>
                  <td><strong>Pulsador, Aleator &amp; Secuenciador 3×10</strong></td>
                  <td>Master Clock (0.2–40 Hz or Host DAW BPM/PPQ Sync), Pulse Duty (0–100%), Stepped S&amp;H + Smooth Random, 3×10 knob matrix + 10 step switches &amp; 10 step pulse taps.</td>
                  <td>Sample-accurate trigger clock + S&amp;H/slew randomizer + 10-stage analog register where any individual step pulse jack can patch back to <code>reinicio</code> for N-step cycles (e.g. 5-step Fig. IV.38).</td>
                  <td>Fig. IV.13, IV.17, IV.22 &amp; IV.38.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        id: 'fuentes',
        tabLabel: '5. Primary Sources & Bibliography (28 Refs)',
        kicker: 'Chapter V · Documentary Corpus & Archival References',
        title: 'Primary Bibliography, Repositories & Academic Citations',
        lead:
          'Every historical claim and technical specification in the Omnifón project is grounded in verifiable Mexican and international musicological archives, treatises, and peer-reviewed publications.',
        html: `
          <div class="res-biblio-cols">
            <div>
              <h4>Primary Treatise &amp; Institutional Archives</h4>
              <ol class="res-biblio-list">
                <li><strong>Pavón Sarrelangue, Raúl (1981).</strong> <em>La electrónica en la música… y en el arte.</em> Mexico City: SEP / INBA / CENIDIM, 384 pp. (Esp. Chapter IV: “El sintetizador electrónico — Omnifón”, pp. 163–209, Figs. IV.2–IV.38). Digital record at <a href="https://inbadigital.bellasartes.gob.mx/jspui/handle/11271/769" target="_blank" rel="noopener noreferrer">INBA Digital (11271/769)</a>.</li>
                <li><strong>Pavón Sarrelangue, Raúl (1984).</strong> <em>Fantasía Cósmica</em> (1982–84), in LP <em>Música Electroacústica Mexicana</em> (with A. Russek, R. Morales &amp; V. Rojo Cama); remastered archive at <strong>Fonoteca Nacional de México</strong>.</li>
                <li><strong>Dal Farra, Ricardo (2006).</strong> <em>Un voyage du son par les fils électroacoustiques: l’art et les nouvelles technologies en Amérique latine</em> (Ph.D. Thesis). Montréal: Université du Québec à Montréal (<a href="https://archipel.uqam.ca/2062/1/D1367.pdf" target="_blank" rel="noopener noreferrer">UQAM Archipel D1367</a>, Figs. 23–25).</li>
                <li><strong>Fondation Daniel Langlois (2004–2006).</strong> <em>Latin American Electroacoustic Music Collection</em> (curated by Ricardo Dal Farra), Montréal.</li>
                <li><strong>Pareyón, Gabriel (2007).</strong> “Omnifón” &amp; “Pavón Sarrelangue, Raúl”, in <em>Diccionario Enciclopédico de Música en México</em>, Vol. 2. Guadalajara: Universidad Panamericana.</li>
              </ol>
            </div>
            <div>
              <h4>Peer-Reviewed Papers &amp; Specialized Studies</h4>
              <ol class="res-biblio-list" start="6">
                <li><strong>Matus Lerner, Martín (2019).</strong> “Electronic Musical Instruments and Experimental Sound Devices in Twentieth-Century Latin America”, <em>Proceedings of the International Conference on New Interfaces for Musical Expression (NIME 2019)</em>, Porto Alegre, pp. 228–233 (<a href="https://nime.org/proceedings/2019/nime2019_paper044.pdf" target="_blank" rel="noopener noreferrer">PDF</a>).</li>
                <li><strong>Matus Lerner, Martín (2020).</strong> “Dispositivos sonoros experimentales y luthería electrónica en América Latina en el siglo XX: antecedentes en Cuba, México y Argentina”, <em>Sul Ponticello</em>, III Época, No. 69.</li>
                <li><strong>Rocha Iturbide, Manuel (2004–2011).</strong> “La música electroacústica en México” &amp; “Cronología comparada de la historia de la música electroacústica en México”, <a href="https://www.artesonoro.net/electroacustica/electromex.html" target="_blank" rel="noopener noreferrer">ArteSonoro.net</a>.</li>
                <li><strong>Revista Pauta (Cuadernos de Teoría y Crítica Musical), No. 141.</strong> Structural analysis of Raúl Pavón’s six-group didactic Omnifón system, INBA / CONACULTA.</li>
                <li><strong>Ruiz, José Manuel (2017).</strong> “Archiving Digital Heritage: Pioneers of Fin-de-Siècle Latin America”, <em>ISEA 2017 Proceedings</em>, Manizales.</li>
                <li><strong>Cashmere Radio (2023).</strong> <em>Biesentales #71 — Omnifón, w/ jayrope</em>, Berlin archival broadcast on Raúl Pavón’s synthesizer.</li>
              </ol>
            </div>
          </div>
          <div class="res-full-link-bar">
            <span>Want to read or cite the unabridged 10,000-word monograph with every footnote in a dedicated printable layout?</span>
            <a href="./investigacion.html?lang=en" class="btn btn-sm btn-amber">📖 Open Full Monograph Page (ES / EN) →</a>
          </div>
        `,
      },
    ];
  }

  return [
    {
      id: 'cronologia',
      tabLabel: '1. Cronología Histórica (1958–1984)',
      kicker: 'Capítulo I · Contexto Histórico y Legado Institucional',
      title: 'Raúl Pavón Sarrelangue y el Nacimiento de la Síntesis en México',
      lead:
        'Con formación dual como ingeniero electricista y pionero del cómputo (Mexican Light & Power Co., CFE y autor en 1958 de la primera ponencia mexicana sobre computación en un congreso nacional de EE. UU.) y compositor (guitarra con Andrés Segovia; estudios electroacústicos en Milán y Colonia), Pavón encarnó lo que llamó «una generación híbrida de científicos-artistas».',
      html: `
        <div class="res-prose-grid">
          <div>
            <h4>Hitos Documentados (1958–1984)</h4>
            <ul class="res-timeline-list">
              <li><strong>1958 · París y Pionero del Cómputo:</strong> Presenta el primer artículo mexicano sobre computación en EE. UU.; asiste a un concierto de música concreta en Radio France (París) y construye un teclado de una octava basado en bucles (<em>loops</em>) de cinta magnética, cuya patente descarta al descubrir antecedentes similares al <em>Multiórgano</em> del cubano Juan Blanco.</li>
              <li><strong>1960–1964 · Primer Prototipo del Omnifón:</strong> Diseña y construye el primer sintetizador analógico controlado por voltaje en México —fechado en <strong>1960</strong> por el propio Pavón (1981) y Ricardo Dal Farra, y <strong>hacia 1964</strong> por Gabriel Pareyón en el <em>Diccionario Enciclopédico de Música en México</em> (2007)—.</li>
              <li><strong>Rechazo Industrial en México:</strong> Ofrece su fabricación a empresas electrónicas nacionales sin éxito, calificándolo como <em>«una industria que murió sin haber nacido, por obra y gracia de nuestra tradicional apatía e indiferencia»</em> ante la llegada comercial de Moog, Buchla y EMS.</li>
              <li><strong>1965–1970 · Fundación del Laboratorio del CNM:</strong> Presenta en 1965 el proyecto al Conservatorio Nacional de Música y en <strong>1970</strong> funda junto a <strong>Héctor Quintanar</strong> —con apoyo de <strong>Carlos Chávez</strong>— el <strong>primer Laboratorio de Música Electrónica de México</strong>.</li>
              <li><strong>1976 · El Icofón (Aparato Distinto):</strong> Crea un sistema audiovisual separado que traduce sonido en proyecciones cromáticas mediante osciloscopio y discos de color, ofreciendo conciertos en 1980 y componiendo la <em>Suite Icofónica</em> (1983).</li>
              <li><strong>1981 · Tratado del CENIDIM:</strong> Publica <em>La electrónica en la música… y en el arte</em> (SEP / INBA-CENIDIM, 384 pp.), sistematizando en el Capítulo IV (pp. 163–209) el Omnifón modular de 6 subsistemas y el alambrado <strong>Figura IV.38</strong>.</li>
              <li><strong>1982–1984 · Fantasía Cósmica:</strong> Compone <em>Fantasía Cósmica</em> (editada en 1984 en el LP <em>Música Electroacústica Mexicana</em> junto a A. Russek, R. Morales y V. Rojo Cama; remasterizada con la Fonoteca Nacional), referente estético clave de Pavón aunque grabada dos décadas después del prototipo original.</li>
            </ul>
          </div>
          <figure class="res-infographic" data-zoom="${base}investigacion-images/image1.png" data-zoom-title="Cronología histórica de Raúl Pavón y el Omnifón (1958–1984)">
            <img src="${base}investigacion-images/image1.png" alt="Cronología histórica del Omnifón 1958-1984" loading="lazy" />
            <figcaption>Línea de tiempo comparativa de la obra de Raúl Pavón (1958–1984) frente a los pioneros internacionales del control por voltaje. Clic para ampliar.</figcaption>
          </figure>
        </div>
      `,
    },
    {
      id: 'inventario',
      tabLabel: '2. Inventario Completo Cap. IV (25 Módulos)',
      kicker: 'Capítulo II · Taxonomía Modular (pp. 163–209)',
      title: 'Inventario Completo de los 6 Grupos Funcionales del Omnifón (1981)',
      lead:
        'En el Capítulo IV de La electrónica en la música… y en el arte (pp. 170–204) y analizado en la revista Pauta (núm. 141), Pavón estructuró el «sintetizador ideal — omnifón» en seis grupos funcionales de estudio con fichas técnicas estandarizadas entre las Figuras IV.2 y IV.38.',
      html: `
        <figure class="res-infographic wide-fig" data-zoom="${base}investigacion-images/image3.png" data-zoom-title="Núcleo del Prototipo 1960–64 vs. Arquitectura Modular de 6 Grupos (1981)">
          <img src="${base}investigacion-images/image3.png" alt="Comparativa arquitectónica entre el prototipo de los 60 y el sistema de 1981" loading="lazy" />
          <figcaption>Evolución arquitectónica desde el prototipo sustractivo de los años 60 hasta el estudio modular de seis grupos de 1981. Clic para ampliar.</figcaption>
        </figure>
        <div class="res-table-wrap">
          <table class="res-table">
            <thead>
              <tr>
                <th>Grupo Funcional</th>
                <th>Módulo (Nomenclatura Original de Pavón)</th>
                <th>Figura Cap. IV</th>
                <th>Función, Entradas/Salidas y Controles Documentados</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1. Generación</td><td><strong>Oscilador</strong></td><td>Fig. IV.9</td><td>Generador de <strong>cuatro ondas básicas</strong> (senoidal, triangular, rampa y cuadrada convertible a pulso) con salidas individuales simultáneas (5/10 Hz – 20 kHz) y FM directa o rectificada.</td></tr>
              <tr><td>1. Generación</td><td><strong>Ruidor</strong></td><td>—</td><td>Generador de ruido en sus dos calidades simultáneas: <strong>blanco</strong> y <strong>rosa</strong> (-3 dB/oct).</td></tr>
              <tr><td>2. Mezcla</td><td><strong>Mezclador M (manual)</strong></td><td>—</td><td>Consola manual de 10 entradas independientes de audio más 10 entradas adicionales de control.</td></tr>
              <tr><td>2. Mezcla</td><td><strong>Mezclador V</strong></td><td>—</td><td>Mezclador controlado por voltaje capaz de recibir CV dinámico (p. ej., desde el secuenciador).</td></tr>
              <tr><td>2. Mezcla (Aux.)</td><td><strong>Bloques pasivos de distribución</strong></td><td>—</td><td>Divisores o <em>multiples</em> pasivos sin controles frontales («sólo una entrada y un par común de salidas»).</td></tr>
              <tr><td>3. Control</td><td><strong>Aleator</strong></td><td>Fig. IV.13</td><td>Emisor de voltajes de control aleatorios escalonados y suavizados.</td></tr>
              <tr><td>3. Control</td><td><strong>Extractor de envolvente</strong></td><td>Fig. IV.14</td><td>Seguidor de envolvente que convierte amplitud en CV con decaimiento documentado de hasta 5 segundos.</td></tr>
              <tr><td>3. Control</td><td><strong>Testigo</strong> (<em>sample &amp; hold</em>)</td><td>Fig. IV.17</td><td>Circuito de «prueba y guarda» con regulación dedicada de duración del pulso de muestreo.</td></tr>
              <tr><td>3. Control</td><td><strong>Banda</strong> (<em>banda restirada</em>)</td><td>Fig. IV.19</td><td>Controlador táctil lineal (<em>ribbon controller</em>) para voltajes continuos sin cuantización.</td></tr>
              <tr><td>3. Control</td><td><strong>Teclado</strong></td><td>Fig. IV.20</td><td>Teclado tradicional de 5 octavas generador de CV en pasos (independiente o acoplado a secuenciador).</td></tr>
              <tr><td>3. Control</td><td><strong>Control táctil (múltiple)</strong></td><td>—</td><td>Superficie táctil que entrega múltiples voltajes expresivos por contacto.</td></tr>
              <tr><td>3. Control</td><td><strong>Secuenciador (10 pasos)</strong></td><td>Fig. IV.22</td><td>Generador secuencial de 10 etapas (matriz de 3×10 perillas, interruptores y 10 salidas de pulso por paso).</td></tr>
              <tr><td>4. Modificación</td><td><strong>Filtro pasabanda</strong></td><td>Fig. IV.23 (p. 189)</td><td>Filtrado pasabanda dedicado con control de ajuste / atenuación.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Filtro-O (de octava)</strong></td><td>Fig. IV.24</td><td>Banco fijo de 10 bandas de octava (25 Hz – 13 kHz) con salidas individuales directas, <em>Corte</em> y mezcla <em>Suma</em>.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Filtro-V (por voltaje)</strong></td><td>Fig. IV.25 (p. 191)</td><td>Filtro multimodo controlado por voltaje con frecuencia centro, control de ancho/Q y salidas Bajos, Altos y Banda.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Reverberador / Reverberal</strong></td><td>Fig. IV.26</td><td>Procesador espacial para impartir profundidad, intensidad y tiempo de reverberación.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Modulador anular</strong></td><td>Fig. IV.27</td><td>Multiplicador de cuatro cuadrantes conectado siempre en pares de señales con control de nivel/modulación.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Integrador de envolvente</strong></td><td>Fig. IV.28</td><td>Generador y acondicionador trapezoidal Ataque–Duración–Decaimiento (5 ms – 5 s) con disparo externo o ciclo interno.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Envolvedor</strong> (y VCA)</td><td>Fig. IV.29</td><td>Procesador dinámico de amplitud con curva explícitamente <strong>exponencial</strong>, arranque sin clic y CV externo global.</td></tr>
              <tr><td>4. Modificación</td><td><strong>Modificación de campos</strong></td><td>—</td><td>Subsistema conceptual orientado a variar campos de parámetros nota a nota.</td></tr>
              <tr><td>5. Grabación</td><td><strong>Pre-magnetófono</strong></td><td>—</td><td>Preamplificador de grabación con control de magnetófono (advirtiendo evitar clics de conmutación).</td></tr>
              <tr><td>5. Grabación</td><td><strong>Pre-manual</strong></td><td>Fig. IV.33</td><td>Preamplificador manual para incorporar micrófonos o fuentes acústicas externas al sistema.</td></tr>
              <tr><td>6. Reproducción</td><td><strong>Preamplificador general</strong></td><td>Fig. IV.35</td><td>Centraliza entradas de micrófonos, magnetófonos, tornamesas y sintetizador en modo control.</td></tr>
              <tr><td>6. Reproducción</td><td><strong>Amplificador y salida</strong></td><td>Fig. IV.36</td><td>Etapa de potencia, difusión en sala y monitoreo visual de ondas en osciloscopio CRT.</td></tr>
              <tr><td>Síntesis de Parcheo</td><td><strong>Ejemplo de alambrado</strong></td><td><strong>Fig. IV.38</strong></td><td>Esquema maestro de doble voz que cierra el Capítulo IV—preservado como Parche #1 en todas las ediciones de Omnifón v2.1.</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      id: 'vacios',
      tabLabel: '3. Vacíos Técnicos y Criterios DSP',
      kicker: 'Capítulo III · Auditoría Técnica y Límites Documentales',
      title: 'Vacíos Técnicos Confirmados y Decisiones de Ingeniería DSP',
      lead:
        'Dado que el libro de 1981 documenta diagramas de bloques funcionales y paneles frontales en lugar de esquemáticos electrónicos discretos, el rigor ingenieril exige separar con exactitud la evidencia primaria de los criterios DSP adoptados.',
      html: `
        <figure class="res-infographic wide-fig" data-zoom="${base}investigacion-images/image4.png" data-zoom-title="Matriz de Certeza Documental y Rango de ~11 Octavas del VCO">
          <img src="${base}investigacion-images/image4.png" alt="Matriz de certeza documental y rango de 11 octavas del oscilador" loading="lazy" />
          <figcaption>Matriz de certeza documental y barrido continuo de casi 11 octavas (10 Hz – 20 kHz) del oscilador de Pavón. Clic para ampliar.</figcaption>
        </figure>
        <div class="res-table-wrap">
          <table class="res-table">
            <thead>
              <tr>
                <th>Parámetro Técnico</th>
                <th>Estado Documental Confirmado (Cap. IV, pp. 163–209)</th>
                <th>Criterio de Ingeniería DSP en Omnifón v2.1</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Tecnología activa del circuito</strong></td>
                <td>La fotografía de la Fig. IV.7 evidencia construcción con válvulas/bulbos sobre chasis metálico en los generadores de los años 60, mientras el sistema de 1981 responde a diseño modular de estudio; no existen esquemáticos ni listas de componentes publicados.</td>
                <td>Modelar por defecto una cadena de precisión espectral de laboratorio libre de distorsión artificial, honrando la cita textual de Pavón sobre <em>«una pureza de onda que no he visto hasta la fecha en ningún sintetizador comercial»</em>.</td>
              </tr>
              <tr>
                <td><strong>Constante exacta de voltaje (CV)</strong></td>
                <td>Se confirma polaridad directa (mayor voltaje = mayor frecuencia, pp. 164–166), sin declarar la constante eléctrica exacta (1 V/oct frente a Hz/V).</td>
                <td>Escala logarítmica interna de 1 V/oct para teclado y Fila 1 del secuenciador, combinada con barrido continuo libre de 5 Hz a 20 kHz y estándar Eurorack 0–10 V en VCV Rack / Cardinal.</td>
              </tr>
              <tr>
                <td><strong>Topología interna del Filtro-V</strong></td>
                <td>Confirmados tres módulos de filtrado (Pasabanda, Filtro-O de octava y Filtro-V por voltaje) con controles de Centro, Ancho y Modulación, sin diagrama de polos.</td>
                <td>Filtro de Estado Variable de Realimentación sin Retardo (<strong>ZDF-TPT SVF</strong> de Andy Simper) con salidas simultáneas Bajos, Banda y Altos estables a modulación de tasa de audio.</td>
              </tr>
              <tr>
                <td><strong>Curvatura de envolventes</strong></td>
                <td>Pavón especifica expresamente que la curva de ataque y decaimiento <strong>es exponencial y no recta</strong>, sin clic de arranque y con relación entre Integrador y Envolvedor.</td>
                <td>Trayectorias RC exponenciales reales de 5 ms a 5 s en el <em>Integrador Envolv.</em> (Ataque–Duración–Decaimiento + modo LFO <code>int.</code>) acopladas al VCA sin clics del <em>Envolvedor</em>.</td>
              </tr>
              <tr>
                <td><strong>Polifonía vs. Monofonía</strong></td>
                <td>El prototipo de los años 60 era monofónico; el gabinete de 1981 incorpora dos osciladores independientes capaces de parcheo duofónico/doble voz (como en Fig. IV.38).</td>
                <td>Parcheo auténtico monofónico/duofónico de doble VCO en Web y VST, más soporte polifónico completo de <strong>16 voces por cable</strong> en la colección VCV Rack 2 y Cardinal.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      id: 'dsp',
      tabLabel: '4. Especificación DSP por Módulo',
      kicker: 'Capítulo IV · Arquitectura del Motor de Audio Unificado',
      title: 'Núcleo Matemático Compartido en Web Audio, C++20 VST3/AU y VCV/Cardinal',
      lead:
        'Las cuatro ediciones ejecutan exactamente los mismos algoritmos a tasa de muestreo nativa: 14 procesadores AudioWorklet en navegador, un grafo C++20 / JUCE 8 libre de bloqueos en DAW y módulos muestra a muestra en VCV Rack 2 y Cardinal.',
      html: `
        <div class="res-table-wrap">
          <table class="res-table">
            <thead>
              <tr>
                <th>Módulo Omnifón</th>
                <th>Parámetros y Rangos</th>
                <th>Implementación Algorítmica DSP</th>
                <th>Base Histórica</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Oscilador (×2)</strong></td>
                <td>Frecuencia continua (5 Hz – 20 kHz log), Ajuste fino (±7 st), Ancho de pulso (5%–95%), Mod. en frec., Selector <code>dir./rec.</code>, 4 salidas simultáneas.</td>
                <td>Acumulador de fase de 64 bits con anti-aliasing analítico <strong>PolyBLEP</strong> en Rampa y Pulso PWM, Triangular integrada sin deriva, Senoidal pura y FM directa o rectificada de media onda.</td>
                <td>Prototipo 60s y Fig. IV.9 (1981).</td>
              </tr>
              <tr>
                <td><strong>Ruidor</strong></td>
                <td>Salidas simultáneas independientes de ruido <code>blanco</code> y <code>rosa</code>.</td>
                <td>PRNG de periodo largo + filtro de <strong>Paul Kellet</strong> calibrado a pendiente espectral de -3 dB/octava.</td>
                <td>Prototipo (blanco) y Cap. IV (blanco/rosa).</td>
              </tr>
              <tr>
                <td><strong>Filtro-V</strong></td>
                <td>Centro (5 Hz – 15 kHz), Ancho (Q resonante), Corte base, Atenuador CV; salidas <code>baj.</code>, <code>alt.</code> y <code>banda</code>.</td>
                <td><strong>Filtro ZDF-TPT SVF</strong> trapezoidal lineal con modulación muestra a muestra y protección suave hasta Nyquist.</td>
                <td>Fig. IV.23 y Fig. IV.25 (p. 191).</td>
              </tr>
              <tr>
                <td><strong>Filtro-O</strong></td>
                <td>10 deslizadores por octava (<code>25, 50, 100, 200, 400, 800, 1.6k, 3.2k, 6.5k, 13k Hz</code>), inclinación <code>Corte</code>, mezcla <code>Suma</code> + 10 salidas directas.</td>
                <td>Banco paralelo de 10 resonadores pasabanda SVF de Q constante de 1 octava, heredero de los experimentos de Pavón con filtros daneses Brüel &amp; Kjær.</td>
                <td>Fig. IV.24 e investigación acústica B&amp;K.</td>
              </tr>
              <tr>
                <td><strong>Integrador Envolv.</strong></td>
                <td>Ataque (5 ms – 5 s), Duración (5 ms – 5 s), Decaimiento (5 ms – 5 s), Disparo <code>ext./int.</code> y salida de pulso de fin de ciclo.</td>
                <td>Generador trapezoidal de 3 etapas con <strong>curvas RC exponenciales</strong> reales y pulso de término para auto-encadenamiento polimétrico.</td>
                <td>Fig. IV.6 y Fig. IV.28.</td>
              </tr>
              <tr>
                <td><strong>Envolvedor</strong></td>
                <td>Doble entrada de señal y doble perilla de nivel base / modulación CV con salidas gemelas.</td>
                <td>Multiplicador VCA libre de clics apto tanto para articulación percusiva como para polarización continua de drones.</td>
                <td>Fig. IV.29 (VCA y CV global).</td>
              </tr>
              <tr>
                <td><strong>Mod. Anular y Reverberal</strong></td>
                <td>Mod. Anular: Entradas A y B + Nivel CV. Reverberal: Intensidad (mezcla) y Tiempo de caída.</td>
                <td>Multiplicador bipolar de cuatro cuadrantes a tasa de audio; red espacial estéreo Schroeder-Moorer de peines y filtros paso-todo.</td>
                <td>Fig. IV.26 y Fig. IV.27.</td>
              </tr>
              <tr>
                <td><strong>Pulsador, Aleator y Secuenciador 3×10</strong></td>
                <td>Reloj maestro (0.2–40 Hz o DAW Sync BPM/PPQ), Ancho 0–100%, Aleatorio Escalonado S&amp;H y Suave, matriz 3×10 perillas + 10 switches y 10 pulsos por paso.</td>
                <td>Reloj de precisión de muestra + S&amp;H con integrador + registro analógico de 10 etapas donde cualquier salida de paso puede puentearse a <code>reinicio</code> para ciclos de 1 a 10 tiempos (p. ej., 5 pasos en Fig. IV.38).</td>
                <td>Fig. IV.13, IV.17, IV.22 y IV.38.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      id: 'fuentes',
      tabLabel: '5. Fuentes Primarias y Bibliografía (28 Refs)',
      kicker: 'Capítulo V · Corpus Documental y Acervos Consultados',
      title: 'Bibliografía Primaria, Repositorios Institucionales y Estudios Académicos',
      lead:
        'Cada afirmación histórica y decisión técnica del proyecto Omnifón está respaldada por fuentes primarias, tesis doctorales, repositorios del INBAL/CENIDIM y literatura especializada en lutería electrónica latinoamericana.',
      html: `
        <div class="res-biblio-cols">
          <div>
            <h4>Tratado Primario y Acervos Institucionales</h4>
            <ol class="res-biblio-list">
              <li><strong>Pavón Sarrelangue, Raúl (1981).</strong> <em>La electrónica en la música… y en el arte.</em> Ciudad de México: SEP / INBA / CENIDIM, 384 pp. (Esp. Capítulo IV: «El sintetizador electrónico — Omnifón», pp. 163–209, Figs. IV.2–IV.38). Registro en <a href="https://inbadigital.bellasartes.gob.mx/jspui/handle/11271/769" target="_blank" rel="noopener noreferrer">INBA Digital (11271/769)</a>.</li>
              <li><strong>Pavón Sarrelangue, Raúl (1984).</strong> <em>Fantasía Cósmica</em> (1982–84), en LP <em>Música Electroacústica Mexicana</em> (junto a A. Russek, R. Morales y V. Rojo Cama); acervo remasterizado en la <strong>Fonoteca Nacional de México</strong>.</li>
              <li><strong>Dal Farra, Ricardo (2006).</strong> <em>Un voyage du son par les fils électroacoustiques: l’art et les nouvelles technologies en Amérique latine</em> (Tesis doctoral). Montréal: Université du Québec à Montréal (<a href="https://archipel.uqam.ca/2062/1/D1367.pdf" target="_blank" rel="noopener noreferrer">UQAM Archipel D1367</a>, Figs. 23–25).</li>
              <li><strong>Fondation Daniel Langlois (2004–2006).</strong> <em>Colección de Música Electroacústica Latinoamericana</em> (curaduría de Ricardo Dal Farra), Montréal.</li>
              <li><strong>Pareyón, Gabriel (2007).</strong> «Omnifón» y «Pavón Sarrelangue, Raúl», en <em>Diccionario Enciclopédico de Música en México</em>, Vol. 2. Guadalajara: Universidad Panamericana.</li>
            </ol>
          </div>
          <div>
            <h4>Artículos Arbitrados y Estudios Especializados</h4>
            <ol class="res-biblio-list" start="6">
              <li><strong>Matus Lerner, Martín (2019).</strong> «Electronic Musical Instruments and Experimental Sound Devices in Twentieth-Century Latin America», <em>Proceedings of NIME 2019</em>, Porto Alegre, pp. 228–233 (<a href="https://nime.org/proceedings/2019/nime2019_paper044.pdf" target="_blank" rel="noopener noreferrer">PDF</a>).</li>
              <li><strong>Matus Lerner, Martín (2020).</strong> «Dispositivos sonoros experimentales y luthería electrónica en América Latina en el siglo XX: antecedentes en Cuba, México y Argentina», <em>Sul Ponticello</em>, III Época, núm. 69.</li>
              <li><strong>Rocha Iturbide, Manuel (2004–2011).</strong> «La música electroacústica en México» y «Cronología comparada de la historia de la música electroacústica en México», <a href="https://www.artesonoro.net/electroacustica/electromex.html" target="_blank" rel="noopener noreferrer">ArteSonoro.net</a>.</li>
              <li><strong>Revista Pauta (Cuadernos de Teoría y Crítica Musical), núm. 141.</strong> Análisis estructural de los seis grupos funcionales del Omnifón didáctico de Raúl Pavón, INBA / CONACULTA.</li>
              <li><strong>Ruiz, José Manuel (2017).</strong> «Archiving Digital Heritage: Pioneers of Fin-de-Siècle Latin America», <em>ISEA 2017 Proceedings</em>, Manizales.</li>
              <li><strong>Cashmere Radio (2023).</strong> <em>Biesentales #71 — Omnifón, w/ jayrope</em>, emisión documental dedicada al sintetizador de Raúl Pavón, Berlín.</li>
            </ol>
          </div>
        </div>
        <div class="res-full-link-bar">
          <span>¿Deseas leer, imprimir o citar el documento monográfico extenso completo con todas sus notas al pie?</span>
          <a href="./investigacion.html?lang=es" class="btn btn-sm btn-amber">📖 Abrir Monografía Extensa Completa (ES / EN) →</a>
        </div>
      `,
    },
  ];
}

export function getAuthorBio(lang: Lang, base: string): {
  kicker: string;
  name: string;
  role: string;
  portrait: string;
  bioParagraphs: string[];
  highlights: string[];
  contactLabel: string;
  email: string;
  links: Array<{ label: string; href: string }>;
} {
  if (lang === 'en') {
    return {
      kicker: 'Project Direction, Research & DSP Engineering',
      name: 'Lauro Robles (LAO)',
      role: 'Music Producer · DJ · Sonic Curator · Audio DSP Developer · Mexico City',
      portrait: `${base}archive/lauro-robles.jpg`,
      bioParagraphs: [
        'Mexico City-based music producer, DJ, sonic curator, and audio software developer. Co-founder of the influential collective and label NAAFI (2010–present) and founder/director of Extasis Records and Baby Thug. Active since 2004 as a central figure in the evolution of Latin Club and Latin Electronic music, his work deconstructs regional and global bass rhythms through experimental sound design.',
        'His international trajectory spans performances at Sónar (Barcelona), CTM Festival (Berlin), Unsound (Krakow), MUTEK (Montreal), Red Bull Music Academy (Tokyo), Boiler Room, and Berghain, alongside musical direction for experimental opera at Festival TONO (2023, Anahuacalli Museum) and the 60th Venice Biennale (2024, Arsenale). In parallel, he researches Mexican sound-technology heritage and builds open-source DSP instruments in C++/JUCE and Web Audio, including Omnifón and Sonido 13 · Piano Metamorfoseador.',
      ],
      highlights: [
        'Co-founder of NAAFI (2010–present) & Founder of Extasis Records',
        '60th Venice Biennale (2024) · Sónar · CTM Berlin · Unsound · MUTEK · Berghain',
        'Open-Source Audio Heritage & C++20 / JUCE / Web Audio DSP Development',
      ],
      contactLabel: 'Direct Contact & Press / Academic Inquiries',
      email: 'laurorobles@gmail.com',
      links: [
        { label: 'laurorobles.github.io', href: 'https://laurorobles.github.io/' },
        { label: 'Extasis Records', href: 'https://extasisrecords.bandcamp.com' },
        { label: 'Bandcamp (LAO)', href: 'https://laolaolao.bandcamp.com' },
        { label: 'SoundCloud', href: 'https://soundcloud.com/lao' },
        { label: 'Instagram', href: 'https://www.instagram.com/laurorobles/' },
        { label: 'GitHub', href: 'https://github.com/laurorobles' },
      ],
    };
  }

  return {
    kicker: 'Dirección del Proyecto, Investigación e Ingeniería DSP',
    name: 'Lauro Robles (LAO)',
    role: 'Productor Musical · DJ · Curador Sonoro · Desarrollador DSP · Ciudad de México',
    portrait: `${base}archive/lauro-robles.jpg`,
    bioParagraphs: [
      'Productor musical, DJ, curador sonoro y desarrollador de software de audio originario de la Ciudad de México. Cofundador del colectivo y sello NAAFI (2010–presente) y fundador y director de Extasis Records y Baby Thug. Activo desde 2004 como pionero en la mutación del Latin Club y la electrónica latinoamericana contemporánea, su obra deconstruye ritmos territoriales a través del diseño sonoro experimental y la cultura global de club.',
      'Su trayectoria internacional abarca presentaciones en Sónar (Barcelona), CTM Festival (Berlín), Unsound (Cracovia), MUTEK (Montreal), Red Bull Music Academy (Tokio), Boiler Room y Berghain, así como la dirección musical de ópera experimental en el Festival TONO (2023, Museo Anahuacalli) y en la 60ª Bienal de Venecia (2024, Arsenale). Paralelamente investiga el patrimonio tecnológico-musical mexicano y desarrolla instrumentos abiertos en C++/JUCE y Web Audio, como Omnifón y Sonido 13 · Piano Metamorfoseador.',
    ],
    highlights: [
      'Cofundador de NAAFI (2010–presente) y Fundador de Extasis Records',
      '60ª Bienal de Venecia (2024) · Sónar · CTM Berlín · Unsound · MUTEK · Berghain',
      'Investigación de Patrimonio Sonoro Mexicano y Desarrollo DSP C++20 / JUCE / Web Audio',
    ],
    contactLabel: 'Contacto Directo, Prensa y Consultas Académicas',
    email: 'laurorobles@gmail.com',
    links: [
      { label: 'laurorobles.github.io', href: 'https://laurorobles.github.io/' },
      { label: 'Extasis Records', href: 'https://extasisrecords.bandcamp.com' },
      { label: 'Bandcamp (LAO)', href: 'https://laolaolao.bandcamp.com' },
      { label: 'SoundCloud', href: 'https://soundcloud.com/lao' },
      { label: 'Instagram', href: 'https://www.instagram.com/laurorobles/' },
      { label: 'GitHub', href: 'https://github.com/laurorobles' },
    ],
  };
}
