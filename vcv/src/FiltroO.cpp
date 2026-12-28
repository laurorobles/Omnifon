#include "plugin.hpp"

struct FiltroO : Module {
    enum ParamId {
        CORTE_PARAM,
        SUMA_PARAM,
        ENUMS(BAND_PARAMS, 10),
        PARAMS_LEN
    };
    enum InputId {
        AUDIO_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        SUMA_OUTPUT,
        ENUMS(BAND_OUTPUTS, 10),
        OUTPUTS_LEN
    };
    enum LightId {
        LIGHTS_LEN
    };

    omnifon::FiltroODSP dsp;
    float lastSr = 0.f;

    FiltroO() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(CORTE_PARAM, 0.f, 1.f, 0.85f, "Corte espectral", "%", 0.f, 100.f);
        configParam(SUMA_PARAM, 0.f, 1.f, 0.75f, "Suma maestra", "%", 0.f, 100.f);

        static const char* kBandLabels[10] = {
            "25 Hz", "50 Hz", "100 Hz", "200 Hz", "400 Hz",
            "800 Hz", "1.6 kHz", "3.2 kHz", "6.5 kHz", "13 kHz"
        };
        for (int b = 0; b < 10; ++b) {
            configParam(BAND_PARAMS + b, 0.f, 1.f, 0.7f, std::string("Banda ") + kBandLabels[b], "%", 0.f, 100.f);
            configOutput(BAND_OUTPUTS + b, std::string("Salida directa ") + kBandLabels[b]);
        }
        configInput(AUDIO_INPUT, "Entrada de audio");
        configOutput(SUMA_OUTPUT, "Suma maestra");
        configBypass(AUDIO_INPUT, SUMA_OUTPUT);
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            dsp.prepare(args.sampleRate);
        }

        dsp.corte = params[CORTE_PARAM].getValue();
        dsp.suma = params[SUMA_PARAM].getValue();
        for (int b = 0; b < 10; ++b)
            dsp.gains[b] = params[BAND_PARAMS + b].getValue();

        const float x = inputs[AUDIO_INPUT].getVoltageSum() * 0.2f;
        float oSum = 0.f;
        std::array<float, 10> oBands {};
        dsp.process(x, oSum, oBands);

        outputs[SUMA_OUTPUT].setVoltage(omnifon::softClip(oSum) * 5.f);
        for (int b = 0; b < 10; ++b)
            outputs[BAND_OUTPUTS + b].setVoltage(oBands[b] * 5.f);
    }
};

struct FiltroOWidget : ModuleWidget {
    FiltroOWidget(FiltroO* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 18, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "FiltroO");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(12.0f, 25.0f)), module, FiltroO::AUDIO_INPUT));
        addParam(createParamCentered<OmnifonVertSlider>(mm2px(Vec(12.0f, 60.0f)), module, FiltroO::CORTE_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(12.0f, 93.0f)), module, FiltroO::SUMA_PARAM));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(12.0f, 108.0f)), module, FiltroO::SUMA_OUTPUT));

        for (int b = 0; b < 10; ++b) {
            const float by = 23.0f + b * 9.3f;
            addParam(createParamCentered<OmnifonHorizSlider>(mm2px(Vec(41.0f, by)), module, FiltroO::BAND_PARAMS + b));
            addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(79.0f, by)), module, FiltroO::BAND_OUTPUTS + b));
        }
    }
};

Model* modelFiltroO = createModel<FiltroO, FiltroOWidget>("Omnifon-FiltroO");
