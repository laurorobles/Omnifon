#include "plugin.hpp"

struct Aleator : Module {
    enum ParamId {
        RATE_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        PULSO_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        ESCALON_OUTPUT,
        SUAVE_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        ACT_LIGHT,
        LIGHTS_LEN
    };

    omnifon::Rng rng { 0xa1ea7u };
    dsp::SchmittTrigger trig;
    double ph = 0.0;
    float value = 0.f;
    float smooth = 0.f;

    Aleator() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        configParam(RATE_PARAM, 0.2f, 25.f, 2.5f, "Reloj autónomo interno", " Hz");
        configInput(PULSO_INPUT, "Pulso de muestreo externo (normalizado a reloj interno)");
        configOutput(ESCALON_OUTPUT, "Escalón (Sample & Hold ±5V)");
        configOutput(SUAVE_OUTPUT, "Suave (Continua filtrada ±5V)");
    }

    void process(const ProcessArgs& args) override {
        bool fire = false;
        if (inputs[PULSO_INPUT].isConnected()) {
            fire = trig.process(inputs[PULSO_INPUT].getVoltage(), 0.2f, 1.5f);
        } else {
            const float rate = params[RATE_PARAM].getValue();
            ph += static_cast<double>(rate) * args.sampleTime;
            if (ph >= 1.0) {
                ph -= 1.0;
                fire = true;
            }
        }
        if (fire) value = rng.bipolar();

        const float cutoff = inputs[PULSO_INPUT].isConnected() ? 2.4f : std::max(1.2f, params[RATE_PARAM].getValue() * 0.85f);
        const float cSmooth = 1.f - std::exp(-2.f * float(M_PI) * cutoff * args.sampleTime);
        smooth += (value - smooth) * cSmooth;

        outputs[ESCALON_OUTPUT].setVoltage(value * 5.f);
        outputs[SUAVE_OUTPUT].setVoltage(smooth * 5.f);
        lights[ACT_LIGHT].setBrightnessSmooth(std::abs(value), args.sampleTime);
    }
};

struct AleatorWidget : ModuleWidget {
    AleatorWidget(Aleator* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 6, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Aleator");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(15.24f, 28.0f)), module, Aleator::PULSO_INPUT));
        addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(15.24f, 58.0f)), module, Aleator::RATE_PARAM));
        addChild(createLightCentered<SmallLight<RedLight>>(mm2px(Vec(15.24f, 67.5f)), module, Aleator::ACT_LIGHT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(15.24f, 84.0f)), module, Aleator::ESCALON_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(15.24f, 107.0f)), module, Aleator::SUAVE_OUTPUT));
    }
};

Model* modelAleator = createModel<Aleator, AleatorWidget>("Omnifon-Aleator");
