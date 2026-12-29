/* SPDX-License-Identifier: MIT
 * Omnifón FM-1 Edition — Complete 14-Module C99 Float DSP Engine & 25 Historical Patches
 * Original instrument & 1981 documentation: Ing. Raúl Pavón Sarrelangue (c. 1960–1981)
 * DSP architecture & virtual reconstruction: Lauro Robles (@laurorobles) · Extasis Records
 */
#include "omnifon_dsp.h"
#include "plat.h"
#include "fastmath.h"

omn_state_t g_omn;
omn_telemetry_t g_tel;

/* ── Reverb Buffer Pool in .pool SRAM (12,588 floats = ~50.3 KB of 336 KB pool) */
#define COMB0_LEN 1116
#define COMB1_LEN 1188
#define COMB2_LEN 1277
#define COMB3_LEN 1356
#define COMB4_LEN 1422
#define COMB5_LEN 1491
#define COMB6_LEN 1557
#define COMB7_LEN 1617
#define AP0_LEN   556
#define AP1_LEN   441
#define AP2_LEN   341
#define AP3_LEN   225
#define REV_POOL_FLOATS (COMB0_LEN + COMB1_LEN + COMB2_LEN + COMB3_LEN + \
                         COMB4_LEN + COMB5_LEN + COMB6_LEN + COMB7_LEN + \
                         AP0_LEN + AP1_LEN + AP2_LEN + AP3_LEN)

static float rev_pool[REV_POOL_FLOATS] PLAT_POOL;

static const uint16_t k_comb_lens[8] = {
    COMB0_LEN, COMB1_LEN, COMB2_LEN, COMB3_LEN,
    COMB4_LEN, COMB5_LEN, COMB6_LEN, COMB7_LEN
};
static const uint16_t k_ap_lens[4] = { AP0_LEN, AP1_LEN, AP2_LEN, AP3_LEN };
static const float k_fio_hz[10] = {
    25.0f, 50.0f, 100.0f, 200.0f, 400.0f, 800.0f, 1600.0f, 3200.0f, 6500.0f, 13000.0f
};

/* ── Short Jack Labels for the 240x240 Pin Matrix & Patch Inspector */
static const char *const k_out_names[NUM_OUT_PINS] = {
    "---",
    "ENV.S1", "ENV.S2",
    "ALE.ESC", "ALE.SUA",
    "ANI.S1", "ANI.S2",
    "RUI.BLA", "RUI.ROS",
    "REV.S1", "REV.S2",
    "INT.E1", "INT.E2", "INT.PLS",
    "O1.SEN", "O1.TRI", "O1.RMP", "O1.CUA",
    "O2.SEN", "O2.TRI", "O2.RMP", "O2.CUA",
    "F-V.BAJ", "F-V.ALT", "F-V.BAN",
    "F-O.SUM",
    "FO.25", "FO.50", "FO.100", "FO.200", "FO.400",
    "FO.800", "FO.1k6", "FO.3k2", "FO.6k5", "FO.13k",
    "PUL.P1", "PUL.P2", "PUL.INV",
    "SEQ.PLS", "SEQ.F1", "SEQ.F2", "SEQ.F3", "SEQ.V",
    "PASO.1", "PASO.2", "PASO.3", "PASO.4", "PASO.5",
    "PASO.6", "PASO.7", "PASO.8", "PASO.9", "PASO.10",
    "TEC.V", "TEC.PLS"
};

static const char *const k_in_names[NUM_IN_PINS] = {
    "ENV.ENT", "ENV.CV",
    "ALE.PLS",
    "ANI.A", "ANI.B", "ANI.MOD",
    "REV.E1", "REV.E2",
    "INT.PLS",
    "O1.FREC", "O1.FM",
    "O2.FREC", "O2.FM",
    "F-V.ENT", "F-V.ANC", "F-V.CV", "F-V.MOD",
    "F-O.ENT",
    "PUL.INI", "PUL.FIN", "PUL.ANC", "PUL.REL",
    "SEQ.PLS", "SEQ.RST",
    "SAL.IZQ", "SAL.DER"
};

const char *omn_out_name(int out_pin) {
    if (out_pin < 0 || out_pin >= NUM_OUT_PINS) return "---";
    return k_out_names[out_pin];
}

const char *omn_in_name(int in_pin) {
    if (in_pin < 0 || in_pin >= NUM_IN_PINS) return "---";
    return k_in_names[in_pin];
}

/* ── DSP Helper Functions (Strict 32-bit float) */
static inline float poly_blep(float t, float dt) {
    if (t < dt) {
        t /= dt;
        return t + t - t * t - 1.0f;
    }
    if (t > 1.0f - dt) {
        t = (t - 1.0f) / dt;
        return t * t + t + t + 1.0f;
    }
    return 0.0f;
}

static inline float soft_clip(float x) {
    if (x > 3.0f) return 1.0f;
    if (x < -3.0f) return -1.0f;
    {
        float x2 = x * x;
        return (x * (27.0f + x2)) / (27.0f + 9.0f * x2);
    }
}

typedef struct {
    uint32_t s[4];
} rng_t;

static void rng_seed(rng_t *r, uint32_t seed) {
    uint32_t x = seed ? seed : 1u;
    int i;
    for (i = 0; i < 4; i++) {
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        r->s[i] = x;
    }
}

static inline uint32_t rotl32(uint32_t v, int k) {
    return (v << k) | (v >> (32 - k));
}

static inline float rng_bipolar(rng_t *g) {
    uint32_t r = rotl32(g->s[1] * 5u, 7) * 9u;
    uint32_t t = g->s[1] << 9;
    g->s[2] ^= g->s[0];
    g->s[3] ^= g->s[1];
    g->s[1] ^= g->s[2];
    g->s[0] ^= g->s[3];
    g->s[2] ^= t;
    g->s[3] = rotl32(g->s[3], 11);
    return ((float)(r >> 8) * (1.0f / 16777216.0f)) * 2.0f - 1.0f;
}

typedef struct {
    float ic1, ic2;
    float low, band, high;
} svf_t;

static inline void svf_process(svf_t *f, float v0, float g, float k) {
    float a1 = 1.0f / (1.0f + g * (g + k));
    float a2 = g * a1;
    float a3 = g * a2;
    float v3 = v0 - f->ic2;
    float v1 = a1 * f->ic1 + a2 * v3;
    float v2 = f->ic2 + a2 * f->ic1 + a3 * v3;
    f->ic1 = fm_flush(2.0f * v1 - f->ic1);
    f->ic2 = fm_flush(2.0f * v2 - f->ic2);
    f->low = v2;
    f->band = v1;
    f->high = v0 - k * v1 - v2;
}

/* ── Internal Runtime State */
enum { STG_IDLE = 0, STG_ATK, STG_HOLD, STG_DEC };

static struct {
    float bus[NUM_OUT_PINS];

    /* Aleator */
    rng_t ale_rng;
    float ale_prev_trig;
    float ale_ph;
    float ale_val;
    float ale_smooth;
    float ale_csmooth;

    /* Mod. Anular */
    float ani_ph;

    /* Ruidor */
    rng_t rui_rng;
    float rui_b[7];

    /* Reverberal */
    float *comb_buf[8];
    uint16_t comb_idx[8];
    float comb_store[8];
    float *ap_buf[4];
    uint16_t ap_idx[4];

    /* Integrador */
    float int_env;
    uint8_t int_stage;
    int32_t int_hold_rem;
    uint8_t int_gate;

    /* Osciladores */
    float osc1_ph;
    float osc2_ph;

