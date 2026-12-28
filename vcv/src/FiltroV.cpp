#include "plugin.hpp"

struct FiltroV : Module {
    enum ParamId {
        ANCHO_PARAM,
        CORTE_PARAM,
        CENTRO_PARAM,
        MOD_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        AUDIO_INPUT,
        ANCHO_INPUT,
        PITCH_INPUT,
        MOD_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        LOW_OUTPUT,
        HIGH_OUTPUT,
        BAND_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        LIGHTS_LEN
    };

    omnifon::FiltroVDSP dsp[16];
    float lastSr = 0.f;

    FiltroV() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(ANCHO_PARAM, 0.f, 1.f, 0.32f, "Ancho / Resonancia", "%", 0.f, 100.f);
        configParam(CORTE_PARAM, -2.f, 2.f, 0.f, "Corte (Offset)", " oct");
        // 5 Hz (log2=2.321928) to 15000 Hz (log2=13.872675), default 600 Hz (log2=9.228819)
        configParam(CENTRO_PARAM, 2.3219281f, 13.8726749f, 9.2288187f, "Centro", " Hz", 2.f);
        configParam(MOD_PARAM, 0.f, 5.f, 2.2f, "Modulación CV", " oct");

        configInput(AUDIO_INPUT, "Audio");
        configInput(ANCHO_INPUT, "Ancho / Resonancia CV (±5V)");
        configInput(PITCH_INPUT, "Control 1V/oct");
        configInput(MOD_INPUT, "Modulación (0–10V / ±5V)");

        configOutput(LOW_OUTPUT, "Pasa-bajos (baj.)");
        configOutput(HIGH_OUTPUT, "Pasa-altos (alt.)");
        configOutput(BAND_OUTPUT, "Pasa-banda (banda)");

        configBypass(AUDIO_INPUT, LOW_OUTPUT);
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            for (int c = 0; c < 16; ++c) dsp[c].prepare(args.sampleRate);
        }

        const int channels = std::max(1, inputs[AUDIO_INPUT].getChannels());
        const float ancho = params[ANCHO_PARAM].getValue();
        const float corte = params[CORTE_PARAM].getValue();
        const float centro = std::pow(2.f, params[CENTRO_PARAM].getValue());
        const float modAmt = params[MOD_PARAM].getValue();

        for (int c = 0; c < channels; ++c) {
            auto& f = dsp[c];
            f.ancho = ancho;
            f.corte = corte;
            f.centro = centro;
            f.modulacion = modAmt;

            const float x = inputs[AUDIO_INPUT].getVoltage(c) * 0.2f;
            const float wCv = inputs[ANCHO_INPUT].getPolyVoltage(c) * 0.2f;
            const float cv = inputs[PITCH_INPUT].getPolyVoltage(c);
            const float cm = inputs[MOD_INPUT].getPolyVoltage(c) * 0.1f; // 10V envelope -> +1.0

            float oL = 0.f, oH = 0.f, oB = 0.f;
            f.process(x, wCv, cv, cm, oL, oH, oB);

            outputs[LOW_OUTPUT].setVoltage(oL * 5.f, c);
            outputs[HIGH_OUTPUT].setVoltage(oH * 5.f, c);
            outputs[BAND_OUTPUT].setVoltage(oB * 5.f, c);
        }

        outputs[LOW_OUTPUT].setChannels(channels);
        outputs[HIGH_OUTPUT].setChannels(channels);
        outputs[BAND_OUTPUT].setChannels(channels);
    }
};

struct FiltroVWidget : ModuleWidget {
    FiltroVWidget(FiltroV* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 10, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "FiltroV");

        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(26.5f, 30.5f)), module, FiltroV::ANCHO_PARAM));
        addParam(createParamCentered<OmnifonHorizSlider>(mm2px(Vec(26.5f, 49.5f)), module, FiltroV::CORTE_PARAM));
        addParam(createParamCentered<OmnifonSilverLargeKnob>(mm2px(Vec(26.5f, 71.5f)), module, FiltroV::CENTRO_PARAM));
        addParam(createParamCentered<OmnifonHorizSlider>(mm2px(Vec(26.5f, 101.0f)), module, FiltroV::MOD_PARAM));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 26.0f)), module, FiltroV::AUDIO_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 47.0f)), module, FiltroV::ANCHO_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 71.5f)), module, FiltroV::PITCH_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 101.0f)), module, FiltroV::MOD_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(40.3f, 29.5f)), module, FiltroV::LOW_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(40.3f, 60.5f)), module, FiltroV::HIGH_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(40.3f, 91.5f)), module, FiltroV::BAND_OUTPUT));
    }
};

Model* modelFiltroV = createModel<FiltroV, FiltroVWidget>("Omnifon-FiltroV");
