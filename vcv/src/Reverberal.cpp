#include "plugin.hpp"

struct Reverberal : Module {
    enum ParamId {
        INTENSIDAD_PARAM,
        TIEMPO_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        E1_INPUT,
        E2_INPUT,
        INT_CV_INPUT,
        TMP_CV_INPUT,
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

    omnifon::ReverberalDSP dsp;
    float lastSr = 0.f;

    Reverberal() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(INTENSIDAD_PARAM, 0.f, 1.f, 0.42f, "Intensidad (Mezcla)", "%", 0.f, 100.f);
        configParam(TIEMPO_PARAM, 0.f, 1.f, 0.68f, "Tiempo de caída", "%", 0.f, 100.f);

        configInput(E1_INPUT, "Entrada de audio 1");
        configInput(E2_INPUT, "Entrada de audio 2");
        configInput(INT_CV_INPUT, "Intensidad CV (±5V)");
        configInput(TMP_CV_INPUT, "Tiempo CV (±5V)");

        configOutput(S1_OUTPUT, "Salida 1 (Izquierda)");
        configOutput(S2_OUTPUT, "Salida 2 (Derecha)");
        configBypass(E1_INPUT, S1_OUTPUT);
        configBypass(E2_INPUT, S2_OUTPUT);
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            dsp.prepare(args.sampleRate);
        }

        dsp.intensidad = math::clamp(params[INTENSIDAD_PARAM].getValue() + inputs[INT_CV_INPUT].getVoltage() * 0.1f, 0.f, 1.f);
        dsp.tiempo = math::clamp(params[TIEMPO_PARAM].getValue() + inputs[TMP_CV_INPUT].getVoltage() * 0.1f, 0.f, 1.f);

        const float e1 = inputs[E1_INPUT].getVoltageSum() * 0.2f;
        const float e2 = inputs[E2_INPUT].getVoltageSum() * 0.2f;

        float o1 = 0.f, o2 = 0.f;
        dsp.process(e1, e2, o1, o2);

        outputs[S1_OUTPUT].setVoltage(omnifon::softClip(o1) * 5.f);
        outputs[S2_OUTPUT].setVoltage(omnifon::softClip(o2) * 5.f);
    }
};

struct ReverberalWidget : ModuleWidget {
    ReverberalWidget(Reverberal* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 10, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Reverberal");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(15.0f, 25.5f)), module, Reverberal::E1_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(35.8f, 25.5f)), module, Reverberal::E2_INPUT));

        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(15.0f, 55.0f)), module, Reverberal::INTENSIDAD_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(35.8f, 55.0f)), module, Reverberal::TIEMPO_PARAM));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(15.0f, 75.0f)), module, Reverberal::INT_CV_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(35.8f, 75.0f)), module, Reverberal::TMP_CV_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(15.0f, 107.0f)), module, Reverberal::S1_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(35.8f, 107.0f)), module, Reverberal::S2_OUTPUT));
    }
};

Model* modelReverberal = createModel<Reverberal, ReverberalWidget>("Omnifon-Reverberal");
