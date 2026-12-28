#include "plugin.hpp"

struct Ruidor : Module {
    enum ParamId {
        PARAMS_LEN
    };
    enum InputId {
        INPUTS_LEN
    };
    enum OutputId {
        BLANCO_OUTPUT,
        ROSA_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        LIGHTS_LEN
    };

    omnifon::RuidorDSP dsp;

    Ruidor() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configOutput(BLANCO_OUTPUT, "Ruido blanco calibrado (±5V)");
        configOutput(ROSA_OUTPUT, "Ruido rosa -3 dB/oct (±5V)");
    }

    void process(const ProcessArgs&) override {
        float w = 0.f, p = 0.f;
        dsp.process(w, p);
        outputs[BLANCO_OUTPUT].setVoltage(w * 5.f);
        outputs[ROSA_OUTPUT].setVoltage(p * 5.f);
    }
};

struct RuidorWidget : ModuleWidget {
    RuidorWidget(Ruidor* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 4, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Ruidor");

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(10.16f, 44.0f)), module, Ruidor::BLANCO_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(10.16f, 84.0f)), module, Ruidor::ROSA_OUTPUT));
    }
};

Model* modelRuidor = createModel<Ruidor, RuidorWidget>("Omnifon-Ruidor");
