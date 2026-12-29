/* SPDX-License-Identifier: MIT
 * Omnifón FM-1 Edition — Complete 14-Module C99 Float DSP Engine & 25 Historical Patches
 * Original instrument & 1981 documentation: Ing. Raúl Pavón Sarrelangue (c. 1960–1981)
 * DSP architecture & virtual reconstruction: Lauro Robles (@laurorobles) · Extasis Records
 *
 * Strict JieLi AC791N / pi32v2 C99 rules:
 *  - Single-precision float ONLY (every literal suffixed with 'f', zero double, zero int64 div)
 *  - Zero dynamic memory allocations; large reverb buffers placed in PLAT_POOL (.pool SRAM)
 */
#pragma once
#include <stdint.h>

#define OMN_SR 44118.0f
#define OMN_INV_SR (1.0f / 44118.0f)
#define OMN_NUM_PATCHES 25
#define OMN_MAX_CABLES 24
#define OMN_SCOPE_LEN 256

/* ── Output Jacks across all 14 Omnifón Modules */
enum {
    OUT_NONE = 0,
    /* 1. Envolvedor */
    OUT_ENV_S1, OUT_ENV_S2,
    /* 2. Aleator */
    OUT_ALE_ESC, OUT_ALE_SUAVE,
    /* 3. Mod. Anular */
    OUT_ANI_SAL1, OUT_ANI_SAL2,
    /* 4. Ruidor */
    OUT_RUI_BLANCO, OUT_RUI_ROSA,
    /* 5. Reverberal */
    OUT_REV_SAL1, OUT_REV_SAL2,
    /* 6. Integrador Envolv. */
    OUT_INT_SAL1, OUT_INT_SAL2, OUT_INT_PULSO,
    /* 7. Oscilador 1 */
    OUT_OSC1_SEN, OUT_OSC1_TRI, OUT_OSC1_RAMPA, OUT_OSC1_CUAD,
    /* 8. Oscilador 2 */
    OUT_OSC2_SEN, OUT_OSC2_TRI, OUT_OSC2_RAMPA, OUT_OSC2_CUAD,
    /* 9. Filtro-V */
    OUT_FIV_BAJOS, OUT_FIV_ALTOS, OUT_FIV_BANDA,
    /* 10. Filtro-O (Suma + 10 individual octave taps) */
    OUT_FIO_SUMA,
    OUT_FIO_B0, OUT_FIO_B1, OUT_FIO_B2, OUT_FIO_B3, OUT_FIO_B4,
    OUT_FIO_B5, OUT_FIO_B6, OUT_FIO_B7, OUT_FIO_B8, OUT_FIO_B9,
    /* 11. Pulsador */
    OUT_PUL_1, OUT_PUL_2, OUT_PUL_INV,
    /* 12. Secuenciador 3x10 */
    OUT_SEQ_PULSO, OUT_SEQ_A, OUT_SEQ_B, OUT_SEQ_C, OUT_SEQ_VOLT,
    OUT_SEQ_ST0, OUT_SEQ_ST1, OUT_SEQ_ST2, OUT_SEQ_ST3, OUT_SEQ_ST4,
    OUT_SEQ_ST5, OUT_SEQ_ST6, OUT_SEQ_ST7, OUT_SEQ_ST8, OUT_SEQ_ST9,
    /* 13. Teclado */
    OUT_TEC_VOLT, OUT_TEC_PULSO,
    NUM_OUT_PINS
};

/* ── Input Jacks across all 14 Omnifón Modules */
enum {
    IN_ENV_ENTRADA = 0, IN_ENV_CONTROL,
    IN_ALE_PULSO,
    IN_ANI_A, IN_ANI_B, IN_ANI_MOD,
    IN_REV_E1, IN_REV_E2,
    IN_INT_PULSO,
    IN_OSC1_FREC, IN_OSC1_MOD,
    IN_OSC2_FREC, IN_OSC2_MOD,
    IN_FIV_ENTRADA, IN_FIV_ANCHO_CV, IN_FIV_CONTROL, IN_FIV_MOD,
    IN_FIO_ENTRADA,
    IN_PUL_INICIO, IN_PUL_FIN, IN_PUL_ANCHO_CV, IN_PUL_RELOJ_CV,
    IN_SEQ_PULSO, IN_SEQ_REINICIO,
    IN_SAL_IZQ, IN_SAL_DER,
    NUM_IN_PINS
};

typedef struct {
    uint8_t from;
    uint8_t to;
} omn_cable_t;

