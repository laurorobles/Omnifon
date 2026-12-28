#include "plugin.hpp"

struct Oscilador : Module {
    enum ParamId {
        FREQ_PARAM,
        FINE_PARAM,
        PWM_PARAM,
        FM_PARAM,
        REC_PARAM,
        PARAMS_LEN
    };
    enum InputId {
        PITCH_INPUT,
        PWM_INPUT,
        FM_INPUT,
        INPUTS_LEN
    };
    enum OutputId {
        SIN_OUTPUT,
        TRI_OUTPUT,
        SAW_OUTPUT,
        SQR_OUTPUT,
        OUTPUTS_LEN
    };
    enum LightId {
        LIGHTS_LEN
    };

    omnifon::OsciladorDSP dsp[16];
    float lastSr = 0.f;

    Oscilador() {
        config(PARAMS_LEN, INPUTS_LEN, OUTPUTS_LEN, LIGHTS_LEN);
        // Log2 frequency: 5 Hz (log2=2.321928) to 20000 Hz (log2=14.287712), default C4 = 261.6256 Hz (log2=8.03136)
        configParam(FREQ_PARAM, 2.3219281f, 14.2877124f, 8.0313597f, "Frecuencia", " Hz", 2.f);
        configParam(FINE_PARAM, -2.f, 2.f, 0.f, "Ajuste fino", " st");
        configParam(PWM_PARAM, 0.05f, 0.95f, 0.5f, "Ancho de pulso", "%", 0.f, 100.f);
        configParam(FM_PARAM, 0.f, 1.f, 0.f, "Modulación en frecuencia", "%", 0.f, 100.f);
        configSwitch(REC_PARAM, 0.f, 1.f, 0.f, "Acoplamiento FM", {"Directo (dir.)", "Rectificado (rec.)"});

        configInput(PITCH_INPUT, "1V/oct Frecuencia");
        configInput(PWM_INPUT, "Ancho de pulso CV (±5V)");
        configInput(FM_INPUT, "Modulación en frecuencia (±5V)");

        configOutput(SIN_OUTPUT, "Senoidal (∿)");
        configOutput(TRI_OUTPUT, "Triangular (∧)");
        configOutput(SAW_OUTPUT, "Rampa (⩘)");
        configOutput(SQR_OUTPUT, "Pulso rectangular (⊓)");
    }

    void process(const ProcessArgs& args) override {
        if (args.sampleRate != lastSr) {
            lastSr = args.sampleRate;
            for (int c = 0; c < 16; ++c) dsp[c].prepare(args.sampleRate);
        }

        const int channels = std::max({1,
            inputs[PITCH_INPUT].getChannels(),
            inputs[PWM_INPUT].getChannels(),
            inputs[FM_INPUT].getChannels()});

        const float baseFreq = std::pow(2.f, params[FREQ_PARAM].getValue());
        const float fine = params[FINE_PARAM].getValue();
        const float pwmBase = params[PWM_PARAM].getValue();
        const float fmAmt = params[FM_PARAM].getValue();
        const bool rec = params[REC_PARAM].getValue() >= 0.5f;

        for (int c = 0; c < channels; ++c) {
            auto& osc = dsp[c];
            osc.frecuencia = baseFreq;
            osc.fino = fine;
            osc.ancho = math::clamp(pwmBase + inputs[PWM_INPUT].getPolyVoltage(c) * 0.1f, 0.05f, 0.95f);
            osc.modulador = fmAmt;
            osc.rec = rec;

            const float cvF = inputs[PITCH_INPUT].getPolyVoltage(c);
            const float cvM = inputs[FM_INPUT].getPolyVoltage(c) * 0.2f; // ±5V -> ±1.0

            float oS = 0.f, oT = 0.f, oR = 0.f, oQ = 0.f;
            osc.process(cvF, cvM, oS, oT, oR, oQ);

            outputs[SIN_OUTPUT].setVoltage(oS * 5.f, c);
            outputs[TRI_OUTPUT].setVoltage(oT * 5.f, c);
            outputs[SAW_OUTPUT].setVoltage(oR * 5.f, c);
            outputs[SQR_OUTPUT].setVoltage(oQ * 5.f, c);
        }

        outputs[SIN_OUTPUT].setChannels(channels);
        outputs[TRI_OUTPUT].setChannels(channels);
        outputs[SAW_OUTPUT].setChannels(channels);
        outputs[SQR_OUTPUT].setChannels(channels);
    }
};

struct OsciladorWidget : ModuleWidget {
    OsciladorWidget(Oscilador* module) {
        setModule(module);
        box.size = Vec(RACK_GRID_WIDTH * 12, RACK_GRID_HEIGHT);
        setupOmnifonPanel(this, "Oscilador");

        addParam(createParamCentered<OmnifonSilverLargeKnob>(mm2px(Vec(30.48f, 32.0f)), module, Oscilador::FREQ_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(30.48f, 56.5f)), module, Oscilador::FINE_PARAM));
        addParam(createParamCentered<OmnifonBlackMedKnob>(mm2px(Vec(30.48f, 77.5f)), module, Oscilador::PWM_PARAM));
        addParam(createParamCentered<OmnifonSilverMedKnob>(mm2px(Vec(30.48f, 101.0f)), module, Oscilador::FM_PARAM));
        addParam(createParamCentered<OmnifonToggleSwitch>(mm2px(Vec(49.5f, 103.0f)), module, Oscilador::REC_PARAM));

        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 29.0f)), module, Oscilador::PITCH_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 76.0f)), module, Oscilador::PWM_INPUT));
        addInput(createInputCentered<OmnifonInPort>(mm2px(Vec(11.0f, 101.0f)), module, Oscilador::FM_INPUT));

        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(49.5f, 26.5f)), module, Oscilador::SIN_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(49.5f, 45.5f)), module, Oscilador::TRI_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(49.5f, 64.5f)), module, Oscilador::SAW_OUTPUT));
        addOutput(createOutputCentered<OmnifonOutPort>(mm2px(Vec(49.5f, 83.5f)), module, Oscilador::SQR_OUTPUT));
    }
};

Model* modelOscilador = createModel<Oscilador, OsciladorWidget>("Omnifon-Oscilador");
