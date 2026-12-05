cmake_minimum_required(VERSION 3.22)
project(Omnifon VERSION 2.1.0)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_OSX_DEPLOYMENT_TARGET "11.0" CACHE STRING "Minimum macOS deployment version")
option(OMNIFON_COPY_PLUGIN "Copy plugin to system folders after build" ON)

include(FetchContent)
FetchContent_Declare(
    JUCE
    GIT_REPOSITORY https://github.com/juce-framework/JUCE.git
    GIT_TAG 8.0.4
    GIT_SHALLOW TRUE
)
FetchContent_MakeAvailable(JUCE)

juce_add_binary_data(OmnifonAssets
    SOURCES
        Assets/faceplate_clean.jpg
        Assets/knob_black.jpg
        Assets/knob_silver.jpg
)

if(APPLE)
    set(OMNIFON_FORMATS AU VST3 Standalone)
else()
    set(OMNIFON_FORMATS VST3 Standalone)
endif()

juce_add_plugin(Omnifon
    COMPANY_NAME "Extasis Records"
    COMPANY_WEBSITE "https://laurorobles.github.io/Omnifon/"
    BUNDLE_ID "com.extasisrecords.omnifon"
    IS_SYNTH TRUE
    NEEDS_MIDI_INPUT TRUE
    NEEDS_MIDI_OUTPUT FALSE
    IS_MIDI_EFFECT FALSE
    EDITOR_WANTS_KEYBOARD_FOCUS TRUE
    COPY_PLUGIN_AFTER_BUILD ${OMNIFON_COPY_PLUGIN}
    PLUGIN_MANUFACTURER_CODE Lrob
    PLUGIN_CODE Omni
    FORMATS ${OMNIFON_FORMATS}
    PRODUCT_NAME "Omnifon"
)

target_sources(Omnifon
    PRIVATE
        Source/PluginProcessor.cpp
        Source/PluginEditor.cpp
)

target_include_directories(Omnifon
    PRIVATE
        Source
        Source/DSP
)

target_compile_definitions(Omnifon
    PUBLIC
        JUCE_WEB_BROWSER=0
        JUCE_USE_CURL=0
        JUCE_VST3_CAN_REPLACE_VST2=0
)

target_link_libraries(Omnifon
    PRIVATE
        OmnifonAssets
        juce::juce_audio_utils
        juce::juce_dsp
    PUBLIC
        juce::juce_recommended_config_flags
        juce::juce_recommended_lto_flags
        juce::juce_recommended_warning_flags
)
