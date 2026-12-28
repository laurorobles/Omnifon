#include "plugin.hpp"

// Omnifón 60: Complete semi-modular synth voice inspired by Raúl Pavón's c. 1960–64 prototype.
// Pre-normalled signal path: 1V/oct (with Portamento) -> Oscilador + Ruidor -> Filtro-V -> Envolvedor (VCA) <- Integrador Envolv.
// Every section also exposes patch points so users can tap or override any stage in VCV Rack & Cardinal!
struct Prototipo60 : Module {
    enum ParamId {
        FREQ_PARAM,
        FINE_PARAM,
        PWM_PARAM,
        WAVE_PARAM,
        NOISE_PARAM,

        CUTOFF_PARAM,
        RES_PARAM,
        ENVMOD_PARAM,
        FM_PARAM,
        GLIDE_PARAM,

        ATK_PARAM,
        HOLD_PARAM,
        DEC_PARAM,
        VOL_PARAM,
        AUTOCYCLE_PARAM,
        TRIG_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        VOCT_INPUT,
        GATE_INPUT,
        FM_INPUT,
        CUTOFF_INPUT,
        EXT_AUDIO_INPUT,
        EXT_ENV_INPUT,
        VCA_CV_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        WAVE_OUTPUT,
        NOISE_OUTPUT,
        LPF_OUTPUT,
        BPF_OUTPUT,
        ENV_OUTPUT,
        MAIN_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        ENV_LIGHT,
        LIGHTS_LEN
    };

    omnifon::OsciladorDSP vco[16];
    omnifon::FiltroVDSP vcf[16];
    omnifon::IntegradorDSP env[16];
    omnifon::EnvolvedorDSP vca[16];
    omnifon::RuidorDSP ruidor;
    float pitchSm[16] {};
    float lastSr = 0.f;

