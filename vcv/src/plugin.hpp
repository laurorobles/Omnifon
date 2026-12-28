#pragma once

#include <rack.hpp>
#include "OmnifonDSP.h"

using namespace rack;

extern Plugin* pluginInstance;

// 12 Models in the ExtasisRecords-Omnifon collection
extern Model* modelOscilador;
extern Model* modelFiltroV;
extern Model* modelFiltroO;
extern Model* modelIntegrador;
extern Model* modelEnvolvedor;
extern Model* modelModAnular;
extern Model* modelAleator;
extern Model* modelRuidor;
extern Model* modelReverberal;
extern Model* modelPulsador;
extern Model* modelSecuenciador;
extern Model* modelPrototipo60;

// ── Custom Omnifón Hardware Widgets (100% pure-vector NanoVG SVGs)

struct OmnifonSilverLargeKnob : app::SvgKnob {
    OmnifonSilverLargeKnob() {
        minAngle = -0.83f * float(M_PI);
        maxAngle = 0.83f * float(M_PI);
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/KnobSilverLarge.svg")));
    }
};

struct OmnifonSilverMedKnob : app::SvgKnob {
    OmnifonSilverMedKnob() {
        minAngle = -0.83f * float(M_PI);
        maxAngle = 0.83f * float(M_PI);
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/KnobSilverMed.svg")));
    }
};

struct OmnifonBlackMedKnob : app::SvgKnob {
    OmnifonBlackMedKnob() {
        minAngle = -0.83f * float(M_PI);
        maxAngle = 0.83f * float(M_PI);
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/KnobBlackMed.svg")));
    }
};

struct OmnifonBlackSmallKnob : app::SvgKnob {
    OmnifonBlackSmallKnob() {
        minAngle = -0.83f * float(M_PI);
        maxAngle = 0.83f * float(M_PI);
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/KnobBlackSmall.svg")));
    }
};

struct OmnifonInPort : app::SvgPort {
    OmnifonInPort() {
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/PortIn.svg")));
    }
};

struct OmnifonOutPort : app::SvgPort {
    OmnifonOutPort() {
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/PortOut.svg")));
    }
};

struct OmnifonHorizSlider : app::SvgSlider {
    OmnifonHorizSlider() {
        horizontal = true;
        setBackgroundSvg(Svg::load(asset::plugin(pluginInstance, "res/components/SliderHorizBg.svg")));
        setHandleSvg(Svg::load(asset::plugin(pluginInstance, "res/components/SliderHorizHandle.svg")));
        setHandlePosCentered(
            math::Vec(mm2px(2.4f), mm2px(1.8f)),
            math::Vec(mm2px(19.6f), mm2px(1.8f))
        );
    }
};

struct OmnifonVertSlider : app::SvgSlider {
    OmnifonVertSlider() {
        horizontal = false;
        setBackgroundSvg(Svg::load(asset::plugin(pluginInstance, "res/components/SliderVertBg.svg")));
        setHandleSvg(Svg::load(asset::plugin(pluginInstance, "res/components/SliderVertHandle.svg")));
        setHandlePosCentered(
            math::Vec(mm2px(1.9f), mm2px(25.2f)),
            math::Vec(mm2px(1.9f), mm2px(2.8f))
        );
    }
};

struct OmnifonToggleSwitch : app::SvgSwitch {
    OmnifonToggleSwitch() {
        addFrame(Svg::load(asset::plugin(pluginInstance, "res/components/Switch_0.svg")));
        addFrame(Svg::load(asset::plugin(pluginInstance, "res/components/Switch_1.svg")));
    }
};

struct OmnifonPushButton : app::SvgSwitch {
    OmnifonPushButton() {
        momentary = true;
        addFrame(Svg::load(asset::plugin(pluginInstance, "res/components/Push_0.svg")));
        addFrame(Svg::load(asset::plugin(pluginInstance, "res/components/Push_1.svg")));
    }
};

struct OmnifonScrew : app::SvgScrew {
    OmnifonScrew() {
        setSvg(Svg::load(asset::plugin(pluginInstance, "res/components/ScrewOmnifon.svg")));
    }
};

// Helper: attach themed Light + Dark aluminum panel + 4 corner Phillips screws
inline void setupOmnifonPanel(app::ModuleWidget* mw, const std::string& panelName) {
    mw->setPanel(createPanel(
        asset::plugin(pluginInstance, "res/panels/" + panelName + ".svg"),
        asset::plugin(pluginInstance, "res/panels/" + panelName + "-dark.svg")
    ));
    const float w = mw->box.size.x;
    const float h = mw->box.size.y;
    const float m = mm2px(3.2f);
    auto addScrewAt = [&](float cx, float cy) {
        auto* s = createWidget<OmnifonScrew>(math::Vec(0.f, 0.f));
        s->box.pos = math::Vec(cx - s->box.size.x * 0.5f, cy - s->box.size.y * 0.5f);
        mw->addChild(s);
    };
    addScrewAt(m, m);
    addScrewAt(w - m, m);
    addScrewAt(m, h - m);
    addScrewAt(w - m, h - m);
}