/* Serializable Patch / Snapshot State (fits in Flash Store < 512 bytes!) */
#define OMN_STATE_MAGIC 0x4F4D4E32u /* "OMN2" */
typedef struct {
    uint32_t magic;
    uint8_t patch_idx;
    int8_t octave;          /* -2 .. +2 */
    uint8_t sync_mode;      /* 0: Free Hz, 1..6: BPM / MIDI Clock divisions */
    uint8_t scope_xy;       /* 0: Time Waveform CRT, 1: Lissajous X-Y (Icofón 1976) */
    uint16_t bpm;           /* 40 .. 240 BPM */

    /* Module Parameters */
    float pul_reloj;        /* 0.2 .. 40.0 Hz */
    float pul_ancho;        /* 0.05 .. 0.95 */
    uint8_t pul_running;    /* 0 / 1 */

    float osc1_freq;        /* 5.0 .. 20000.0 Hz */
    float osc1_fino;        /* -7.0 .. +7.0 st */
    float osc1_ancho;       /* 0.05 .. 0.95 */
    float osc1_mod;         /* 0.0 .. 1.0 */
    uint8_t osc1_rec;       /* 0: dir., 1: rec. */

    float osc2_freq;        /* 5.0 .. 20000.0 Hz */
    float osc2_fino;        /* -7.0 .. +7.0 st */
    float osc2_ancho;       /* 0.05 .. 0.95 */
    float osc2_mod;         /* 0.0 .. 1.0 */
    uint8_t osc2_rec;       /* 0: dir., 1: rec. */

    float ani_nivel;        /* 0.0 .. 1.0 */

    float int_ataque;       /* 0.005 .. 5.0 s */
    float int_duracion;     /* 0.005 .. 5.0 s */
    float int_decaimiento;  /* 0.005 .. 5.0 s */
    uint8_t int_auto;       /* 0: ext., 1: int. LFO */

    float env_nivel;        /* 0.0 .. 1.0 */
    float env_mod;          /* 0.0 .. 1.0 */

    float fiv_centro;       /* 5.0 .. 15000.0 Hz */
    float fiv_corte;        /* -2.0 .. +2.0 oct */
    float fiv_ancho;        /* 0.0 .. 1.0 */
    float fiv_mod;          /* -4.0 .. +4.0 */

    float fio_corte;        /* 0.0 .. 1.0 */
    float fio_suma;         /* 0.0 .. 1.0 */
    float fio_gains[10];    /* 10 octave bands: 25Hz .. 13kHz */

    float rev_intensidad;   /* 0.0 .. 1.0 */
    float rev_tiempo;       /* 0.0 .. 1.0 */

    float tec_portamento;   /* 0.0 .. 1.0 s */
    float sal_volumen;      /* 0.0 .. 1.0 */

    /* 3x10 Sequencer Matrix */
    int8_t seq_a[10];       /* Row A: 0 .. 24 semitones */
    uint8_t seq_b[10];      /* Row B: 0 .. 100 (%) */
    uint8_t seq_c[10];      /* Row C: 0 .. 100 (%) */
    uint16_t seq_sw_mask;   /* Bit k = step k active (bits 0..9) */

    /* Complete Pin Matrix Routing: routing[in_pin] = out_pin */
    uint8_t routing[NUM_IN_PINS];
} omn_state_t;

/* Live Telemetry for 60 FPS Hardware Display & Modular Activity LEDs */
typedef struct {
    uint8_t seq_step;       /* 0..9 */
    uint8_t env_pct;        /* 0..100 */
    uint8_t pul_high;       /* 0/1 */
    uint8_t gate_high;      /* 0/1 */
    int8_t active_note;     /* MIDI note or -1 */
    uint8_t cable_count;    /* Active patch cords */
    uint8_t vu_l;           /* 0..100 stereo left VU meter */
    uint8_t vu_r;           /* 0..100 stereo right VU meter */
    float fiv_eff_hz;       /* Live modulated Filtro-V cutoff (Hz) */
    float osc1_eff_hz;      /* Live modulated Oscilador 1 freq (Hz) */
    float osc2_eff_hz;      /* Live modulated Oscilador 2 freq (Hz) */
    uint32_t in_patched_mask;           /* Bit k = 1 if input pin k is patched */
    uint8_t in_level[NUM_IN_PINS];      /* 0..100 smoothed modular activity level per input */
    int8_t scope_l[OMN_SCOPE_LEN];      /* -64 .. +63 */
    int8_t scope_r[OMN_SCOPE_LEN];      /* -64 .. +63 */
    uint32_t scope_wr;
} omn_telemetry_t;

extern omn_state_t g_omn;
extern omn_telemetry_t g_tel;

void omn_dsp_init(void);
void omn_load_patch(int idx);
void omn_set_cable(int in_pin, int out_pin);
int omn_count_cables(void);
void omn_seq_reset(void);
void omn_trigger_integrador(void);

void omn_note_on(int midi_note, int velocity);
void omn_note_off(int midi_note);
void omn_all_notes_off(void);
void omn_pitch_bend(int wheel14);       /* 0..16383, center 8192 -> +-2 st */
void omn_mod_wheel(int val7);           /* 0..127 -> extra filter/vibrato expression */
void omn_midi_clock_tick(void);         /* 24 PPQN external MIDI clock */
void omn_midi_clock_start(void);
void omn_midi_clock_stop(void);

void omn_render_block(int32_t *lr, uint32_t frames, uint32_t master_q12);

const char *omn_patch_name(int idx);
const char *omn_patch_cat(int idx);
const char *omn_out_name(int out_pin);
const char *omn_in_name(int in_pin);