    Prototipo60() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);

        configParam(FREQ_PARAM, 2.3219281f, 14.2877124f, 8.0313597f, "Frecuencia base", " Hz", 2.f);
        configParam(FINE_PARAM, -2.f, 2.f, 0.f, "Ajuste fino", " st");
        configParam(PWM_PARAM, 0.05f, 0.95f, 0.48f, "Ancho de pulso", "%", 0.f, 100.f);
        configParam(WAVE_PARAM, 0.f, 3.f, 2.f, "Forma de onda (0=Sen, 1=Tri, 2=Rampa, 3=Pulso)");
        configParam(NOISE_PARAM, 0.f, 1.f, 0.0f, "Mezcla de ruido blanco", "%", 0.f, 100.f);

        configParam(CUTOFF_PARAM, 2.3219281f, 13.8726749f, 8.7142455f, "Filtro-V Centro", " Hz", 2.f); // ~420 Hz
        configParam(RES_PARAM, 0.f, 1.f, 0.34f, "Filtro-V Ancho / Resonancia", "%", 0.f, 100.f);
        configParam(ENVMOD_PARAM, 0.f, 5.f, 2.8f, "Modulación de envolvente al filtro", " oct");
        configParam(FM_PARAM, 0.f, 1.f, 0.f, "Profundidad FM", "%", 0.f, 100.f);
        configParam(GLIDE_PARAM, 0.f, 0.5f, 0.015f, "Portamento", " s");

        configParam(ATK_PARAM, -2.30103f, 0.69897f, -1.92082f, "Ataque", " s", 10.f);     // 12 ms
        configParam(HOLD_PARAM, -2.30103f, 0.69897f, -1.09691f, "Duración", " s", 10.f);  // 80 ms
        configParam(DEC_PARAM, -2.30103f, 0.69897f, -0.49485f, "Decaimiento", " s", 10.f);// 320 ms
        configParam(VOL_PARAM, 0.f, 1.2f, 0.8f, "Volumen maestro", "%", 0.f, 100.f);
        configSwitch(AUTOCYCLE_PARAM, 0.f, 1.f, 0.f, "Modo Integrador", {"Disparo externo (ext.)", "Autociclado LFO (int.)"});
        configButton(TRIG_PARAM, "Disparo manual (Audición)");

        configInput(VOCT_INPUT, "1V/Oct Teclado");
        configInput(GATE_INPUT, "Compuerta / Pulso (Gate)");
        configInput(FM_INPUT, "Modulación FM (±5V)");
        configInput(CUTOFF_INPUT, "Filtro-V Centro CV (1V/oct)");
        configInput(EXT_AUDIO_INPUT, "Audio externo (reemplaza mezcla VCO al filtro)");
        configInput(EXT_ENV_INPUT, "Envolvente externa al filtro (0–10V)");
        configInput(VCA_CV_INPUT, "Control VCA externo (normalizado al Integrador)");

        configOutput(WAVE_OUTPUT, "Onda directa VCO (±5V)");
        configOutput(NOISE_OUTPUT, "Ruido blanco directo (±5V)");
        configOutput(LPF_OUTPUT, "Filtro-V Pasa-bajos (±5V)");
        configOutput(BPF_OUTPUT, "Filtro-V Pasa-banda (±5V)");
        configOutput(ENV_OUTPUT, "Envolvente Integrador (0–10V)");
        configOutput(MAIN_OUTPUT, "Salida principal Omnifón 60 (±5V)");
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            for (int c = 0; c < 16; ++c) {
                vco[c].prepare(args.sampleRate);
                vcf[c].prepare(args.sampleRate);
                env[c].prepare(args.sampleRate);
            }
        }

        float white = 0.f, pink = 0.f;
        ruidor.process(white, pink);
        outputs[NOISE_OUTPUT].setVoltage(white * 5.f);

        const int channels = std::max({1,
            inputs[VOCT_INPUT].getChannels(),
            inputs[GATE_INPUT].getChannels()});

        const float baseFreq = std::pow(2.f, params[FREQ_PARAM].getValue());
        const float fine = params[FINE_PARAM].getValue();
        const float pwm = params[PWM_PARAM].getValue();
        const float wavePos = params[WAVE_PARAM].getValue();
        const float noiseMix = params[NOISE_PARAM].getValue();
        const float cutoffHz = std::pow(2.f, params[CUTOFF_PARAM].getValue());
        const float res = params[RES_PARAM].getValue();
        const float envMod = params[ENVMOD_PARAM].getValue();
        const float fmAmt = params[FM_PARAM].getValue();
        const float glide = params[GLIDE_PARAM].getValue();
        const float atk = std::pow(10.f, params[ATK_PARAM].getValue());
        const float hold = std::pow(10.f, params[HOLD_PARAM].getValue());
        const float dec = std::pow(10.f, params[DEC_PARAM].getValue());
        const float vol = params[VOL_PARAM].getValue();
        const bool autoCycle = params[AUTOCYCLE_PARAM].getValue() >= 0.5f;
        const bool manual = params[TRIG_PARAM].getValue() >= 0.5f;

        const float glideCoeff = glide > 0.0005f
            ? (1.f - std::exp(-args.sampleTime / glide))
            : 1.f;

        float maxEnv = 0.f;
        for (int c = 0; c < channels; ++c) {
            const float targetPitch = inputs[VOCT_INPUT].getPolyVoltage(c);
            pitchSm[c] += (targetPitch - pitchSm[c]) * glideCoeff;

            // 1. Integrador Envolv.
            env[c].ataque = atk;
            env[c].duracion = hold;
            env[c].decaimiento = dec;
            env[c].autoCycle = autoCycle;
            env[c].manual = manual;
            const float gateIn = inputs[GATE_INPUT].getPolyVoltage(c) >= 1.0f ? 1.0f : 0.0f;
            float e1 = 0.f, e2 = 0.f, ePls = 0.f;
            env[c].process(gateIn, e1, e2, ePls);
            maxEnv = std::max(maxEnv, e1);

            // 2. Oscilador (continuous morph across Sine -> Tri -> Saw -> Pulse)
            vco[c].frecuencia = baseFreq;
            vco[c].fino = fine;
            vco[c].ancho = pwm;
            vco[c].modulador = fmAmt;
            float oS = 0.f, oT = 0.f, oR = 0.f, oQ = 0.f;
            vco[c].process(pitchSm[c], inputs[FM_INPUT].getPolyVoltage(c) * 0.2f, oS, oT, oR, oQ);

            const float waves[4] = { oS, oT, oR, oQ };
            const int wi = std::min(2, std::max(0, static_cast<int>(std::floor(wavePos))));
            const float wf = math::clamp(wavePos - static_cast<float>(wi), 0.f, 1.f);
            const float oscWave = (wi == 2 && wavePos >= 3.f) ? oQ : (waves[wi] * (1.f - wf) + waves[wi + 1] * wf);

            // 3. Filtro-V
            const float filterIn = inputs[EXT_AUDIO_INPUT].isConnected()
                ? inputs[EXT_AUDIO_INPUT].getPolyVoltage(c) * 0.2f
                : (oscWave * (1.f - noiseMix * 0.45f) + white * noiseMix);
            const float fEnv = inputs[EXT_ENV_INPUT].isConnected()
                ? inputs[EXT_ENV_INPUT].getPolyVoltage(c) * 0.1f
                : e1;

            vcf[c].centro = cutoffHz;
            vcf[c].ancho = res;
            vcf[c].modulacion = envMod;
            float oL = 0.f, oH = 0.f, oB = 0.f;
            vcf[c].process(filterIn, 0.f, pitchSm[c] * 0.5f + inputs[CUTOFF_INPUT].getPolyVoltage(c), fEnv, oL, oH, oB);

            // 4. Envolvedor (VCA)
            const float vcaCv = inputs[VCA_CV_INPUT].isConnected()
                ? math::clamp(inputs[VCA_CV_INPUT].getPolyVoltage(c) * 0.1f, 0.f, 1.5f)
                : e2;
            vca[c].nivel = 0.f;
            vca[c].mod = vol;
            float vOut1 = 0.f, vOut2 = 0.f;
            vca[c].process(oL, vcaCv, vOut1, vOut2);

            outputs[WAVE_OUTPUT].setVoltage(oscWave * 5.f, c);
            outputs[LPF_OUTPUT].setVoltage(oL * 5.f, c);
            outputs[BPF_OUTPUT].setVoltage(oB * 5.f, c);
            outputs[ENV_OUTPUT].setVoltage(e1 * 10.f, c);
            outputs[MAIN_OUTPUT].setVoltage(omnifon::softClip(vOut1) * 5.f, c);
        }

        outputs[WAVE_OUTPUT].setChannels(channels);
        outputs[LPF_OUTPUT].setChannels(channels);
        outputs[BPF_OUTPUT].setChannels(channels);
        outputs[ENV_OUTPUT].setChannels(channels);
        outputs[MAIN_OUTPUT].setChannels(channels);
        lights[ENV_LIGHT].setBrightnessSmooth(maxEnv, args.sampleTime);
    }
};