    /* Filtro-V & Filtro-O */
    svf_t fiv_svf;
    svf_t fio_svf[10];
    float fio_g[10];

    /* Pulsador */
    float pul_ph;
    float pul_prev_start;
    float pul_prev_stop;

    /* Secuenciador */
    int8_t seq_step;
    uint8_t seq_started;
    int8_t seq_reset_at;
    float seq_prev_clk;
    float seq_prev_rst;

    /* Teclado / MIDI */
    uint8_t held_notes[16];
    uint8_t held_count;
    int32_t cur_note;
    float note_sm;
    int32_t retrig;
    float pitch_bend_st;
    float mod_wheel;
    float gain_sm;

    /* External MIDI Clock estimator */
    uint8_t ext_clk_active;
    uint32_t ext_clk_ticks;
} rt;

/* ── 25 Historical & Experimental Factory Patches (Exact Parity with Web & VST v2.1) */
typedef struct {
    const char *name;
    const char *cat;
    omn_cable_t cables[20];
    float pul_reloj, pul_ancho;
    float osc1_freq, osc1_fino, osc1_mod, osc1_ancho;
    uint8_t osc1_rec;
    float osc2_freq, osc2_fino, osc2_mod;
    uint8_t osc2_rec;
    float ani_nivel;
    float int_atk, int_dur, int_dec;
    uint8_t int_auto;
    float env_nivel, env_mod;
    float fiv_centro, fiv_ancho, fiv_mod;
    float fio_corte, fio_suma;
    uint8_t fio_g100[10];
    float rev_int, rev_time;
    float tec_porta, sal_vol;
    int8_t seq_a[10];
    uint8_t seq_b[10];
    uint16_t seq_sw;
} patch_def_t;

#define END_C {0, 0}
#define DEF_SEQ_A {0, 7, 10, 3, 12, 5, 15, 7, 2, 10}
#define DEF_SEQ_B {15, 75, 35, 85, 25, 65, 90, 40, 55, 30}
#define DEF_FIO   {72, 48, 75, 42, 74, 64, 46, 50, 35, 30}
#define ALL_SW    0x03FFu

