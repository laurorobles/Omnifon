#include "plugin.hpp"

struct Pulsador : Module {
    enum ParamId {
        START_PARAM,
        STOP_PARAM,
        ANCHO_PARAM,
        RELOJ_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        START_INPUT,
        STOP_INPUT,
        ANCHO_INPUT,
        RELOJ_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        P1_OUTPUT,
        P2_OUTPUT,
        INV_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        PULSE_LIGHT,
        LIGHTS_LEN
    };

    omnifon::PulsadorDSP dsp;
    omnifon::DawSyncInfo noSync {};
    dsp::BooleanTrigger btnStart, btnStop;
    float lastSr = 0.f;

    Pulsador() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configButton(START_PARAM, "Inicio (Arrancar reloj)");
        configButton(STOP_PARAM, "Fin (Detener reloj)");
        configParam(ANCHO_PARAM, 0.05f, 0.95f, 0.35f, "Ancho de pulsos", "%", 0.f, 100.f);
        // Log2 rate: 0.1 Hz (log2=-3.321928) to 40 Hz (log2=5.321928), default 4.5 Hz (log2=2.169925)
        configParam(RELOJ_PARAM, -3.3219281f, 5.3219281f, 2.169925f, "Frecuencia de reloj", " Hz", 2.f);

        configInput(START_INPUT, "Pulso de inicio");
        configInput(STOP_INPUT, "Pulso de paro (fin)");
        configInput(ANCHO_INPUT, "Ancho de pulso CV (±5V)");
        configInput(RELOJ_INPUT, "Velocidad de reloj CV (1V/oct)");

        configOutput(P1_OUTPUT, "Pulsos 1 (0–10V)");
        configOutput(P2_OUTPUT, "Pulsos 2 (0–10V)");
        configOutput(INV_OUTPUT, "Pulsos invertidos en antifase (0–10V)");
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            dsp.prepare(args.sampleRate);
        }

        if (btnStart.process(params[START_PARAM].getValue() >= 0.5f)) {
            dsp.running = true;
            dsp.ph = 0.0;
        }
        if (btnStop.process(params[STOP_PARAM].getValue() >= 0.5f)) {
            dsp.running = false;
        }

        dsp.ancho = params[ANCHO_PARAM].getValue();
        dsp.reloj = std::pow(2.f, params[RELOJ_PARAM].getValue());

        const float a = inputs[START_INPUT].getVoltage() >= 1.f ? 1.f : 0.f;
        const float b = inputs[STOP_INPUT].getVoltage() >= 1.f ? 1.f : 0.f;
        const bool hasW = inputs[ANCHO_INPUT].isConnected();
        const float wCv = hasW ? inputs[ANCHO_INPUT].getVoltage() * 0.2f : 0.f;
        const bool hasR = inputs[RELOJ_INPUT].isConnected();
        const float rCv = hasR ? inputs[RELOJ_INPUT].getVoltage() : 0.f;

        float o1 = 0.f, o2 = 0.f, o3 = 0.f;
        dsp.process(a, b, wCv, hasW, rCv, hasR, noSync, o1, o2, o3);

        outputs[P1_OUTPUT].setVoltage(o1 * 10.f);
        outputs[P2_OUTPUT].setVoltage(o2 * 10.f);
        outputs[INV_OUTPUT].setVoltage(o3 * 10.f);
        lights[PULSE_LIGHT].setBrightnessSmooth(o1, args.sampleTime);
    }

    json_t* dataToJson() override {
        json_t* rootJ = json_object();
        json_object_set_new(rootJ, "running", json_boolean(dsp.running));
        return rootJ;
    }

    void dataFromJson(json_t* rootJ) override {
        json_t* rJ = json_object_get(rootJ, "running");
        if (rJ) dsp.running = json_boolean_value(rJ);
    }
};

struct PulsadorWidget : ModuleWidget {
    PulsadorWidget(Pulsador* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 8, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Pulsador");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(12.0f, 24.5f)), module, Pulsador::START_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(28.6f, 24.5f)), module, Pulsador::STOP_INPUT));
        addParam(createParamCentered<OmnifonPushButton>(mm2px(Vec(12.0f, 35.5f)), module, Pulsador::START_PARAM));
        addParam(createParamCentered<OmnifonPushButton>(mm2px(Vec(28.6f, 35.5f)), module, Pulsador::STOP_PARAM));
        addChild(createLightCentered<SmallLight<RedLight>>(mm2px(Vec(20.32f, 35.5f)), module, Pulsador::PULSE_LIGHT));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 54.0f)), module, Pulsador::ANCHO_INPUT));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(27.5f, 54.0f)), module, Pulsador::ANCHO_PARAM));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 81.0f)), module, Pulsador::RELOJ_INPUT));
        addParam(createParamCentered<OmnifonSilverMedKnob>(mm2px(Vec(27.5f, 81.0f)), module, Pulsador::RELOJ_PARAM));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(10.0f, 107.0f)), module, Pulsador::P1_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(20.32f, 107.0f)), module, Pulsador::P2_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(30.6f, 107.0f)), module, Pulsador::INV_OUTPUT));
    }
};

Model* modelPulsador = createModel<Pulsador, PulsadorWidget>("Omnifon-Pulsador");