struct Prototipo60Widget : ModuleWidget {
    Prototipo60Widget(Prototipo60* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 24, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Prototipo60");

        // Column 1: VCO + Ruidor
        addParam(createParamCentered<OmnifonSilverLargeKnob>(mm2px(Vec(22.0f, 33.0f)), module, Prototipo60::FREQ_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(13.0f, 54.0f)), module, Prototipo60::FINE_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(31.0f, 54.0f)), module, Prototipo60::PWM_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(13.0f, 75.0f)), module, Prototipo60::WAVE_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(31.0f, 75.0f)), module, Prototipo60::NOISE_PARAM));

        // Column 2: Filtro-V
        addParam(createParamCentered<OmnifonSilverLargeKnob>(mm2px(Vec(61.0f, 33.0f)), module, Prototipo60::CUTOFF_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(52.0f, 54.0f)), module, Prototipo60::RES_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(70.0f, 54.0f)), module, Prototipo60::ENVMOD_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(52.0f, 75.0f)), module, Prototipo60::FM_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(70.0f, 75.0f)), module, Prototipo60::GLIDE_PARAM));

        // Column 3: Envolvente / VCA
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(91.0f, 31.0f)), module, Prototipo60::ATK_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(109.0f, 31.0f)), module, Prototipo60::HOLD_PARAM));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(91.0f, 54.0f)), module, Prototipo60::DEC_PARAM));
        addParam(createParamCentered<OmnifonSilverMedKnob>(mm2px(Vec(109.0f, 54.0f)), module, Prototipo60::VOL_PARAM));
        addParam(createParamCentered<OmnifonToggleSwitch>(mm2px(Vec(91.0f, 75.0f)), module, Prototipo60::AUTOCYCLE_PARAM));
        addParam(createParamCentered<OmnifonPushButton>(mm2px(Vec(109.0f, 75.0f)), module, Prototipo60::TRIG_PARAM));
        addChild(createLightCentered<SmallLight<RedLight>>(mm2px(Vec(100.0f, 75.0f)), module, Prototipo60::ENV_LIGHT));

        // Bottom Patchbay Row 1 (Inputs)
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(14.0f, 91.5f)), module, Prototipo60::VOCT_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(30.0f, 91.5f)), module, Prototipo60::GATE_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(46.0f, 91.5f)), module, Prototipo60::FM_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(62.0f, 91.5f)), module, Prototipo60::CUTOFF_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(78.0f, 91.5f)), module, Prototipo60::EXT_AUDIO_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(94.0f, 91.5f)), module, Prototipo60::EXT_ENV_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(110.0f, 91.5f)), module, Prototipo60::VCA_CV_INPUT));

        // Bottom Patchbay Row 2 (Outputs)
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(18.0f, 109.5f)), module, Prototipo60::WAVE_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(38.0f, 109.5f)), module, Prototipo60::NOISE_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(58.0f, 109.5f)), module, Prototipo60::LPF_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(78.0f, 109.5f)), module, Prototipo60::BPF_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(94.0f, 109.5f)), module, Prototipo60::ENV_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(110.0f, 109.5f)), module, Prototipo60::MAIN_OUTPUT));
    }
};

Model* modelPrototipo60 = createModel<Prototipo60, Prototipo60Widget>("Omnifon-Prototipo60");