static const patch_def_t k_patches[OMN_NUM_PATCHES] = {
    /* 01 */ {
        "01 Fig. IV.38", "HISTORICO 1981",
        {{OUT_PUL_1, IN_INT_PULSO}, {OUT_PUL_2, IN_SEQ_PULSO}, {OUT_PUL_INV, IN_ALE_PULSO},
         {OUT_SEQ_ST5, IN_SEQ_REINICIO}, {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_ALE_ESC, IN_OSC1_MOD},
         {OUT_OSC1_TRI, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_OSC1_RAMPA, IN_ANI_B},
         {OUT_OSC2_SEN, IN_ANI_A}, {OUT_ANI_SAL1, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_REV_E2},
         {OUT_RUI_ROSA, IN_FIV_ENTRADA}, {OUT_SEQ_B, IN_FIV_MOD}, {OUT_FIV_BANDA, IN_REV_E1},
         {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 196.0f, 0.0f, 0.12f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.008f, 0.06f, 0.18f, 0, 0.0f, 0.9f, 520.0f, 0.28f, 2.2f, 0.85f, 0.68f,
        DEF_FIO, 0.42f, 0.68f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 02 */ {
        "02 Teclado", "TECLADO",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_OSC2_SEN, IN_OSC1_MOD}, {OUT_OSC1_RAMPA, IN_FIV_ENTRADA},
         {OUT_TEC_PULSO, IN_INT_PULSO}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA},
         {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_ENV_S2, IN_REV_E1},
         {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 261.63f, 0.0f, 0.02f, 0.5f, 0, 5.4f, 0.0f, 0.0f, 0, 0.75f,
        0.006f, 0.12f, 0.42f, 0, 0.0f, 0.92f, 420.0f, 0.26f, 3.1f, 0.85f, 0.68f,
        DEF_FIO, 0.32f, 0.62f, 0.03f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 03 */ {
        "03 Bajo 8p", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST8, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_OSC1_CUAD, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD},
         {OUT_SEQ_B, IN_FIV_ANCHO_CV}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        5.2f, 0.45f, 65.41f, 0.0f, 0.0f, 0.32f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.04f, 0.16f, 0, 0.0f, 0.9f, 180.0f, 0.38f, 3.4f, 0.85f, 0.68f,
        DEF_FIO, 0.18f, 0.45f, 0.0f, 0.65f, {0, 0, 12, 7, 3, 5, 10, 7, 0, 0}, DEF_SEQ_B, ALL_SW
    },
    /* 04 */ {
        "04 Campanas", "ANULAR",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST7, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_OSC1_SEN, IN_ANI_A}, {OUT_OSC2_SEN, IN_ANI_B},
         {OUT_ANI_SAL1, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_REV_E1}, {OUT_ENV_S2, IN_SAL_IZQ}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        2.6f, 0.35f, 329.63f, 0.0f, 0.0f, 0.5f, 0, 517.0f, 0.0f, 0.0f, 0, 0.9f,
        0.005f, 0.03f, 0.95f, 0, 0.0f, 0.9f, 520.0f, 0.28f, 2.2f, 0.85f, 0.68f,
        {10, 15, 20, 30, 50, 70, 95, 90, 85, 70}, 0.65f, 0.85f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 05 */ {
        "05 Aleatorio", "GENERATIVO",
        {{OUT_INT_PULSO, IN_ALE_PULSO}, {OUT_ALE_ESC, IN_OSC1_FREC}, {OUT_ALE_SUAVE, IN_OSC1_MOD},
         {OUT_OSC1_TRI, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BANDA, IN_ENV_ENTRADA},
         {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_IZQ},
         {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 220.0f, 0.0f, 0.25f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.04f, 0.08f, 0.35f, 1, 0.0f, 0.9f, 480.0f, 0.22f, 2.8f, 0.85f, 0.68f,
        DEF_FIO, 0.55f, 0.78f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 06 */ {
        "06 Formantes", "FILTRO-O",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_OSC1_RAMPA, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_REV_E1},
         {OUT_RUI_ROSA, IN_FIV_ENTRADA}, {OUT_FIV_BANDA, IN_REV_E2}, {OUT_REV_SAL1, IN_SAL_IZQ},
         {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 130.81f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.008f, 0.06f, 0.18f, 0, 0.0f, 0.9f, 1100.0f, 0.18f, 2.2f, 0.85f, 0.85f,
        {10, 20, 40, 85, 35, 95, 25, 85, 20, 15}, 0.52f, 0.76f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 07 */ {
        "07 Percusion", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_PULSO, IN_INT_PULSO}, {OUT_INT_SAL1, IN_OSC1_MOD},
         {OUT_OSC1_SEN, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_RUI_BLANCO, IN_FIV_ENTRADA},
         {OUT_SEQ_B, IN_FIV_MOD}, {OUT_FIV_ALTOS, IN_REV_E1}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        6.5f, 0.35f, 52.0f, 0.0f, 0.65f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.015f, 0.14f, 0, 0.0f, 0.9f, 3200.0f, 0.35f, 1.8f, 0.85f, 0.68f,
        DEF_FIO, 0.22f, 0.38f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, 0x01ADu
    },
    /* 08 */ {
        "08 Cosmos", "DRONE",
        {{OUT_INT_SAL1, IN_OSC2_MOD}, {OUT_OSC2_SEN, IN_OSC1_MOD}, {OUT_OSC1_SEN, IN_ANI_A},
         {OUT_OSC2_TRI, IN_ANI_B}, {OUT_ANI_SAL1, IN_FIV_ENTRADA}, {OUT_ALE_SUAVE, IN_FIV_MOD},
         {OUT_FIV_BANDA, IN_REV_E1}, {OUT_RUI_ROSA, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_REV_E2},
         {OUT_REV_SAL1, IN_SAL_IZQ}, {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 110.0f, 0.0f, 0.35f, 0.5f, 0, 0.45f, 0.0f, 0.2f, 0, 0.85f,
        2.4f, 1.2f, 3.2f, 1, 0.0f, 0.9f, 340.0f, 0.14f, 2.6f, 0.85f, 0.68f,
        DEF_FIO, 0.78f, 0.92f, 0.0f, 0.65f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 09 */ {
        "09 Prototipo 60s", "HISTORICO 1960",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_PULSO, IN_INT_PULSO}, {OUT_OSC1_CUAD, IN_FIV_ENTRADA},
         {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_SAL_IZQ}, END_C},
        4.5f, 0.35f, 261.63f, 0.0f, 0.0f, 0.48f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.012f, 0.08f, 0.32f, 0, 0.0f, 0.94f, 380.0f, 0.34f, 2.8f, 0.85f, 0.68f,
        DEF_FIO, 0.0f, 0.3f, 0.015f, 0.68f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 10 */ {
        "10 Estudio CNM 70", "HISTORICO 1970",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_VOLT, IN_OSC2_FREC}, {OUT_TEC_PULSO, IN_INT_PULSO},
         {OUT_OSC1_SEN, IN_ANI_A}, {OUT_OSC2_TRI, IN_ANI_B}, {OUT_ANI_SAL1, IN_FIV_ENTRADA},
         {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 220.0f, -0.15f, 0.0f, 0.5f, 0, 330.0f, 0.12f, 0.0f, 0, 0.85f,
        0.04f, 0.14f, 0.65f, 0, 0.0f, 0.92f, 620.0f, 0.25f, 2.4f, 0.85f, 0.68f,
        DEF_FIO, 0.52f, 0.78f, 0.04f, 0.64f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 11 */ {
        "11 Solista Bronce", "TECLADO",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_PULSO, IN_INT_PULSO}, {OUT_OSC1_RAMPA, IN_FIV_ENTRADA},
         {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 261.63f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.09f, 0.22f, 0.45f, 0, 0.0f, 0.95f, 240.0f, 0.36f, 3.8f, 0.85f, 0.68f,
        DEF_FIO, 0.34f, 0.6f, 0.025f, 0.66f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 12 */ {
        "12 Theremin", "TECLADO",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_OSC2_SEN, IN_OSC1_MOD}, {OUT_TEC_PULSO, IN_INT_PULSO},
         {OUT_OSC1_SEN, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_REV_E1},
         {OUT_REV_SAL1, IN_SAL_IZQ}, {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 440.0f, 0.0f, 0.035f, 0.5f, 0, 6.2f, 0.0f, 0.0f, 0, 0.75f,
        0.16f, 0.18f, 0.55f, 0, 0.0f, 0.9f, 520.0f, 0.28f, 2.2f, 0.85f, 0.68f,
        DEF_FIO, 0.48f, 0.72f, 0.18f, 0.64f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 13 */ {
        "13 Organo Octavas", "FILTRO-O",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_PULSO, IN_INT_PULSO}, {OUT_OSC1_CUAD, IN_FIO_ENTRADA},
         {OUT_FIO_SUMA, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 261.63f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.008f, 0.2f, 0.12f, 0, 0.0f, 0.95f, 520.0f, 0.28f, 2.2f, 0.9f, 0.88f,
        {40, 80, 95, 65, 90, 45, 85, 35, 60, 25}, 0.38f, 0.64f, 0.0f, 0.68f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 14 */ {
        "14 Flauta Concreta", "TECLADO",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_VOLT, IN_FIV_CONTROL}, {OUT_TEC_PULSO, IN_INT_PULSO},
         {OUT_OSC1_TRI, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_RUI_ROSA, IN_FIV_ENTRADA},
         {OUT_FIV_BANDA, IN_REV_E2}, {OUT_ENV_S1, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_IZQ},
         {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 523.25f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.06f, 0.15f, 0.35f, 0, 0.0f, 0.9f, 920.0f, 0.16f, 0.0f, 0.85f, 0.68f,
        DEF_FIO, 0.45f, 0.68f, 0.03f, 0.66f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 15 */ {
        "15 Secuencia 10p", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_PULSO, IN_INT_PULSO}, {OUT_SEQ_A, IN_OSC1_FREC},
         {OUT_OSC1_RAMPA, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_SEQ_B, IN_FIV_CONTROL},
         {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        6.4f, 0.4f, 130.81f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.006f, 0.04f, 0.2f, 0, 0.0f, 0.92f, 300.0f, 0.24f, 3.2f, 0.85f, 0.68f,
        DEF_FIO, 0.42f, 0.72f, 0.0f, 0.64f, {0, 7, 12, 10, 7, 3, 5, 7, 12, 15},
        {20, 40, 70, 50, 30, 60, 80, 40, 90, 30}, ALL_SW
    },
    /* 16 */ {
        "16 Polirritmia 6p", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST6, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_OSC1_CUAD, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD},
         {OUT_FIV_BAJOS, IN_ENV_ENTRADA}, {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        5.8f, 0.35f, 82.41f, 0.0f, 0.0f, 0.22f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.03f, 0.14f, 0, 0.0f, 0.95f, 210.0f, 0.28f, 3.5f, 0.85f, 0.68f,
        DEF_FIO, 0.26f, 0.5f, 0.0f, 0.66f, {0, 12, 7, 10, 3, 5, 0, 0, 0, 0}, DEF_SEQ_B, 0x03FBu
    },
    /* 17 */ {
        "17 Bajo Subarmon.", "TECLADO",
        {{OUT_TEC_VOLT, IN_OSC1_FREC}, {OUT_TEC_VOLT, IN_OSC2_FREC}, {OUT_TEC_PULSO, IN_INT_PULSO},
         {OUT_OSC1_CUAD, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BAJOS, IN_ENV_ENTRADA},
         {OUT_INT_SAL2, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_OSC2_SEN, IN_REV_E1},
         {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 65.41f, 0.0f, 0.0f, 0.45f, 0, 32.7f, 0.0f, 0.0f, 0, 0.75f,
        0.006f, 0.09f, 0.26f, 0, 0.0f, 0.96f, 140.0f, 0.42f, 2.6f, 0.85f, 0.68f,
        DEF_FIO, 0.08f, 0.3f, 0.02f, 0.68f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 18 */ {
        "18 Arpegio Cristal", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST4, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_OSC1_TRI, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_ENV_ENTRADA},
         {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_ENV_S2, IN_REV_E1},
         {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        9.0f, 0.3f, 329.63f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.02f, 0.14f, 0, 0.0f, 0.95f, 520.0f, 0.28f, 2.2f, 0.95f, 0.82f,
        {5, 10, 15, 30, 55, 80, 95, 90, 85, 70}, 0.55f, 0.8f, 0.0f, 0.64f,
        {0, 4, 7, 12, 0, 0, 0, 0, 0, 0}, DEF_SEQ_B, ALL_SW
    },
    /* 19 */ {
        "19 Gamelan Anular", "ANULAR",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST5, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_OSC1_SEN, IN_ANI_A}, {OUT_OSC2_SEN, IN_ANI_B},
         {OUT_ANI_SAL1, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        3.1f, 0.25f, 293.66f, 0.0f, 0.0f, 0.5f, 0, 711.0f, 0.0f, 0.0f, 0, 0.9f,
        0.005f, 0.02f, 0.72f, 0, 0.0f, 0.92f, 520.0f, 0.28f, 2.2f, 0.85f, 0.68f,
        DEF_FIO, 0.62f, 0.86f, 0.0f, 0.62f, {0, 2, 7, 9, 12, 0, 0, 0, 0, 0}, DEF_SEQ_B, ALL_SW
    },
    /* 20 */ {
        "20 Marimba Madera", "SECUENCIA",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_ST8, IN_SEQ_REINICIO}, {OUT_SEQ_PULSO, IN_INT_PULSO},
         {OUT_SEQ_A, IN_OSC1_FREC}, {OUT_SEQ_A, IN_FIV_CONTROL}, {OUT_OSC1_TRI, IN_FIV_ENTRADA},
         {OUT_FIV_BANDA, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL}, {OUT_ENV_S1, IN_SAL_IZQ},
         {OUT_ENV_S2, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        5.5f, 0.25f, 261.63f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.015f, 0.13f, 0, 0.0f, 0.96f, 520.0f, 0.22f, 0.0f, 0.85f, 0.68f,
        DEF_FIO, 0.3f, 0.55f, 0.0f, 0.68f, {0, 5, 7, 12, 9, 7, 5, 2, 0, 0}, DEF_SEQ_B, ALL_SW
    },
    /* 21 */ {
        "21 Pulso Industr.", "ANULAR",
        {{OUT_PUL_1, IN_SEQ_PULSO}, {OUT_SEQ_PULSO, IN_INT_PULSO}, {OUT_OSC1_CUAD, IN_ANI_A},
         {OUT_OSC2_RAMPA, IN_ANI_B}, {OUT_ANI_SAL1, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL},
         {OUT_RUI_BLANCO, IN_FIV_ENTRADA}, {OUT_SEQ_B, IN_FIV_MOD}, {OUT_FIV_ALTOS, IN_REV_E2},
         {OUT_ENV_S1, IN_SAL_IZQ}, {OUT_REV_SAL1, IN_SAL_DER}, END_C},
        7.4f, 0.3f, 73.42f, 0.0f, 0.0f, 0.35f, 0, 117.0f, 0.0f, 0.0f, 0, 0.92f,
        0.005f, 0.02f, 0.1f, 0, 0.0f, 0.95f, 1800.0f, 0.32f, 2.5f, 0.85f, 0.68f,
        DEF_FIO, 0.35f, 0.48f, 0.0f, 0.62f, DEF_SEQ_A, {90, 10, 70, 20, 85, 15, 95, 30, 60, 20}, 0x035Du
    },
    /* 22 */ {
        "22 Coro Abierto", "FILTRO-O",
        {{OUT_ALE_SUAVE, IN_FIV_MOD}, {OUT_OSC1_RAMPA, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_FIV_ENTRADA},
         {OUT_FIV_BAJOS, IN_REV_E1}, {OUT_RUI_ROSA, IN_REV_E2}, {OUT_REV_SAL1, IN_SAL_IZQ},
         {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 110.0f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.008f, 0.06f, 0.18f, 0, 0.0f, 0.9f, 900.0f, 0.35f, 1.4f, 0.88f, 0.85f,
        {15, 30, 65, 95, 40, 90, 25, 70, 15, 10}, 0.72f, 0.9f, 0.0f, 0.58f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 23 */ {
        "23 Viento Estelar", "DRONE",
        {{OUT_RUI_ROSA, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BANDA, IN_REV_E1},
         {OUT_RUI_BLANCO, IN_FIO_ENTRADA}, {OUT_FIO_SUMA, IN_REV_E2}, {OUT_REV_SAL1, IN_SAL_IZQ},
         {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 196.0f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        2.8f, 1.0f, 3.4f, 1, 0.0f, 0.9f, 260.0f, 0.14f, 3.2f, 0.7f, 0.4f,
        {20, 35, 50, 30, 60, 20, 45, 15, 30, 10}, 0.76f, 0.92f, 0.0f, 0.6f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 24 */ {
        "24 Lluvia Electr.", "GENERATIVO",
        {{OUT_PUL_1, IN_ALE_PULSO}, {OUT_PUL_2, IN_INT_PULSO}, {OUT_ALE_ESC, IN_FIV_CONTROL},
         {OUT_RUI_BLANCO, IN_FIV_ENTRADA}, {OUT_FIV_BANDA, IN_ENV_ENTRADA}, {OUT_INT_SAL1, IN_ENV_CONTROL},
         {OUT_ENV_S1, IN_REV_E1}, {OUT_REV_SAL1, IN_SAL_IZQ}, {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        11.5f, 0.15f, 196.0f, 0.0f, 0.0f, 0.5f, 0, 293.66f, 0.0f, 0.0f, 0, 0.75f,
        0.005f, 0.01f, 0.09f, 0, 0.0f, 0.95f, 1400.0f, 0.06f, 0.0f, 0.85f, 0.68f,
        DEF_FIO, 0.66f, 0.84f, 0.0f, 0.64f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    },
    /* 25 */ {
        "25 Caos FM", "CAOS FM",
        {{OUT_OSC2_RAMPA, IN_OSC1_MOD}, {OUT_OSC1_CUAD, IN_OSC2_MOD}, {OUT_ALE_SUAVE, IN_OSC2_FREC},
         {OUT_OSC1_SEN, IN_FIV_ENTRADA}, {OUT_INT_SAL1, IN_FIV_MOD}, {OUT_FIV_BANDA, IN_REV_E1},
         {OUT_REV_SAL1, IN_SAL_IZQ}, {OUT_REV_SAL2, IN_SAL_DER}, END_C},
        4.5f, 0.35f, 185.0f, 0.0f, 0.68f, 0.5f, 1, 43.0f, 0.0f, 0.42f, 1, 0.75f,
        0.8f, 0.4f, 1.2f, 1, 0.0f, 0.9f, 680.0f, 0.2f, 2.8f, 0.85f, 0.68f,
        DEF_FIO, 0.58f, 0.82f, 0.0f, 0.58f, DEF_SEQ_A, DEF_SEQ_B, ALL_SW
    }
};

const char *omn_patch_name(int idx) {
    idx = (idx % OMN_NUM_PATCHES + OMN_NUM_PATCHES) % OMN_NUM_PATCHES;
    return k_patches[idx].name;
}

const char *omn_patch_cat(int idx) {
    idx = (idx % OMN_NUM_PATCHES + OMN_NUM_PATCHES) % OMN_NUM_PATCHES;
    return k_patches[idx].cat;
}

static void refresh_seq_reset_jumper(void) {
    uint8_t src = g_omn.routing[IN_SEQ_REINICIO];
    if (src >= OUT_SEQ_ST0 && src <= OUT_SEQ_ST9)
        rt.seq_reset_at = (int8_t)(src - OUT_SEQ_ST0);
    else
        rt.seq_reset_at = -1;
}

int omn_count_cables(void) {
    int i, n = 0;
    for (i = 0; i < NUM_IN_PINS; i++) {
        if (g_omn.routing[i] != OUT_NONE)
            n++;
    }
    g_tel.cable_count = (uint8_t)n;
    return n;
}

void omn_set_cable(int in_pin, int out_pin) {
    if (in_pin < 0 || in_pin >= NUM_IN_PINS) return;
    if (out_pin < 0 || out_pin >= NUM_OUT_PINS) out_pin = OUT_NONE;
    g_omn.routing[in_pin] = (uint8_t)out_pin;
    refresh_seq_reset_jumper();
    omn_count_cables();
}

void omn_seq_reset(void) {
    rt.seq_step = 0;
    rt.seq_started = 0;
    rt.pul_ph = 0.0f;
}

void omn_trigger_integrador(void) {
    rt.int_stage = STG_ATK;
}

void omn_load_patch(int idx) {
    const patch_def_t *p;
    int i;
    idx = (idx % OMN_NUM_PATCHES + OMN_NUM_PATCHES) % OMN_NUM_PATCHES;
    p = &k_patches[idx];

    g_omn.magic = OMN_STATE_MAGIC;
    g_omn.patch_idx = (uint8_t)idx;
    g_omn.pul_reloj = p->pul_reloj;
    g_omn.pul_ancho = p->pul_ancho;
    g_omn.pul_running = 1;

    g_omn.osc1_freq = p->osc1_freq;
    g_omn.osc1_fino = p->osc1_fino;
    g_omn.osc1_mod = p->osc1_mod;
    g_omn.osc1_ancho = p->osc1_ancho;
    g_omn.osc1_rec = p->osc1_rec;

    g_omn.osc2_freq = p->osc2_freq;
    g_omn.osc2_fino = p->osc2_fino;
    g_omn.osc2_mod = p->osc2_mod;
    g_omn.osc2_rec = p->osc2_rec;

    g_omn.ani_nivel = p->ani_nivel;
    g_omn.int_ataque = p->int_atk;
    g_omn.int_duracion = p->int_dur;
    g_omn.int_decaimiento = p->int_dec;
    g_omn.int_auto = p->int_auto;

    g_omn.env_nivel = p->env_nivel;
    g_omn.env_mod = p->env_mod;

    g_omn.fiv_centro = p->fiv_centro;
    g_omn.fiv_corte = 0.0f;
    g_omn.fiv_ancho = p->fiv_ancho;
    g_omn.fiv_mod = p->fiv_mod;

    g_omn.fio_corte = p->fio_corte;
    g_omn.fio_suma = p->fio_suma;
    for (i = 0; i < 10; i++)
        g_omn.fio_gains[i] = (float)p->fio_g100[i] * 0.01f;

    g_omn.rev_intensidad = p->rev_int;
    g_omn.rev_tiempo = p->rev_time;
    g_omn.tec_portamento = p->tec_porta;
    g_omn.sal_volumen = p->sal_vol;

    for (i = 0; i < 10; i++) {
        g_omn.seq_a[i] = p->seq_a[i];
        g_omn.seq_b[i] = p->seq_b[i];
        g_omn.seq_c[i] = (uint8_t)(100u - p->seq_b[i]);
    }
    g_omn.seq_sw_mask = p->seq_sw;

    for (i = 0; i < NUM_IN_PINS; i++)
        g_omn.routing[i] = OUT_NONE;
    for (i = 0; i < 20 && p->cables[i].from != OUT_NONE; i++) {
        if (p->cables[i].to < NUM_IN_PINS)
            g_omn.routing[p->cables[i].to] = p->cables[i].from;
    }
    refresh_seq_reset_jumper();
    omn_count_cables();
    omn_seq_reset();
}

void omn_dsp_init(void) {
    uint32_t off = 0;
    int i;
    for (i = 0; i < REV_POOL_FLOATS; i++)
        rev_pool[i] = 0.0f;
    for (i = 0; i < 8; i++) {
        rt.comb_buf[i] = &rev_pool[off];
        rt.comb_idx[i] = 0;
        rt.comb_store[i] = 0.0f;
        off += k_comb_lens[i];
    }
    for (i = 0; i < 4; i++) {
        rt.ap_buf[i] = &rev_pool[off];
        rt.ap_idx[i] = 0;
        off += k_ap_lens[i];
    }
    for (i = 0; i < 10; i++) {
        float f = fm_minf(k_fio_hz[i], 0.44f * OMN_SR);
        rt.fio_g[i] = fm_tanf(FM_PI * f * OMN_INV_SR);
        rt.fio_svf[i].ic1 = rt.fio_svf[i].ic2 = 0.0f;
    }
    rt.fiv_svf.ic1 = rt.fiv_svf.ic2 = 0.0f;
    rng_seed(&rt.ale_rng, 0xA1EA7001u);
    rng_seed(&rt.rui_rng, 0x4F4D4E49u);
    rt.ale_csmooth = 1.0f - fm_expf(-FM_TWO_PI * 2.2f * OMN_INV_SR);
    rt.cur_note = 60;
    rt.note_sm = 60.0f;
    rt.held_count = 0;
    rt.gain_sm = 0.0f;

    g_omn.octave = 0;
    g_omn.sync_mode = 0;
    g_omn.scope_xy = 0;
    g_omn.bpm = 120;
    g_tel.active_note = -1;
    omn_load_patch(0);
}

void omn_note_on(int midi_note, int velocity) {
    int i, was_held = rt.held_count > 0;
    (void)velocity;
    if (midi_note < 0) midi_note = 0;
    if (midi_note > 127) midi_note = 127;
    /* remove duplicate if present */
    for (i = 0; i < (int)rt.held_count; i++) {
        if (rt.held_notes[i] == (uint8_t)midi_note) {
            int j;
            for (j = i; j + 1 < (int)rt.held_count; j++)
                rt.held_notes[j] = rt.held_notes[j + 1];
            rt.held_count--;
            break;
        }
    }
    if (rt.held_count < 16)
        rt.held_notes[rt.held_count++] = (uint8_t)midi_note;
    rt.cur_note = midi_note;
    if (was_held)
        rt.retrig = 56;
    g_tel.active_note = (int8_t)midi_note;
}

void omn_note_off(int midi_note) {
    int i;
    for (i = 0; i < (int)rt.held_count; i++) {
        if (rt.held_notes[i] == (uint8_t)midi_note) {
            int j;
            for (j = i; j + 1 < (int)rt.held_count; j++)
                rt.held_notes[j] = rt.held_notes[j + 1];
            rt.held_count--;
            break;
        }
    }
    if (rt.held_count > 0) {
        rt.cur_note = rt.held_notes[rt.held_count - 1];
        g_tel.active_note = (int8_t)rt.cur_note;
    } else {
        g_tel.active_note = -1;
    }
}

void omn_all_notes_off(void) {
    rt.held_count = 0;
    g_tel.active_note = -1;
}

void omn_pitch_bend(int wheel14) {
    rt.pitch_bend_st = ((float)(wheel14 - 8192) * (1.0f / 8192.0f)) * 2.0f;
}

void omn_mod_wheel(int val7) {
    rt.mod_wheel = fm_clampf((float)val7 * (1.0f / 127.0f), 0.0f, 1.0f);
}

void omn_midi_clock_tick(void) {
    rt.ext_clk_ticks++;
    if (g_omn.sync_mode > 0) {
        /* 24 PPQN: 6 ticks = 1/16, 12 ticks = 1/8, 24 = 1/4 */
        static const uint8_t div_ticks[7] = { 6, 24, 12, 8, 6, 4, 3 };
        uint8_t dt = div_ticks[g_omn.sync_mode < 7 ? g_omn.sync_mode : 4];
        if (rt.ext_clk_ticks % dt == 0)
            rt.pul_ph = 0.0f;
    }
}

void omn_midi_clock_start(void) {
    rt.ext_clk_ticks = 0;
    g_omn.pul_running = 1;
    omn_seq_reset();
}

void omn_midi_clock_stop(void) {
    if (g_omn.sync_mode > 0)
        g_omn.pul_running = 0;
}

static inline float read_in(int pin) {
    return rt.bus[g_omn.routing[pin]];
}

static inline int has_in(int pin) {
    return g_omn.routing[pin] != OUT_NONE;
}

/* ── Block Audio Renderer (44,118 Hz stereo 24-bit int32 output) */
void omn_render_block(int32_t *lr, uint32_t frames, uint32_t master_q12) {
    uint32_t i;
    /* Pre-calculate block-rate coefficients to keep CPU ultra-low on 240 MHz pi32v2 */
    const float target_gain = ((float)master_q12 * (1.0f / 4096.0f)) * 8250000.0f;
    const float porta_c = g_omn.tec_portamento > 0.001f
        ? (1.0f - fm_expf(-1.0f / (g_omn.tec_portamento * OMN_SR)))
        : 1.0f;
    const float int_cA = 1.0f - fm_expf(-1.79f / (fm_maxf(0.005f, g_omn.int_ataque) * OMN_SR));
    const int32_t int_hold_target = (int32_t)(fm_maxf(0.005f, g_omn.int_duracion) * OMN_SR + 0.5f);
    const float int_cD = 1.0f - fm_expf(-6.9f / (fm_maxf(0.005f, g_omn.int_decaimiento) * OMN_SR));

    const float o1_base = fm_log2f(fm_maxf(0.5f, g_omn.osc1_freq)) + g_omn.osc1_fino * (1.0f / 12.0f);
    const float o2_base = fm_log2f(fm_maxf(0.5f, g_omn.osc2_freq)) + g_omn.osc2_fino * (1.0f / 12.0f);
    const float fiv_base = fm_log2f(fm_maxf(5.0f, g_omn.fiv_centro)) + g_omn.fiv_corte + rt.mod_wheel * 1.5f;
    const float nyq = 0.44f * OMN_SR;

    float pul_base_rate = g_omn.pul_reloj;
    if (g_omn.sync_mode > 0) {
        /* 1:1/4, 2:1/8, 3:1/8T, 4:1/16, 5:1/16T, 6:1/32 */
        static const float ppq_mul[7] = { 1.0f, 1.0f, 2.0f, 3.0f, 4.0f, 6.0f, 8.0f };
        uint32_t idx = g_omn.sync_mode < 7 ? g_omn.sync_mode : 4;
        pul_base_rate = ((float)g_omn.bpm * (1.0f / 60.0f)) * ppq_mul[idx];
    }

    float fio_eff[10];
    for (i = 0; i < 10; i++) {
        float tilt = fm_clampf(1.0f - (1.0f - g_omn.fio_corte) * ((float)i * (1.0f / 9.0f)) * 1.3f, 0.0f, 1.0f);
        fio_eff[i] = 0.7071f * g_omn.fio_gains[i] * tilt;
    }

    refresh_seq_reset_jumper();

    for (i = 0; i < frames; i++) {
        float out_l, out_r;

        /* 1. Teclado (1V/oct + Gate + Portamento) */
        rt.note_sm += ((float)rt.cur_note - rt.note_sm) * porta_c;
        rt.bus[OUT_TEC_VOLT] = (rt.note_sm + rt.pitch_bend_st - 60.0f) * (1.0f / 12.0f);
        {
            float g = rt.held_count > 0 ? 1.0f : 0.0f;
            if (rt.retrig > 0) {
                rt.retrig--;
                g = 0.0f;
            }
            rt.bus[OUT_TEC_PULSO] = g;
        }

        /* 2. Pulsador */
        {
            float st_in = read_in(IN_PUL_INICIO);
            float sp_in = read_in(IN_PUL_FIN);
            float rate = pul_base_rate;
            float w = g_omn.pul_ancho;
            float v = 0.0f;
            if (st_in > 0.5f && rt.pul_prev_start <= 0.5f) {
                g_omn.pul_running = 1;
                rt.pul_ph = 0.0f;
            }
            if (sp_in > 0.5f && rt.pul_prev_stop <= 0.5f) {
                g_omn.pul_running = 0;
            }
            rt.pul_prev_start = st_in;
            rt.pul_prev_stop = sp_in;

            if (has_in(IN_PUL_RELOJ_CV))
                rate = fm_clampf(rate * fm_exp2f(read_in(IN_PUL_RELOJ_CV)), 0.05f, 100.0f);
            if (has_in(IN_PUL_ANCHO_CV))
                w = fm_clampf(w + read_in(IN_PUL_ANCHO_CV) * 0.4f, 0.05f, 0.95f);

            if (g_omn.pul_running) {
                v = rt.pul_ph < w ? 1.0f : 0.0f;
                rt.pul_ph += rate * OMN_INV_SR;
                if (rt.pul_ph >= 1.0f)
                    rt.pul_ph -= fm_floorf(rt.pul_ph);
            }
            rt.bus[OUT_PUL_1] = v;
            rt.bus[OUT_PUL_2] = v;
            rt.bus[OUT_PUL_INV] = g_omn.pul_running ? (1.0f - v) : 0.0f;
        }

        /* 3. Secuenciador 3x10 */
        {
            float ck = read_in(IN_SEQ_PULSO);
            float rs = read_in(IN_SEQ_REINICIO);
            int k, st;
            if (rs > 0.5f && rt.seq_prev_rst <= 0.5f) {
                rt.seq_step = 0;
                rt.seq_started = 0;
            }
            rt.seq_prev_rst = rs;

            if (ck > 0.5f && rt.seq_prev_clk <= 0.5f) {
                if (!rt.seq_started) {
                    rt.seq_step = 0;
                    rt.seq_started = 1;
                } else {
                    rt.seq_step = (int8_t)((rt.seq_step + 1) % 10);
                }
                if (rt.seq_reset_at >= 0 && rt.seq_step == rt.seq_reset_at)
                    rt.seq_step = 0;
            }
            rt.seq_prev_clk = ck;

            st = rt.seq_step;
            rt.bus[OUT_SEQ_A] = (float)g_omn.seq_a[st] * (1.0f / 12.0f);
            rt.bus[OUT_SEQ_B] = (float)g_omn.seq_b[st] * 0.02f;
            rt.bus[OUT_SEQ_C] = (float)g_omn.seq_c[st] * 0.02f;
            rt.bus[OUT_SEQ_VOLT] = (float)g_omn.seq_a[st] * (1.0f / 12.0f);
            rt.bus[OUT_SEQ_PULSO] = ((g_omn.seq_sw_mask >> st) & 1u) && (ck > 0.5f) ? 1.0f : 0.0f;
            for (k = 0; k < 10; k++)
                rt.bus[OUT_SEQ_ST0 + k] = (k == st) ? 1.0f : 0.0f;
        }

        /* 4. Aleator & Ruidor */
        {
            int fire = 0;
            if (has_in(IN_ALE_PULSO)) {
                float tin = read_in(IN_ALE_PULSO);
                fire = (tin > 0.5f && rt.ale_prev_trig <= 0.5f);
                rt.ale_prev_trig = tin;
            } else {
                rt.ale_ph += 2.5f * OMN_INV_SR;
                if (rt.ale_ph >= 1.0f) {
                    rt.ale_ph -= 1.0f;
                    fire = 1;
                }
            }
            if (fire)
                rt.ale_val = rng_bipolar(&rt.ale_rng);
            rt.ale_smooth += (rt.ale_val - rt.ale_smooth) * rt.ale_csmooth;
            rt.bus[OUT_ALE_ESC] = rt.ale_val * 0.8f;
            rt.bus[OUT_ALE_SUAVE] = rt.ale_smooth * 0.8f;
        }
        {
            float w = rng_bipolar(&rt.rui_rng);
            float pink;
            rt.rui_b[0] = 0.99886f * rt.rui_b[0] + w * 0.0555179f;
            rt.rui_b[1] = 0.99332f * rt.rui_b[1] + w * 0.0750759f;
            rt.rui_b[2] = 0.96900f * rt.rui_b[2] + w * 0.1538520f;
            rt.rui_b[3] = 0.86650f * rt.rui_b[3] + w * 0.3104856f;
            rt.rui_b[4] = 0.55000f * rt.rui_b[4] + w * 0.5329522f;
            rt.rui_b[5] = -0.7616f * rt.rui_b[5] - w * 0.0168980f;
            pink = (rt.rui_b[0] + rt.rui_b[1] + rt.rui_b[2] + rt.rui_b[3] +
                    rt.rui_b[4] + rt.rui_b[5] + rt.rui_b[6] + w * 0.5362f) * 0.11f;
            rt.rui_b[6] = w * 0.115926f;
            rt.bus[OUT_RUI_BLANCO] = w * 0.75f;
            rt.bus[OUT_RUI_ROSA] = pink * 0.75f;
        }

        /* 5. Integrador Envolv. */
        {
            uint8_t ext_g = read_in(IN_INT_PULSO) > 0.5f ? 1u : 0u;
            if (ext_g && !rt.int_gate)
                rt.int_stage = STG_ATK;
            rt.int_gate = ext_g;
            if (g_omn.int_auto && rt.int_stage == STG_IDLE)
                rt.int_stage = STG_ATK;

            switch (rt.int_stage) {
            case STG_ATK:
                rt.int_env += (1.2f - rt.int_env) * int_cA;
                if (rt.int_env >= 1.0f) {
                    rt.int_env = 1.0f;
                    rt.int_hold_rem = int_hold_target > 0 ? int_hold_target : 1;
                    rt.int_stage = STG_HOLD;
                }
                break;
            case STG_HOLD:
                rt.int_env = 1.0f;
                if (rt.int_hold_rem > 0)
                    rt.int_hold_rem--;
                if (rt.int_hold_rem <= 0 && (g_omn.int_auto || !ext_g))
                    rt.int_stage = STG_DEC;
                break;
            case STG_DEC:
                rt.int_env -= rt.int_env * int_cD;
                if (rt.int_env < 1e-4f) {
                    rt.int_env = 0.0f;
                    rt.int_stage = g_omn.int_auto ? STG_ATK : STG_IDLE;
                }
                break;
            default:
                break;
            }
            rt.bus[OUT_INT_SAL1] = rt.int_env;
            rt.bus[OUT_INT_SAL2] = rt.int_env;
            rt.bus[OUT_INT_PULSO] = (rt.int_stage == STG_ATK || rt.int_stage == STG_HOLD) ? 1.0f : 0.0f;
        }

        /* 6. Oscilador 1 & 2 (PolyBLEP + Direct / Rectified FM) */
        {
            float cvm = read_in(IN_OSC1_MOD);
            float mv = g_omn.osc1_rec ? fm_maxf(0.0f, cvm) : cvm;
            float f = fm_clampf(fm_exp2f(o1_base + read_in(IN_OSC1_FREC) + mv * g_omn.osc1_mod * 3.0f), 0.02f, nyq);
            if (i == frames - 1u) g_tel.osc1_eff_hz = f;
            float dt = f * OMN_INV_SR;
            float p, w, p2;
            rt.osc1_ph += dt;
            if (rt.osc1_ph >= 1.0f) rt.osc1_ph -= fm_floorf(rt.osc1_ph);
            p = rt.osc1_ph;
            w = fm_clampf(g_omn.osc1_ancho, 0.04f, 0.96f);
            p2 = p - w;
            if (p2 < 0.0f) p2 += 1.0f;
            rt.bus[OUT_OSC1_SEN] = fm_sin_turns(p);
            rt.bus[OUT_OSC1_TRI] = 1.0f - 4.0f * fm_fabsf(p - 0.5f);
            rt.bus[OUT_OSC1_RAMPA] = 2.0f * p - 1.0f - poly_blep(p, dt);
            rt.bus[OUT_OSC1_CUAD] = (p < w ? 1.0f : -1.0f) + poly_blep(p, dt) - poly_blep(p2, dt);
        }
        {
            float cvm = read_in(IN_OSC2_MOD);
            float mv = g_omn.osc2_rec ? fm_maxf(0.0f, cvm) : cvm;
            float f = fm_clampf(fm_exp2f(o2_base + read_in(IN_OSC2_FREC) + mv * g_omn.osc2_mod * 3.0f), 0.02f, nyq);
            if (i == frames - 1u) g_tel.osc2_eff_hz = f;
            float dt = f * OMN_INV_SR;
            float p, w, p2;
            rt.osc2_ph += dt;
            if (rt.osc2_ph >= 1.0f) rt.osc2_ph -= fm_floorf(rt.osc2_ph);
            p = rt.osc2_ph;
            w = fm_clampf(g_omn.osc2_ancho, 0.04f, 0.96f);
            p2 = p - w;
            if (p2 < 0.0f) p2 += 1.0f;
            rt.bus[OUT_OSC2_SEN] = fm_sin_turns(p);
            rt.bus[OUT_OSC2_TRI] = 1.0f - 4.0f * fm_fabsf(p - 0.5f);
            rt.bus[OUT_OSC2_RAMPA] = 2.0f * p - 1.0f - poly_blep(p, dt);
            rt.bus[OUT_OSC2_CUAD] = (p < w ? 1.0f : -1.0f) + poly_blep(p, dt) - poly_blep(p2, dt);
        }

        /* 7. Modulador Anular */
        if (has_in(IN_ANI_A)) {
            float a = read_in(IN_ANI_A);
            float car;
            float mscale = 1.0f;
            if (has_in(IN_ANI_B)) {
                car = read_in(IN_ANI_B);
                if (has_in(IN_ANI_MOD))
                    mscale = fm_clampf(1.0f + read_in(IN_ANI_MOD) * 0.5f, 0.0f, 2.0f);
            } else {
                float f = fm_clampf(220.0f * fm_exp2f(has_in(IN_ANI_MOD) ? read_in(IN_ANI_MOD) : 0.0f), 1.0f, nyq);
                rt.ani_ph += f * OMN_INV_SR;
                if (rt.ani_ph >= 1.0f) rt.ani_ph -= fm_floorf(rt.ani_ph);
                car = fm_sin_turns(rt.ani_ph);
            }
            rt.bus[OUT_ANI_SAL1] = rt.bus[OUT_ANI_SAL2] = a * car * g_omn.ani_nivel * mscale;
        } else {
            rt.bus[OUT_ANI_SAL1] = rt.bus[OUT_ANI_SAL2] = 0.0f;
        }

        /* 8. Filtro-V (ZDF State-Variable Filter) */
        if (has_in(IN_FIV_ENTRADA)) {
            float lc = fiv_base + read_in(IN_FIV_CONTROL) + read_in(IN_FIV_MOD) * g_omn.fiv_mod;
            float fc = fm_clampf(fm_exp2f(lc), 10.0f, nyq);
            float g = fm_tanf(FM_PI * fc * OMN_INV_SR);
            float w = fm_clampf(g_omn.fiv_ancho + read_in(IN_FIV_ANCHO_CV) * 0.4f, 0.0f, 1.0f);
            float k = 0.06f + w * 1.94f;
            if (i == frames - 1u) g_tel.fiv_eff_hz = fc;
            svf_process(&rt.fiv_svf, soft_clip(read_in(IN_FIV_ENTRADA)), g, k);
            rt.bus[OUT_FIV_BAJOS] = rt.fiv_svf.low;
            rt.bus[OUT_FIV_ALTOS] = rt.fiv_svf.high;
            rt.bus[OUT_FIV_BANDA] = rt.fiv_svf.band;
        } else {
            rt.bus[OUT_FIV_BAJOS] = rt.bus[OUT_FIV_ALTOS] = rt.bus[OUT_FIV_BANDA] = 0.0f;
        }

        /* 9. Filtro-O (10-Band Octave Bank) */
        if (has_in(IN_FIO_ENTRADA)) {
            float xin = read_in(IN_FIO_ENTRADA);
            float sum = 0.0f;
            int b;
            for (b = 0; b < 10; b++) {
                float y;
                svf_process(&rt.fio_svf[b], xin, rt.fio_g[b], 0.7071f);
                y = rt.fio_svf[b].band * fio_eff[b];
                rt.bus[OUT_FIO_B0 + b] = y;
                sum += y;
            }
            rt.bus[OUT_FIO_SUMA] = sum * g_omn.fio_suma;
        } else {
            int b;
            rt.bus[OUT_FIO_SUMA] = 0.0f;
            for (b = 0; b < 10; b++)
                rt.bus[OUT_FIO_B0 + b] = 0.0f;
        }

        /* 10. Envolvedor (Dual VCA) */
        {
            float g = fm_clampf(g_omn.env_nivel + g_omn.env_mod * read_in(IN_ENV_CONTROL), 0.0f, 2.0f);
            float y = read_in(IN_ENV_ENTRADA) * g;
            rt.bus[OUT_ENV_S1] = rt.bus[OUT_ENV_S2] = y;
        }

        /* 11. Reverberal (8 Combs + 4 Allpasses in .pool) */
        if (has_in(IN_REV_E1) || has_in(IN_REV_E2)) {
            float v = read_in(IN_REV_E1) + read_in(IN_REV_E2);
            float vin = v * 0.015f;
            float fb = 0.68f + g_omn.rev_tiempo * 0.29f;
            float wet = 0.0f, y;
            int c;
            for (c = 0; c < 8; c++) {
                float *cb = rt.comb_buf[c];
                uint16_t idx = rt.comb_idx[c];
                float cy = cb[idx];
                float st = fm_flush(cy * 0.75f + rt.comb_store[c] * 0.25f);
                rt.comb_store[c] = st;
                cb[idx] = vin + st * fb;
                if (++idx >= k_comb_lens[c]) idx = 0;
                rt.comb_idx[c] = idx;
                wet += cy;
            }
            for (c = 0; c < 4; c++) {
                float *ab = rt.ap_buf[c];
                uint16_t idx = rt.ap_idx[c];
                float bval = ab[idx];
                ab[idx] = fm_flush(wet + bval * 0.5f);
                if (++idx >= k_ap_lens[c]) idx = 0;
                rt.ap_idx[c] = idx;
                wet = bval - wet;
            }
            y = v * (1.0f - g_omn.rev_intensidad) + wet * 3.0f * g_omn.rev_intensidad;
            rt.bus[OUT_REV_SAL1] = rt.bus[OUT_REV_SAL2] = y;
        } else {
            rt.bus[OUT_REV_SAL1] = rt.bus[OUT_REV_SAL2] = 0.0f;
        }

        /* 12. Salida & Soft Limiter */
        {
            int ha = has_in(IN_SAL_IZQ), hb = has_in(IN_SAL_DER);
            float a = read_in(IN_SAL_IZQ), b = read_in(IN_SAL_DER);
            float lv = (ha && hb) ? (a * 0.85f + b * 0.25f) : (ha ? a : (hb ? b : 0.0f));
            float rv = (ha && hb) ? (b * 0.85f + a * 0.25f) : (hb ? b : (ha ? a : 0.0f));
            out_l = soft_clip(lv * g_omn.sal_volumen * 1.4f);
            out_r = soft_clip(rv * g_omn.sal_volumen * 1.4f);
        }

        rt.gain_sm += (target_gain - rt.gain_sm) * 0.004f;
        lr[2 * i] = (int32_t)(out_l * rt.gain_sm);
        lr[2 * i + 1] = (int32_t)(out_r * rt.gain_sm);

        /* Decimate 2x into 256-point CRT Scope / Icofón Lissajous buffer (~11.6 ms window) */
        if ((i & 1u) == 0u) {
            uint32_t sw = g_tel.scope_wr & (OMN_SCOPE_LEN - 1u);
            g_tel.scope_l[sw] = (int8_t)fm_clampf(out_l * 62.0f, -63.0f, 63.0f);
            g_tel.scope_r[sw] = (int8_t)fm_clampf(out_r * 62.0f, -63.0f, 63.0f);
            g_tel.scope_wr = sw + 1u;
        }
    }

    /* Update 60 Hz UI telemetry & modular activity LEDs */
    g_tel.seq_step = (uint8_t)rt.seq_step;
    g_tel.env_pct = (uint8_t)fm_clampf(rt.int_env * 100.0f, 0.0f, 100.0f);
    g_tel.pul_high = rt.bus[OUT_PUL_1] > 0.5f ? 1u : 0u;
    g_tel.gate_high = rt.bus[OUT_TEC_PULSO] > 0.5f ? 1u : 0u;
    if (!has_in(IN_FIV_ENTRADA))
        g_tel.fiv_eff_hz = g_omn.fiv_centro;
    {
        uint32_t mask = 0;
        int p;
        for (p = 0; p < NUM_IN_PINS; p++) {
            uint8_t src = g_omn.routing[p];
            if (src > OUT_NONE && src < NUM_OUT_PINS) {
                float a = fm_fabsf(rt.bus[src]);
                uint8_t lvl = (uint8_t)fm_clampf(a * 115.0f, 0.0f, 100.0f);
                uint8_t prev = g_tel.in_level[p];
                mask |= (1u << p);
                /* Fast attack, smooth visual decay for crisp hardware LED feel */
                g_tel.in_level[p] = (lvl >= prev) ? lvl : (uint8_t)((prev * 21u + lvl * 3u) / 24u);
            } else {
                g_tel.in_level[p] = 0;
            }
        }
        g_tel.in_patched_mask = mask;
    }
    {
        /* Stereo VU meter from latest scope window */
        uint32_t sw = (g_tel.scope_wr - 1u) & (OMN_SCOPE_LEN - 1u);
        int32_t pl = g_tel.scope_l[sw] < 0 ? -g_tel.scope_l[sw] : g_tel.scope_l[sw];
        int32_t pr = g_tel.scope_r[sw] < 0 ? -g_tel.scope_r[sw] : g_tel.scope_r[sw];
        uint8_t vl = (uint8_t)fm_clampf((float)pl * (100.0f / 62.0f), 0.0f, 100.0f);
        uint8_t vr = (uint8_t)fm_clampf((float)pr * (100.0f / 62.0f), 0.0f, 100.0f);
        g_tel.vu_l = (vl >= g_tel.vu_l) ? vl : (uint8_t)((g_tel.vu_l * 15u + vl) >> 4);
        g_tel.vu_r = (vr >= g_tel.vu_r) ? vr : (uint8_t)((g_tel.vu_r * 15u + vr) >> 4);
    }
}
