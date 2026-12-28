#include "plugin.hpp"

struct Integrador : Module {
    enum ParamId {
        ATAQUE_PARAM,
        DURACION_PARAM,
        DECAIMIENTO_PARAM,
        MODE_PARAM,
        MANUAL_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        PULSO_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        ENV1_OUTPUT,
        ENV2_OUTPUT,
        PULSO_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        ENV_LIGHT,
        LIGHTS_LEN
    };

    omnifon::IntegradorDSP dsp[16];
    float lastSr = 0.f;

    Integrador() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        // Log10 time from 0.005 s (5 ms, log10=-2.30103) to 5.0 s (log10=0.69897)
        configParam(ATAQUE_PARAM, -2.30103f, 0.69897f, -1.69897f, "Ataque", " s", 10.f);
        configParam(DURACION_PARAM, -2.30103f, 0.69897f, -1.09691f, "Duración", " s", 10.f);
        configParam(DECAIMIENTO_PARAM, -2.30103f, 0.69897f, -0.52288f, "Decaimiento", " s", 10.f);
        configSwitch(MODE_PARAM, 0.f, 1.f, 0.f, "Modo de disparo", {"Externo (ext.)", "Autociclado LFO (int.)"});
        configButton(MANUAL_PARAM, "Disparo manual");

        configInput(PULSO_INPUT, "Pulso / Compuerta");
        configOutput(ENV1_OUTPUT, "Envolvente 1 (0–10V)");
        configOutput(ENV2_OUTPUT, "Envolvente 2 (0–10V)");
        configOutput(PULSO_OUTPUT, "Pulso de compuerta activa (0–10V)");
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            for (int c = 0; c < 16; ++c) dsp[c].prepare(args.sampleRate);
        }

        const float atk = std::pow(10.f, params[ATAQUE_PARAM].getValue());
        const float hold = std::pow(10.f, params[DURACION_PARAM].getValue());
        const float dec = std::pow(10.f, params[DECAIMIENTO_PARAM].getValue());
        const bool autoCycle = params[MODE_PARAM].getValue() >= 0.5f;
        const bool manual = params[MANUAL_PARAM].getValue() >= 0.5f;

        const int channels = std::max(1, inputs[PULSO_INPUT].getChannels());
        float maxEnv = 0.f;

        for (int c = 0; c < channels; ++c) {
            auto& env = dsp[c];
            env.ataque = atk;
            env.duracion = hold;
            env.decaimiento = dec;
            env.autoCycle = autoCycle;
            env.manual = manual;

            const float gateIn = inputs[PULSO_INPUT].getVoltage(c) >= 1.0f ? 1.0f : 0.0f;
            float e1 = 0.f, e2 = 0.f, pls = 0.f;
            env.process(gateIn, e1, e2, pls);

            outputs[ENV1_OUTPUT].setVoltage(e1 * 10.f, c);
            outputs[ENV2_OUTPUT].setVoltage(e2 * 10.f, c);
            outputs[PULSO_OUTPUT].setVoltage(pls * 10.f, c);
            maxEnv = std::max(maxEnv, e1);
        }

        outputs[ENV1_OUTPUT].setChannels(channels);
        outputs[ENV2_OUTPUT].setChannels(channels);
        outputs[PULSO_OUTPUT].setChannels(channels);
        lights[ENV_LIGHT].setBrightnessSmooth(maxEnv, args.sampleTime);
    }
};

struct IntegradorWidget : ModuleWidget {
    IntegradorWidget(Integrador* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 10, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Integrador");

        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(25.4f, 28.0f)), module, Integrador::ATAQUE_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(25.4f, 53.0f)), module, Integrador::DURACION_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(25.4f, 78.0f)), module, Integrador::DECAIMIENTO_PARAM));
        addParam(createParamCentered<OmnifonToggleSwitch>(mm2px(Vec(25.4f, 94.0f)), module, Integrador::MODE_PARAM));
        addParam(createParamCentered<OmnifonPushButton>(mm2px(Vec(38.0f, 94.0f)), module, Integrador::MANUAL_PARAM));
        addChild(createLightCentered<SmallLight<RedLight>>(mm2px(Vec(38.0f, 86.0f)), module, Integrador::ENV_LIGHT));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 94.0f)), module, Integrador::PULSO_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(13.0f, 109.5f)), module, Integrador::ENV1_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(25.4f, 109.5f)), module, Integrador::ENV2_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(38.0f, 109.5f)), module, Integrador::PULSO_OUTPUT));
    }
};

Model* modelIntegrador = createModel<Integrador, IntegradorWidget>("Omnifon-Integrador");
