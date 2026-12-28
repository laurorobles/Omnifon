#include "plugin.hpp"

struct Envolvedor : Module {
    enum ParamId {
        NIVEL_PARAM,
        MOD_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        AUDIO_INPUT,
        CONTROL_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        S1_OUTPUT,
        S2_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        LIGHTS_LEN
    };

    omnifon::EnvolvedorDSP dsp[16];

    Envolvedor() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(NIVEL_PARAM, 0.f, 1.f, 0.f, "Nivel base (Entrada 1)", "%", 0.f, 100.f);
        configParam(MOD_PARAM, 0.f, 1.5f, 1.f, "Modulación CV (Entrada 2)", "%", 0.f, 100.f);

        configInput(AUDIO_INPUT, "Audio (Entrada 1)");
        configInput(CONTROL_INPUT, "Control envolvente (0–10V)");

        configOutput(S1_OUTPUT, "Salida 1");
        configOutput(S2_OUTPUT, "Salida 2");
        configBypass(AUDIO_INPUT, S1_OUTPUT);
    }

    void process(const ProcessArgs&) override {
        const int channels = std::max({1,
            inputs[AUDIO_INPUT].getChannels(),
            inputs[CONTROL_INPUT].getChannels()});

        const float nivel = params[NIVEL_PARAM].getValue();
        const float mod = params[MOD_PARAM].getValue();

        for (int c = 0; c < channels; ++c) {
            dsp[c].nivel = nivel;
            dsp[c].mod = mod;
            const float x = inputs[AUDIO_INPUT].getPolyVoltage(c) * 0.2f;
            const float cv = inputs[CONTROL_INPUT].isConnected()
                ? math::clamp(inputs[CONTROL_INPUT].getPolyVoltage(c) * 0.1f, 0.f, 1.5f)
                : 0.f;
            float o1 = 0.f, o2 = 0.f;
            dsp[c].process(x, cv, o1, o2);
            outputs[S1_OUTPUT].setVoltage(o1 * 5.f, c);
            outputs[S2_OUTPUT].setVoltage(o2 * 5.f, c);
        }

        outputs[S1_OUTPUT].setChannels(channels);
        outputs[S2_OUTPUT].setChannels(channels);
    }
};

struct EnvolvedorWidget : ModuleWidget {
    EnvolvedorWidget(Envolvedor* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 8, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Envolvedor");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 34.0f)), module, Envolvedor::AUDIO_INPUT));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(27.5f, 34.0f)), module, Envolvedor::NIVEL_PARAM));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(10.5f, 67.0f)), module, Envolvedor::CONTROL_INPUT));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(27.5f, 67.0f)), module, Envolvedor::MOD_PARAM));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(12.5f, 107.0f)), module, Envolvedor::S1_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(28.1f, 107.0f)), module, Envolvedor::S2_OUTPUT));
    }
};

Model* modelEnvolvedor = createModel<Envolvedor, EnvolvedorWidget>("Omnifon-Envolvedor");
