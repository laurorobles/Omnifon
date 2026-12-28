#include "plugin.hpp"

struct Secuenciador : Module {
    enum ParamId {
        ENUMS(ROWA_PARAMS, 10),
        ENUMS(ROWB_PARAMS, 10),
        ENUMS(ROWC_PARAMS, 10),
        ENUMS(SW_PARAMS, 10),
        PARAMS_LEN
    };
    enum InputId {
        CLOCK_INPUT,
        RESET_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        GATE_OUTPUT,
        ROWA_OUTPUT,
        ROWB_OUTPUT,
        ROWC_OUTPUT,
        VOLT_OUTPUT,
        ENUMS(STEP_OUTPUTS, 10),
        OUTPUTS_LEN
    };
    enum LightId {
        ENUMS(STEP_LIGHTS, 10),
        LIGHTS_LEN
    };

    int step = 0;
    bool started = false;
    dsp::SchmittTrigger clockTrig, resetTrig;

    Secuenciador() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        static const float kDefaultRowA[10] = { 0.f, 7.f, 10.f, 3.f, 12.f, 5.f, 15.f, 7.f, 2.f, 10.f };
        static const float kDefaultRowB[10] = { 0.15f, 0.75f, 0.35f, 0.85f, 0.25f, 0.65f, 0.90f, 0.40f, 0.55f, 0.30f };
        static const float kDefaultRowC[10] = { 0.75f, 0.25f, 0.55f, 0.30f, 0.85f, 0.20f, 0.50f, 0.35f, 0.60f, 0.45f };

        for (int i = 0; i < 10; ++i) {
            const std::string sNum = std::to_string(i + 1);
            configParam(ROWA_PARAMS + i, 0.f, 24.f, kDefaultRowA[i], "Fila 1 Paso " + sNum + " (Semitonos)", " st");
            configParam(ROWB_PARAMS + i, 0.f, 10.f, kDefaultRowB[i] * 10.f, "Fila 2 Paso " + sNum, " V");
            configParam(ROWC_PARAMS + i, 0.f, 10.f, kDefaultRowC[i] * 10.f, "Fila 3 Paso " + sNum, " V");
            configSwitch(SW_PARAMS + i, 0.f, 1.f, 1.f, "Compuerta Paso " + sNum, {"Mudo", "Activo"});
            configOutput(STEP_OUTPUTS + i, "Pulso Paso " + sNum + " (puentear a reinicio para ciclo de " + std::to_string(i) + " pasos)");
        }

        configInput(CLOCK_INPUT, "Pulsos (Reloj de avance)");
        configInput(RESET_INPUT, "Reinicio al Paso 1");

        configOutput(GATE_OUTPUT, "Salida de pulsos / compuerta (0–10V)");
        configOutput(ROWA_OUTPUT, "Fila 1 cuantizada (1V/oct, 0–2V)");
        configOutput(ROWB_OUTPUT, "Fila 2 continua (0–10V)");
        configOutput(ROWC_OUTPUT, "Fila 3 continua (0–10V)");
        configOutput(VOLT_OUTPUT, "Voltaje continuo Fila 1 sin cuantizar (0–2V)");
    }

    void onReset() override {
        step = 0;
        started = false;
    }

    void process(const ProcessArgs& args) override {
        // Note: in VCV Rack cables have a 1-sample propagation delay, so if Step K (0-indexed, e.g. Step 6 = index 5)
        // is patched into RESET_INPUT, when `step` reaches K, `STEP_OUTPUTS + K` goes to 10V on that sample,
        // and on the very next sample `resetTrig` fires and snaps `step` cleanly to 0 — identically to Pavón's Fig. IV.38!
        if (resetTrig.process(inputs[RESET_INPUT].getVoltage(), 0.2f, 1.5f)) {
            step = 0;
            started = true;
        }
        if (clockTrig.process(inputs[CLOCK_INPUT].getVoltage(), 0.2f, 1.5f)) {
            if (!started) {
                step = 0;
                started = true;
            } else {
                step = (step + 1) % 10;
            }
        }

        const float semi = params[ROWA_PARAMS + step].getValue();
        const float pitchQuant = std::round(semi) / 12.f;
        const float pitchRaw = semi / 12.f;
        const float rowB = params[ROWB_PARAMS + step].getValue();
        const float rowC = params[ROWC_PARAMS + step].getValue();
        const bool swOn = params[SW_PARAMS + step].getValue() >= 0.5f;
        const bool clkHigh = inputs[CLOCK_INPUT].isConnected() ? (inputs[CLOCK_INPUT].getVoltage() >= 1.0f) : true;

        outputs[ROWA_OUTPUT].setVoltage(pitchQuant);
        outputs[VOLT_OUTPUT].setVoltage(pitchRaw);
        outputs[ROWB_OUTPUT].setVoltage(rowB);
        outputs[ROWC_OUTPUT].setVoltage(rowC);
        outputs[GATE_OUTPUT].setVoltage((swOn && clkHigh) ? 10.f : 0.f);

        for (int k = 0; k < 10; ++k) {
            const float active = (k == step) ? 1.f : 0.f;
            outputs[STEP_OUTPUTS + k].setVoltage(active * 10.f);
            lights[STEP_LIGHTS + k].setBrightnessSmooth(active, args.sampleTime);
        }
    }

    json_t* dataToJson() override {
        json_t* rootJ = json_object();
        json_object_set_new(rootJ, "step", json_integer(step));
        return rootJ;
    }

    void dataFromJson(json_t* rootJ) override {
        json_t* sJ = json_object_get(rootJ, "step");
        if (sJ) step = math::clamp((int)json_integer_value(sJ), 0, 9);
    }
};

struct SecuenciadorWidget : ModuleWidget {
    SecuenciadorWidget(Secuenciador* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 28, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Secuenciador");

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 25.0f)), module, Secuenciador::CLOCK_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(24.0f, 25.0f)), module, Secuenciador::RESET_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(11.0f, 43.5f)), module, Secuenciador::GATE_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(11.0f, 61.0f)), module, Secuenciador::ROWA_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(11.0f, 78.0f)), module, Secuenciador::ROWB_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(11.0f, 95.0f)), module, Secuenciador::ROWC_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(11.0f, 111.0f)), module, Secuenciador::VOLT_OUTPUT));

        for (int i = 0; i < 10; ++i) {
            const float sx = 36.0f + i * 10.8f;
            addChild(createLightCentered<MediumLight<RedLight>>(mm2px(Vec(sx, 16.5f)), module, Secuenciador::STEP_LIGHTS + i));
            addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(sx, 26.0f)), module, Secuenciador::STEP_OUTPUTS + i));

            addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(sx, 48.0f)), module, Secuenciador::ROWA_PARAMS + i));
            addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(sx, 67.0f)), module, Secuenciador::ROWB_PARAMS + i));
            addParam(createParamCentered<OmnifonBlackSmallKnob>(mm2px(Vec(sx, 86.0f)), module, Secuenciador::ROWC_PARAMS + i));

            addParam(createParamCentered<OmnifonToggleSwitch>(mm2px(Vec(sx, 108.0f)), module, Secuenciador::SW_PARAMS + i));
        }
    }
};

Model* modelSecuenciador = createModel<Secuenciador, SecuenciadorWidget>("Omnifon-Secuenciador");
