#include "plugin.hpp"

struct ModAnular : Module {
    enum ParamId {
        NIVEL_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        A_INPUT,
        B_INPUT,
        MOD_INPUT,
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

    omnifon::AnilloDSP dsp[16];
    float lastSr = 0.f;

    ModAnular() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(NIVEL_PARAM, 0.f, 1.5f, 0.85f, "Nivel de modulación anular", "%", 0.f, 100.f);

        configInput(A_INPUT, "Señal A");
        configInput(B_INPUT, "Portadora B (normalizada a 220 Hz interno)");
        configInput(MOD_INPUT, "Modulación de portadora (1V/oct o AM)");

        configOutput(S1_OUTPUT, "Salida 1");
        configOutput(S2_OUTPUT, "Salida 2");
        configBypass(A_INPUT, S1_OUTPUT);
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            for (int c = 0; c < 16; ++c) dsp[c].prepare(args.sampleRate);
        }

        const bool hasB = inputs[B_INPUT].isConnected();
        const bool hasM = inputs[MOD_INPUT].isConnected();
        const int channels = std::max({1,
            inputs[A_INPUT].getChannels(),
            inputs[B_INPUT].getChannels(),
            inputs[MOD_INPUT].getChannels()});

        const float nivel = params[NIVEL_PARAM].getValue();

        for (int c = 0; c < channels; ++c) {
            dsp[c].nivel = nivel;
            const float a = inputs[A_INPUT].getPolyVoltage(c) * 0.2f;
            const float b = hasB ? inputs[B_INPUT].getPolyVoltage(c) * 0.2f : 0.f;
            const float m = hasM ? (hasB ? inputs[MOD_INPUT].getPolyVoltage(c) * 0.2f : inputs[MOD_INPUT].getPolyVoltage(c)) : 0.f;
            float o1 = 0.f, o2 = 0.f;
            dsp[c].process(a, hasB, b, hasM, m, o1, o2);
            outputs[S1_OUTPUT].setVoltage(o1 * 5.f, c);
            outputs[S2_OUTPUT].setVoltage(o2 * 5.f, c);
        }

        outputs[S1_OUTPUT].setChannels(channels);
        outputs[S2_OUTPUT].setChannels(channels);
    }
};

struct ModAnularWidget : ModuleWidget {
    ModAnularWidget(ModAnular* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 8, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "ModAnular");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(12.0f, 25.5f)), module, ModAnular::A_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(28.6f, 25.5f)), module, ModAnular::B_INPUT));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(20.32f, 58.0f)), module, ModAnular::NIVEL_PARAM));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(20.32f, 80.0f)), module, ModAnular::MOD_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(12.5f, 107.0f)), module, ModAnular::S1_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(28.1f, 107.0f)), module, ModAnular::S2_OUTPUT));
    }
};

Model* modelModAnular = createModel<ModAnular, ModAnularWidget>("Omnifon-ModAnular");
