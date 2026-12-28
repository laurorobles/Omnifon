#include "plugin.hpp"

Plugin* pluginInstance = nullptr;

void init(Plugin* p) {
    pluginInstance = p;

    p->addModel(modelOscilador);
    p->addModel(modelFiltroV);
    p->addModel(modelFiltroO);
    p->addModel(modelIntegrador);
    p->addModel(modelEnvolvedor);
    p->addModel(modelModAnular);
    p->addModel(modelAleator);
    p->addModel(modelRuidor);
    p->addModel(modelReverberal);
    p->addModel(modelPulsador);
    p->addModel(modelSecuenciador);
    p->addModel(modelPrototipo60);
}
