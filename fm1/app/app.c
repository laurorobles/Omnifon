/* SPDX-License-Identifier: MIT
 * Omnifón FM-1 Edition — 240x240 Brushed-Aluminum, Walnut & CRT Hardware Interface
 * Original instrument & 1981 documentation: Ing. Raúl Pavón Sarrelangue (c. 1960–1981)
 * DSP architecture & virtual reconstruction: Lauro Robles (@laurorobles) · Extasis Records
 *
 * Part of fm1-base's unity build (after gfx.c and announce.c).
 */
#include "fastmath.h"
#include "dsp/omnifon_dsp.h"
#include "extasis_logo.h"

/* ── CENIDIM 1981 Hardware Color Palette (RGB565) */
#define C_WALNUT      RGB(38, 25, 16)
#define C_WALNUT_HI   RGB(72, 48, 32)
#define C_PLATE       RGB(236, 231, 217)
#define C_PLATE_CARD  RGB(246, 243, 234)
#define C_PLATE_DARK  RGB(214, 208, 192)
#define C_PLATE_RULE  RGB(182, 175, 158)
#define C_INK         RGB(24, 22, 19)
#define C_INK_SOFT    RGB(94, 88, 78)
#define C_AMBER       RGB(214, 122, 34)
#define C_AMBER_HI    RGB(245, 166, 66)
#define C_RED_LED     RGB(224, 52, 42)
#define C_RED_DIM     RGB(92, 34, 30)
#define C_CRT_BG      RGB(9, 20, 13)
#define C_CRT_GRID    RGB(22, 54, 34)
#define C_CRT_TRACE   RGB(82, 242, 134)
#define C_CRT_XY      RGB(140, 255, 182)
#define C_KNOB_BG     RGB(25, 24, 22)
#define C_KNOB_TRACK  RGB(68, 64, 58)

/* Screen layout: Top Walnut Header (26px) + Main Module Canvas (148px) + 4-Knob Strip (66px) = 240px */
#define HDR_H  26
#define MAIN_Y 26
#define MAIN_H 148
#define KNB_Y  174
#define KNB_H  66

enum {
    PG_CRT = 0,   /* HOME: CRT Scope / Icofón X-Y + Live Macros */
    PG_OSC,       /* SEL:  Oscilador 1 & 2 */
    PG_ENV,       /* ENV:  Integrador Envolv. & Envolvedor */
    PG_FIV,       /* LFO:  Filtro-V & Ruidor */
    PG_FIO,       /* ARP:  Filtro-O (10-Band Octave Bank) */
    PG_MOD,       /* FX:   Mod. Anular & Reverberal */
    PG_SEQ,       /* SEQ:  Secuenciador 3x10 Polimétrico */
    PG_MAT,       /* EDIT: Pin Matrix / Alambrado */
    PG_SYNC,      /* GLO:  Reloj, MIDI Sync & Sistema */
    NPAGES
};

static const char *const PAGE_SHORT[NPAGES] = {
    "CRT", "OSC", "ENV", "F-V", "F-O", "MOD", "SEQ", "MAT", "GLO"
};
static const char *const PAGE_TITLE[NPAGES] = {
    "OSCILOSCOPIO", "OSCILADOR", "INTEGRADOR", "FILTRO-V",
    "FILTRO-O 10B", "ANULAR / REV", "SECUENCIADOR", "ALAMBRADO", "RELOJ / SYNC"
};
static const uint8_t PAGE_BTN[NPAGES] = {
    B_HOME, B_SEL, B_ENV, B_LFO, B_ARP, B_FX, B_SEQ, B_EDIT, B_GLO
};
static const char *const SYNC_NAMES[7] = {
    "LIBRE", "1/4", "1/8", "1/8T", "1/16", "1/16T", "1/32"
};

static struct {
    uint8_t page;
    uint8_t osc_sel;        /* 0: OSC 1, 1: OSC 2 */
    uint8_t fio_cursor;     /* 0..8 (pair of bands: fio_cursor & fio_cursor+1) */
    uint8_t seq_cursor;     /* 0..9 */
    uint8_t seq_bank;       /* 0: Fila 1 & 2, 1: Fila 3 & Gate */
    uint8_t mat_in;         /* 0 .. NUM_IN_PINS-1 */
    uint8_t mat_out;        /* 0 .. NUM_OUT_PINS-1 */
    uint8_t dirty;
    uint8_t reset_done;
    int8_t touched_knob;
    uint32_t touch_until;
    uint32_t btn_prev;
    uint32_t keys_prev;
    uint32_t save_down_t;
    uint8_t key_notes[NKEYS];
    char toast_a[24];
    char toast_b[24];
    uint32_t toast_until;
    uint32_t last_draw_ms;
    uint32_t enc_t[NE];
    uint8_t enc_run[NE];
} ui;

/* ── String & Number Formatting Helpers (Zero libc printf overhead) */
static void str_copy(char *d, const char *s, int max_len) {
    int i = 0;
    while (s && s[i] && i < max_len - 1) {
        d[i] = s[i];
        i++;
    }
    d[i] = 0;
}

static void str_cat(char *d, const char *s) {
    while (*d) d++;
    while (s && *s) *d++ = *s++;
    *d = 0;
}

static void fmt_i32(int32_t v, char *b) {
    char t[12];
    int n = 0;
    uint32_t u = (uint32_t)(v < 0 ? -v : v);
    do {
        t[n++] = (char)('0' + (u % 10u));
        u /= 10u;
    } while (u && n < 11);
    if (v < 0) *b++ = '-';
    while (n) *b++ = t[--n];
    *b = 0;
}

static void fmt_pct(float v01, char *b) {
    int32_t p = (int32_t)(fm_clampf(v01, 0.0f, 1.0f) * 100.0f + 0.5f);
    fmt_i32(p, b);
    str_cat(b, "%");
}

static void fmt_hz(float hz, char *b) {
    if (hz >= 1000.0f) {
        int32_t k10 = (int32_t)(hz * 0.01f + 0.5f); /* e.g. 12.4k -> 124 */
        fmt_i32(k10 / 10, b);
        str_cat(b, ".");
        {
            char d[4];
            fmt_i32(k10 % 10, d);
            str_cat(b, d);
        }
        str_cat(b, "k");
    } else if (hz < 20.0f) {
        int32_t h10 = (int32_t)(hz * 10.0f + 0.5f);
        fmt_i32(h10 / 10, b);
        str_cat(b, ".");
        {
            char d[4];
            fmt_i32(h10 % 10, d);
            str_cat(b, d);
        }
    } else {
        fmt_i32((int32_t)(hz + 0.5f), b);
    }
}

static void fmt_sec(float s, char *b) {
    if (s < 0.1f) {
        fmt_i32((int32_t)(s * 1000.0f + 0.5f), b);
        str_cat(b, "ms");
    } else {
        int32_t s10 = (int32_t)(s * 10.0f + 0.5f);
        fmt_i32(s10 / 10, b);
        str_cat(b, ".");
        {
            char d[4];
            fmt_i32(s10 % 10, d);
            str_cat(b, d);
        }
        str_cat(b, "s");
    }
}

static void fmt_note(int32_t note, char *b) {
    static const char *const N[12] = {"C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"};
    char o[8];
    if (note < 0) {
        str_copy(b, "---", 8);
        return;
    }
    b[0] = 0;
    str_cat(b, N[note % 12]);
    fmt_i32((note / 12) - 1, o);
    str_cat(b, o);
}

void app_say(const char *a, const char *b) {
    str_copy(ui.toast_a, a ? a : "", 24);
    str_copy(ui.toast_b, b ? b : "", 24);
    ui.toast_until = plat_ms() + 1150u;
    if (ann_on()) {
        char msg[52];
        msg[0] = 0;
        str_cat(msg, ui.toast_a);
        if (ui.toast_b[0]) {
            str_cat(msg, " ");
            str_cat(msg, ui.toast_b);
        }
        ann_say(msg, 0, ANN_NOW);
    }
}

/* ── Anti-Aliased Vector Drawing Primitives on cv_px */
static void cv_round_box(int32_t x, int32_t y, int32_t w, int32_t h, int32_t r, uint16_t c) {
    static const uint8_t IN[6][5] = {{0}, {1}, {1, 0}, {2, 1, 0}, {2, 1, 0, 0}, {3, 2, 1, 0, 0}};
    int32_t j;
    if (r > 5) r = 5;
    if (r > h / 2) r = h / 2;
    cv_rect(x, y + r, w, h - 2 * r, c);
    for (j = 0; j < r; j++) {
        int32_t d = IN[r][j];
        cv_rect(x + d, y + j, w - 2 * d, 1, c);
        cv_rect(x + d, y + h - 1 - j, w - 2 * d, 1, c);
    }
}

static void px_aa(int32_t x, int32_t y, uint16_t c, uint32_t a) {
    uint16_t *q;
    uint32_t bg;
    y += cv_oy;
    if ((uint32_t)x >= cv_w || y < cv_y0 || y >= cv_y1 || !a)
        return;
    q = &cv_px[(uint32_t)y * cv_w + (uint32_t)x];
    if (a >= 16u) {
        *q = swap16(c);
        return;
    }
    bg = swap16(*q);
    *q = swap16((uint32_t)(((((c >> 11) * a + (bg >> 11) * (16u - a)) >> 4) << 11) |
                           (((((c >> 5) & 63u) * a + ((bg >> 5) & 63u) * (16u - a)) >> 4) << 5) |
                           (((c & 31u) * a + (bg & 31u) * (16u - a)) >> 4)));
}

static void aa_disc(float cx, float cy, float r, uint16_t c) {
    int32_t x0 = (int32_t)fm_floorf(cx - r - 1.0f), x1 = (int32_t)(cx + r + 1.0f);
    int32_t y0 = (int32_t)fm_floorf(cy - r - 1.0f), y1 = (int32_t)(cy + r + 1.0f), x, y;
    for (y = y0; y <= y1; y++) {
        for (x = x0; x <= x1; x++) {
            float dx = (float)x + 0.5f - cx, dy = (float)y + 0.5f - cy;
            float d = fm_sqrtf(dx * dx + dy * dy);
            uint32_t a = (uint32_t)(fm_clampf(r - d + 0.5f, 0.0f, 1.0f) * 16.0f + 0.5f);
            px_aa(x, y, c, a);
        }
    }
}

static float atan_turns(float y, float x) {
    float ax = fm_fabsf(x), ay = fm_fabsf(y);
    float a = ax < ay ? ax / (ay + 1e-9f) : ay / (ax + 1e-9f);
    float s = a * a;
    float r = ((-0.04649647f * s + 0.15931422f) * s - 0.32762276f) * s * a + a;
    if (ay > ax) r = 1.57079637f - r;
    if (x < 0.0f) r = FM_PI - r;
    if (y < 0.0f) r = FM_TWO_PI - r;
    return r * (1.0f / FM_TWO_PI);
}

/* Modular activity LED helper:
 * - Unpatched: nothing drawn (unless show_off != 0 -> subtle recess)
 * - Patched idle: warm amber dim dot
 * - Active CV/audio signal: glowing phosphor-green LED scaled by live level! */
static void draw_mod_led(int32_t cx, int32_t cy, int in_pin, int show_off) {
    if (in_pin < 0 || in_pin >= NUM_IN_PINS) return;
    if (!(g_tel.in_patched_mask & (1u << in_pin))) {
        if (show_off) aa_disc((float)cx, (float)cy, 2.2f, RGB(155, 148, 136));
        return;
    }
    {
        uint8_t lvl = g_tel.in_level[in_pin];
        uint16_t c = (lvl >= 45u) ? C_CRT_XY
                   : (lvl >= 14u) ? C_CRT_TRACE
                   : (lvl >= 4u)  ? RGB(44, 142, 76)
                   : RGB(148, 96, 36); /* Patched, waiting for signal */
        aa_disc((float)cx, (float)cy, (lvl >= 45u) ? 3.2f : 2.6f, c);
    }
}

/* Photorealistic Omnifón Fluted Knob Dial with 270-deg Amber Arc, White Pointer & Optional Live Modulated CV Dot */
static void draw_omnifon_knob(int32_t cx, int32_t cy, float norm, uint16_t fill_c, int active, float mod_norm) {
    const int32_t r = 13;
    const float th = 2.8f, a0 = 0.375f, sweep = 0.75f;
    float ro = (float)r, ri = ro - th;
    int32_t x, y;
    float ang;
    norm = fm_clampf(norm, 0.0f, 1.0f);
    for (y = -r - 1; y <= r + 1; y++) {
        for (x = -r - 1; x <= r + 1; x++) {
            float dx = (float)x, dy = (float)y, d = fm_sqrtf(dx * dx + dy * dy), t, a;
            a = fm_clampf(ro + 0.5f - d, 0.0f, 1.0f) * fm_clampf(d - ri + 0.5f, 0.0f, 1.0f);
            if (a <= 0.0f) continue;
            t = atan_turns(dy, dx) - a0;
            if (t < 0.0f) t += 1.0f;
            t /= sweep;
            if (t > 1.0f) continue;
            px_aa(cx + x, cy + y, t <= norm ? fill_c : C_KNOB_TRACK, (uint32_t)(a * 16.0f + 0.5f));
        }
    }
    /* Solid Vintage Bakelite Cap + Brushed Center + White Indicator Line */
    aa_disc((float)cx, (float)cy, 8.6f, active ? RGB(52, 48, 44) : RGB(38, 36, 33));
    aa_disc((float)cx, (float)cy, 6.2f, active ? RGB(86, 82, 74) : RGB(62, 58, 53));
    ang = (a0 + sweep * norm) * FM_TWO_PI;
    {
        int32_t x1 = cx + (int32_t)(fm_cosf(ang) * 2.0f);
        int32_t y1 = cy + (int32_t)(fm_sinf(ang) * 2.0f);
        int32_t x2 = cx + (int32_t)(fm_cosf(ang) * 8.0f);
        int32_t y2 = cy + (int32_t)(fm_sinf(ang) * 8.0f);
        cv_line(x1, y1, x2, y2, C_WHITE);
    }
    /* Live modulated target dot on the 270-deg arc when CV is actively modulating this parameter */
    if (mod_norm >= 0.0f) {
        float mang = (a0 + sweep * fm_clampf(mod_norm, 0.0f, 1.0f)) * FM_TWO_PI;
        float mx = (float)cx + fm_cosf(mang) * 11.6f;
        float my = (float)cy + fm_sinf(mang) * 11.6f;
        aa_disc(mx, my, 2.3f, C_CRT_XY);
    }
}

static void draw_screw(int32_t cx, int32_t cy) {
    aa_disc((float)cx, (float)cy, 2.6f, RGB(150, 145, 134));
    cv_pset(cx, cy, RGB(80, 76, 70));
}

static void text_center(int32_t cx, int32_t y, const felucca_font_t *f, const char *s, uint16_t c) {
    cv_text(cx - text_w(f, s) / 2, y, f, s, c);
}

/* ── Parameter Normalization & Encoder Mapping per Page */
static float log_to_norm(float val, float lo, float hi) {
    float l0 = fm_log2f(lo), l1 = fm_log2f(hi);
    return fm_clampf((fm_log2f(fm_maxf(lo, val)) - l0) / (l1 - l0), 0.0f, 1.0f);
}

static float norm_to_log(float n, float lo, float hi) {
    float l0 = fm_log2f(lo), l1 = fm_log2f(hi);
    return fm_exp2f(l0 + fm_clampf(n, 0.0f, 1.0f) * (l1 - l0));
}

static int32_t enc_accel(int role, int32_t d) {
    uint32_t now = plat_ms(), dt = now - ui.enc_t[role];
    uint32_t a = (uint32_t)(d < 0 ? -d : d);
    ui.enc_t[role] = now;
    if (!a) return 0;
    ui.enc_run[role] = (uint8_t)(dt < 65u ? (ui.enc_run[role] + a > 250u ? 250u : ui.enc_run[role] + a) : a);
    if (ui.enc_run[role] < 4u) return d;
    return d * (dt < 16u ? 6 : dt < 35u ? 3 : 1);
}

/* Get label, formatted value, and 0..1 normalized position for KNOB 1..4 on active page */
static void get_knob_meta(int slot, char *lbl, char *val, float *norm) {
    *norm = 0.0f;
    lbl[0] = 0;
    val[0] = 0;

    switch (ui.page) {
    case PG_CRT:
        if (slot == 0) {
            str_copy(lbl, "CENTRO", 12);
            fmt_hz(g_omn.fiv_centro, val);
            *norm = log_to_norm(g_omn.fiv_centro, 5.0f, 15000.0f);
        } else if (slot == 1) {
            str_copy(lbl, "MOD.CV", 12);
            fmt_i32((int32_t)(g_omn.fiv_mod * 25.0f), val);
            *norm = (g_omn.fiv_mod + 4.0f) * 0.125f;
        } else if (slot == 2) {
            if (g_omn.sync_mode > 0) {
                str_copy(lbl, "TEMPO", 12);
                fmt_i32(g_omn.bpm, val);
                *norm = (float)(g_omn.bpm - 40) * (1.0f / 200.0f);
            } else {
                str_copy(lbl, "RELOJ", 12);
                fmt_hz(g_omn.pul_reloj, val);
                str_cat(val, "Hz");
                *norm = log_to_norm(g_omn.pul_reloj, 0.2f, 40.0f);
            }
        } else {
            str_copy(lbl, "REVERB", 12);
            fmt_pct(g_omn.rev_intensidad, val);
            *norm = g_omn.rev_intensidad;
        }
        break;

    case PG_OSC: {
        float freq = ui.osc_sel ? g_omn.osc2_freq : g_omn.osc1_freq;
        float fino = ui.osc_sel ? g_omn.osc2_fino : g_omn.osc1_fino;
        float ancho = ui.osc_sel ? g_omn.osc2_ancho : g_omn.osc1_ancho;
        float mod = ui.osc_sel ? g_omn.osc2_mod : g_omn.osc1_mod;
        if (slot == 0) {
            str_copy(lbl, "FRECUEN.", 12);
            fmt_hz(freq, val);
            *norm = log_to_norm(freq, 5.0f, 20000.0f);
        } else if (slot == 1) {
            str_copy(lbl, "AJ.FINO", 12);
            fmt_i32((int32_t)(fino * 10.0f), val);
            *norm = (fino + 7.0f) * (1.0f / 14.0f);
        } else if (slot == 2) {
            str_copy(lbl, "ANCHO", 12);
            fmt_pct(ancho, val);
            *norm = (ancho - 0.05f) * (1.0f / 0.9f);
        } else {
            str_copy(lbl, "MOD.FM", 12);
            fmt_pct(mod, val);
            *norm = mod;
        }
        break;
    }

    case PG_ENV:
        if (slot == 0) {
            str_copy(lbl, "ATAQUE", 12);
            fmt_sec(g_omn.int_ataque, val);
            *norm = log_to_norm(g_omn.int_ataque, 0.005f, 5.0f);
        } else if (slot == 1) {
            str_copy(lbl, "DURACION", 12);
            fmt_sec(g_omn.int_duracion, val);
            *norm = log_to_norm(g_omn.int_duracion, 0.005f, 5.0f);
        } else if (slot == 2) {
            str_copy(lbl, "DECAIM.", 12);
            fmt_sec(g_omn.int_decaimiento, val);
            *norm = log_to_norm(g_omn.int_decaimiento, 0.005f, 5.0f);
        } else {
            str_copy(lbl, "ENV.VCA", 12);
            fmt_pct(g_omn.env_mod, val);
            *norm = g_omn.env_mod;
        }
        break;

    case PG_FIV:
        if (slot == 0) {
            str_copy(lbl, "CENTRO", 12);
            fmt_hz(g_omn.fiv_centro, val);
            *norm = log_to_norm(g_omn.fiv_centro, 5.0f, 15000.0f);
        } else if (slot == 1) {
            str_copy(lbl, "ANCHO Q", 12);
            fmt_pct(g_omn.fiv_ancho, val);
            *norm = g_omn.fiv_ancho;
        } else if (slot == 2) {
            str_copy(lbl, "MOD.CV", 12);
            fmt_i32((int32_t)(g_omn.fiv_mod * 25.0f), val);
            *norm = (g_omn.fiv_mod + 4.0f) * 0.125f;
        } else {
            str_copy(lbl, "NIV.BASE", 12);
            fmt_pct(g_omn.env_nivel, val);
            *norm = g_omn.env_nivel;
        }
        break;

    case PG_FIO: {
        static const char *const B_LBL[10] = {"B.25Hz", "B.50Hz", "B.100", "B.200", "B.400",
                                              "B.800", "B.1k6", "B.3k2", "B.6k5", "B.13k"};
        uint8_t b0 = ui.fio_cursor < 9 ? ui.fio_cursor : 8;
        if (slot == 0) {
            str_copy(lbl, B_LBL[b0], 12);
            fmt_pct(g_omn.fio_gains[b0], val);
            *norm = g_omn.fio_gains[b0];
        } else if (slot == 1) {
            str_copy(lbl, B_LBL[b0 + 1], 12);
            fmt_pct(g_omn.fio_gains[b0 + 1], val);
            *norm = g_omn.fio_gains[b0 + 1];
        } else if (slot == 2) {
            str_copy(lbl, "CORTE", 12);
            fmt_pct(g_omn.fio_corte, val);
            *norm = g_omn.fio_corte;
        } else {
            str_copy(lbl, "SUMA", 12);
            fmt_pct(g_omn.fio_suma, val);
            *norm = g_omn.fio_suma;
        }
        break;
    }

    case PG_MOD:
        if (slot == 0) {
            str_copy(lbl, "ANULAR", 12);
            fmt_pct(g_omn.ani_nivel, val);
            *norm = g_omn.ani_nivel;
        } else if (slot == 1) {
            str_copy(lbl, "REV.INT", 12);
            fmt_pct(g_omn.rev_intensidad, val);
            *norm = g_omn.rev_intensidad;
        } else if (slot == 2) {
            str_copy(lbl, "REV.TMP", 12);
            fmt_pct(g_omn.rev_tiempo, val);
            *norm = g_omn.rev_tiempo;
        } else {
            str_copy(lbl, "PORTAM.", 12);
            fmt_sec(g_omn.tec_portamento, val);
            *norm = fm_clampf(g_omn.tec_portamento * 2.0f, 0.0f, 1.0f);
        }
        break;

    case PG_SEQ: {
        static const char *const NOTE12[12] = {"C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"};
        uint8_t s = ui.seq_cursor % 10u;
        uint8_t rst = g_omn.routing[IN_SEQ_REINICIO];
        int cyc = (rst >= OUT_SEQ_ST1 && rst <= OUT_SEQ_ST9) ? (int)(rst - OUT_SEQ_ST0) : 10;
        if (ui.seq_bank == 0) {
            if (slot == 0) {
                int st = g_omn.seq_a[s];
                str_copy(lbl, "FILA 1", 12);
                str_copy(val, NOTE12[st % 12], 12);
                str_cat(val, "+");
                {
                    char sb[6];
                    fmt_i32(st, sb);
                    str_cat(val, sb);
                }
                *norm = (float)st * (1.0f / 24.0f);
            } else if (slot == 1) {
                str_copy(lbl, "FILA 2", 12);
                fmt_i32(g_omn.seq_b[s], val);
                str_cat(val, "%");
                *norm = (float)g_omn.seq_b[s] * 0.01f;
            } else if (slot == 2) {
                str_copy(lbl, "CICLO", 12);
                fmt_i32(cyc, val);
                str_cat(val, "p");
                *norm = (float)(cyc - 1) * (1.0f / 9.0f);
            } else {
                str_copy(lbl, "RELOJ", 12);
                fmt_hz(g_omn.pul_reloj, val);
                *norm = log_to_norm(g_omn.pul_reloj, 0.2f, 40.0f);
            }
        } else {
            if (slot == 0) {
                str_copy(lbl, "FILA 3", 12);
                fmt_i32(g_omn.seq_c[s], val);
                str_cat(val, "%");
                *norm = (float)g_omn.seq_c[s] * 0.01f;
            } else if (slot == 1) {
                int on = (g_omn.seq_sw_mask >> s) & 1u;
                str_copy(lbl, "COMP.", 12);
                str_copy(val, on ? "ON" : "OFF", 12);
                *norm = on ? 1.0f : 0.0f;
            } else if (slot == 2) {
                str_copy(lbl, "CICLO", 12);
                fmt_i32(cyc, val);
                str_cat(val, "p");
                *norm = (float)(cyc - 1) * (1.0f / 9.0f);
            } else {
                str_copy(lbl, "RELOJ", 12);
                fmt_hz(g_omn.pul_reloj, val);
                *norm = log_to_norm(g_omn.pul_reloj, 0.2f, 40.0f);
            }
        }
        break;
    }

    case PG_MAT: {
        uint8_t cur_src = g_omn.routing[ui.mat_in];
        if (slot == 0) {
            str_copy(lbl, "DESTINO", 12);
            str_copy(val, omn_in_name(ui.mat_in), 12);
            *norm = (float)ui.mat_in * (1.0f / (float)(NUM_IN_PINS - 1));
        } else if (slot == 1) {
            str_copy(lbl, "ORIGEN", 12);
            str_copy(val, omn_out_name(ui.mat_out), 12);
            *norm = (float)ui.mat_out * (1.0f / (float)(NUM_OUT_PINS - 1));
        } else if (slot == 2) {
            str_copy(lbl, "CONECTAR", 12);
            str_copy(val, (cur_src == ui.mat_out && cur_src != OUT_NONE) ? "ACTIVO" : "GIRAR", 12);
            *norm = (cur_src == ui.mat_out && cur_src != OUT_NONE) ? 1.0f : 0.0f;
        } else {
            str_copy(lbl, "CABLES", 12);
            fmt_i32(g_tel.cable_count, val);
            *norm = fm_clampf((float)g_tel.cable_count * (1.0f / 20.0f), 0.0f, 1.0f);
        }
        break;
    }

    case PG_SYNC:
        if (slot == 0) {
            str_copy(lbl, "MODO", 12);
            str_copy(val, SYNC_NAMES[g_omn.sync_mode < 7 ? g_omn.sync_mode : 0], 12);
            *norm = (float)g_omn.sync_mode * (1.0f / 6.0f);
        } else if (slot == 1) {
            str_copy(lbl, "BPM", 12);
            fmt_i32(g_omn.bpm, val);
            *norm = (float)(g_omn.bpm - 40) * (1.0f / 200.0f);
        } else if (slot == 2) {
            str_copy(lbl, "ANCHO P.", 12);
            fmt_pct(g_omn.pul_ancho, val);
            *norm = (g_omn.pul_ancho - 0.05f) * (1.0f / 0.9f);
        } else {
            str_copy(lbl, "SALIDA", 12);
            fmt_pct(g_omn.sal_volumen, val);
            *norm = g_omn.sal_volumen;
        }
        break;
    }
}

static void adjust_page_knob(int slot, int32_t raw_d) {
    int32_t d = enc_accel(EN_K1 + slot, raw_d);
    float step = (float)d * 0.01f;
    ui.dirty = 1;
    ui.touched_knob = (int8_t)slot;
    ui.touch_until = plat_ms() + 900u;

    switch (ui.page) {
    case PG_CRT:
        if (slot == 0) g_omn.fiv_centro = norm_to_log(log_to_norm(g_omn.fiv_centro, 5.0f, 15000.0f) + step * 0.8f, 5.0f, 15000.0f);
        else if (slot == 1) g_omn.fiv_mod = fm_clampf(g_omn.fiv_mod + (float)d * 0.08f, -4.0f, 4.0f);
        else if (slot == 2) {
            if (g_omn.sync_mode > 0) g_omn.bpm = (uint16_t)clamp((int32_t)g_omn.bpm + raw_d, 40, 240);
            else g_omn.pul_reloj = norm_to_log(log_to_norm(g_omn.pul_reloj, 0.2f, 40.0f) + step, 0.2f, 40.0f);
        } else g_omn.rev_intensidad = fm_clampf(g_omn.rev_intensidad + step, 0.0f, 1.0f);
        break;

    case PG_OSC: {
        float *freq = ui.osc_sel ? &g_omn.osc2_freq : &g_omn.osc1_freq;
        float *fino = ui.osc_sel ? &g_omn.osc2_fino : &g_omn.osc1_fino;
        float *ancho = ui.osc_sel ? &g_omn.osc2_ancho : &g_omn.osc1_ancho;
        float *mod = ui.osc_sel ? &g_omn.osc2_mod : &g_omn.osc1_mod;
        if (slot == 0) *freq = norm_to_log(log_to_norm(*freq, 5.0f, 20000.0f) + step * 0.7f, 5.0f, 20000.0f);
        else if (slot == 1) *fino = fm_clampf(*fino + (float)raw_d * 0.1f, -7.0f, 7.0f);
        else if (slot == 2) *ancho = fm_clampf(*ancho + step, 0.05f, 0.95f);
        else *mod = fm_clampf(*mod + step, 0.0f, 1.0f);
        break;
    }

    case PG_ENV:
        if (slot == 0) g_omn.int_ataque = norm_to_log(log_to_norm(g_omn.int_ataque, 0.005f, 5.0f) + step, 0.005f, 5.0f);
        else if (slot == 1) g_omn.int_duracion = norm_to_log(log_to_norm(g_omn.int_duracion, 0.005f, 5.0f) + step, 0.005f, 5.0f);
        else if (slot == 2) g_omn.int_decaimiento = norm_to_log(log_to_norm(g_omn.int_decaimiento, 0.005f, 5.0f) + step, 0.005f, 5.0f);
        else g_omn.env_mod = fm_clampf(g_omn.env_mod + step, 0.0f, 1.0f);
        break;

    case PG_FIV:
        if (slot == 0) g_omn.fiv_centro = norm_to_log(log_to_norm(g_omn.fiv_centro, 5.0f, 15000.0f) + step * 0.8f, 5.0f, 15000.0f);
        else if (slot == 1) g_omn.fiv_ancho = fm_clampf(g_omn.fiv_ancho + step, 0.0f, 1.0f);
        else if (slot == 2) g_omn.fiv_mod = fm_clampf(g_omn.fiv_mod + (float)d * 0.08f, -4.0f, 4.0f);
        else g_omn.env_nivel = fm_clampf(g_omn.env_nivel + step, 0.0f, 1.0f);
        break;

    case PG_FIO: {
        uint8_t b0 = ui.fio_cursor < 9 ? ui.fio_cursor : 8;
        if (slot == 0) g_omn.fio_gains[b0] = fm_clampf(g_omn.fio_gains[b0] + step, 0.0f, 1.0f);
        else if (slot == 1) g_omn.fio_gains[b0 + 1] = fm_clampf(g_omn.fio_gains[b0 + 1] + step, 0.0f, 1.0f);
        else if (slot == 2) g_omn.fio_corte = fm_clampf(g_omn.fio_corte + step, 0.0f, 1.0f);
        else g_omn.fio_suma = fm_clampf(g_omn.fio_suma + step, 0.0f, 1.0f);
        break;
    }

    case PG_MOD:
        if (slot == 0) g_omn.ani_nivel = fm_clampf(g_omn.ani_nivel + step, 0.0f, 1.0f);
        else if (slot == 1) g_omn.rev_intensidad = fm_clampf(g_omn.rev_intensidad + step, 0.0f, 1.0f);
        else if (slot == 2) g_omn.rev_tiempo = fm_clampf(g_omn.rev_tiempo + step, 0.0f, 1.0f);
        else g_omn.tec_portamento = fm_clampf(g_omn.tec_portamento + step * 0.4f, 0.0f, 0.5f);
        break;

    case PG_SEQ: {
        uint8_t s = ui.seq_cursor % 10u;
        if (slot == 0) {
            if (ui.seq_bank == 0)
                g_omn.seq_a[s] = (int8_t)clamp((int32_t)g_omn.seq_a[s] + raw_d, 0, 24);
            else
                g_omn.seq_c[s] = (uint8_t)clamp((int32_t)g_omn.seq_c[s] + d * 2, 0, 100);
        } else if (slot == 1) {
            if (ui.seq_bank == 0)
                g_omn.seq_b[s] = (uint8_t)clamp((int32_t)g_omn.seq_b[s] + d * 2, 0, 100);
            else if (raw_d > 0)
                g_omn.seq_sw_mask |= (uint16_t)(1u << s);
            else
                g_omn.seq_sw_mask &= (uint16_t)~(1u << s);
        } else if (slot == 2) {
            uint8_t rst = g_omn.routing[IN_SEQ_REINICIO];
            int cyc = (rst >= OUT_SEQ_ST1 && rst <= OUT_SEQ_ST9) ? (int)(rst - OUT_SEQ_ST0) : 10;
            cyc = (int)clamp(cyc + raw_d, 1, 10);
            omn_set_cable(IN_SEQ_REINICIO, cyc < 10 ? (OUT_SEQ_ST0 + cyc) : OUT_NONE);
        } else {
            g_omn.pul_reloj = norm_to_log(log_to_norm(g_omn.pul_reloj, 0.2f, 40.0f) + step, 0.2f, 40.0f);
        }
        break;
    }

    case PG_MAT:
        if (slot == 0) {
            ui.mat_in = (uint8_t)((int)(ui.mat_in + NUM_IN_PINS + (raw_d > 0 ? 1 : -1)) % NUM_IN_PINS);
            ui.mat_out = g_omn.routing[ui.mat_in];
        } else if (slot == 1) {
            ui.mat_out = (uint8_t)((int)(ui.mat_out + NUM_OUT_PINS + (raw_d > 0 ? 1 : -1)) % NUM_OUT_PINS);
        } else if (slot == 2) {
            if (raw_d > 0) omn_set_cable(ui.mat_in, ui.mat_out);
            else omn_set_cable(ui.mat_in, OUT_NONE);
        } else if (slot == 3 && raw_d < 0) {
            /* Unpatch selected input */
            omn_set_cable(ui.mat_in, OUT_NONE);
        }
        break;

    case PG_SYNC:
        if (slot == 0) g_omn.sync_mode = (uint8_t)clamp((int32_t)g_omn.sync_mode + (raw_d > 0 ? 1 : -1), 0, 6);
        else if (slot == 1) g_omn.bpm = (uint16_t)clamp((int32_t)g_omn.bpm + d, 40, 240);
        else if (slot == 2) g_omn.pul_ancho = fm_clampf(g_omn.pul_ancho + step, 0.05f, 0.95f);
        else g_omn.sal_volumen = fm_clampf(g_omn.sal_volumen + step, 0.05f, 1.0f);
        break;
    }
}

/* ── Panel Input & MIDI Polling */
static void poll_midi(void) {
    uint32_t pkt;
    int port;
    while (plat_midi_in(&pkt, &port)) {
        uint32_t st = (pkt >> 8) & 0xFFu;
        uint32_t d1 = (pkt >> 16) & 0x7Fu;
        uint32_t d2 = (pkt >> 24) & 0x7Fu;
        uint32_t hi = st & 0xF0u;
        if (st == 0xF8u) omn_midi_clock_tick();
        else if (st == 0xFAu || st == 0xFBu) omn_midi_clock_start();
        else if (st == 0xFCu) omn_midi_clock_stop();
        else if (hi == 0x90u && d2 > 0u) omn_note_on((int)d1, (int)d2);
        else if (hi == 0x80u || (hi == 0x90u && d2 == 0u)) omn_note_off((int)d1);
        else if (hi == 0xE0u) omn_pitch_bend((int)(d1 | (d2 << 7)));
        else if (hi == 0xC0u && d1 < OMN_NUM_PATCHES) omn_load_patch((int)d1);
        else if (hi == 0xB0u) {
            if (d1 == 1u) omn_mod_wheel((int)d2);
            else if (d1 == 5u) g_omn.tec_portamento = (float)d2 * (0.5f / 127.0f);
            else if (d1 == 7u) g_omn.sal_volumen = (float)d2 * (1.0f / 127.0f);
            else if (d1 == 71u) g_omn.fiv_ancho = (float)d2 * (1.0f / 127.0f);
            else if (d1 == 72u) g_omn.int_decaimiento = norm_to_log((float)d2 * (1.0f / 127.0f), 0.005f, 5.0f);
            else if (d1 == 73u) g_omn.int_ataque = norm_to_log((float)d2 * (1.0f / 127.0f), 0.005f, 5.0f);
            else if (d1 == 74u) g_omn.fiv_centro = norm_to_log((float)d2 * (1.0f / 127.0f), 5.0f, 15000.0f);
            else if (d1 == 91u) g_omn.rev_intensidad = (float)d2 * (1.0f / 127.0f);
            else if (d1 == 120u || d1 == 123u) omn_all_notes_off();
        }
    }
}

static void poll_panel(void) {
    static const uint8_t WK[16] = PLAT_WHITE_KEYS;
    uint32_t btn = plat_buttons(), keys, k;
    int32_t e;
    uint32_t now = plat_ms();

    touch_poll();
    keys = touch_keys();

    /* Keyboard handling: on PG_SEQ with EDIT held (or REC held), white keys 0..9 toggle step switches;
     * otherwise all 27 keys play the Omnifón Teclado 1V/oct + Gate & send USB MIDI! */
    for (k = 0; k < NKEYS; k++) {
        uint32_t bit = 1u << k;
        int is_down = (keys & bit) != 0u;
        int was_down = (ui.keys_prev & bit) != 0u;
        if (is_down && !was_down) {
            if (ui.page == PG_SEQ && (btn & (1u << B_REC))) {
                int w_idx = -1, wi;
                for (wi = 0; wi < 10; wi++) {
                    if (WK[wi] == k) { w_idx = wi; break; }
                }
                if (w_idx >= 0) {
                    g_omn.seq_sw_mask ^= (uint16_t)(1u << w_idx);
                    ui.seq_cursor = (uint8_t)w_idx;
                    ui.dirty = 1;
                    continue;
                }
            }
            {
                int32_t note = clamp(53 + (int32_t)k + 12 * (int32_t)g_omn.octave, 0, 127);
                uint32_t vel = touch_vel(k);
                ui.key_notes[k] = (uint8_t)note;
                omn_note_on(note, (int)vel);
                plat_midi_send(0x09u | (0x90u << 8) | ((uint32_t)note << 16) | (vel << 24), TO_USB);
            }
        } else if (!is_down && was_down) {
            int32_t note = ui.key_notes[k];
            omn_note_off(note);
            plat_midi_send(0x08u | (0x80u << 8) | ((uint32_t)note << 16), TO_USB);
        }
    }

    /* Buttons */
    for (k = 0; k < NB; k++) {
        uint32_t bit = 1u << k;
        if (!(btn & bit) || (ui.btn_prev & bit))
            continue;

        if (k == B_PLAY) {
            g_omn.pul_running = (uint8_t)!g_omn.pul_running;
            if (g_omn.pul_running) omn_seq_reset();
            app_say("PULSADOR", g_omn.pul_running ? "ACTIVO" : "PAUSA");
        } else if (k == B_OCTDN || k == B_OCTUP) {
            int32_t no = (btn & (1u << B_OCTDN)) && (btn & (1u << B_OCTUP))
                ? 0
                : clamp((int32_t)g_omn.octave + (k == B_OCTUP ? 1 : -1), -2, 2);
            char ob[8];
            g_omn.octave = (int8_t)no;
            ob[0] = no >= 0 ? '+' : '-';
            ob[1] = (char)('0' + (no < 0 ? -no : no));
            ob[2] = 0;
            app_say("OCTAVA", ob);
        } else if (k == B_SAVE) {
            ui.save_down_t = now;
            ui.reset_done = 0;
        } else if (k == B_REC) {
            if (ui.page == PG_MAT) {
                if (g_omn.routing[ui.mat_in] == ui.mat_out && ui.mat_out != OUT_NONE)
                    omn_set_cable(ui.mat_in, OUT_NONE);
                else
                    omn_set_cable(ui.mat_in, ui.mat_out);
                ui.dirty = 1;
                app_say(omn_in_name(ui.mat_in), omn_out_name(g_omn.routing[ui.mat_in]));
            } else if (ui.page == PG_OSC) {
                if (ui.osc_sel) g_omn.osc2_rec ^= 1u;
                else g_omn.osc1_rec ^= 1u;
                ui.dirty = 1;
                app_say("MODO FM", (ui.osc_sel ? g_omn.osc2_rec : g_omn.osc1_rec) ? "RECTIFICADA" : "DIRECTA");
            } else if (ui.page == PG_ENV) {
                omn_trigger_integrador();
                app_say("PULSO", "MANUAL");
            } else if (ui.page == PG_CRT) {
                g_omn.scope_xy ^= 1u;
                app_say("MONITOR", g_omn.scope_xy ? "ICOFON X-Y" : "ONDAS CRT");
            }
        } else {
            /* Page selection buttons */
            int p;
            for (p = 0; p < NPAGES; p++) {
                if (PAGE_BTN[p] == k) {
                    if (ui.page == (uint8_t)p) {
                        /* Second tap toggles sub-feature! */
                        if (p == PG_CRT) {
                            g_omn.scope_xy ^= 1u;
                            app_say("MONITOR", g_omn.scope_xy ? "ICOFON X-Y" : "ONDAS CRT");
                        } else if (p == PG_OSC) {
                            ui.osc_sel ^= 1u;
                            app_say("MODULO", ui.osc_sel ? "OSCILADOR 2" : "OSCILADOR 1");
                        } else if (p == PG_ENV) {
                            g_omn.int_auto ^= 1u;
                            app_say("CICLO", g_omn.int_auto ? "INTERNO LFO" : "EXTERNO");
                        } else if (p == PG_SEQ) {
                            ui.seq_bank ^= 1u;
                            app_say("SECUENCIADOR", ui.seq_bank ? "FILA 3 / COMP" : "FILA 1 / 2");
                        }
                    } else {
                        ui.page = (uint8_t)p;
                        if (p == PG_MAT)
                            ui.mat_out = g_omn.routing[ui.mat_in];
                    }
                    break;
                }
            }
        }
    }

    /* SAVE release vs. long-hold (1.2s resets current patch to factory recipe) */
    if (ui.save_down_t) {
        if (btn & (1u << B_SAVE)) {
            if (!ui.reset_done && now - ui.save_down_t >= 1200u) {
                ui.reset_done = 1;
                omn_load_patch(g_omn.patch_idx);
                ui.dirty = 0;
                app_say("REINICIADO", omn_patch_name(g_omn.patch_idx));
            }
        } else {
            if (!ui.reset_done) {
                if (plat_store_save(OBJ_SETTINGS, &g_omn, sizeof g_omn) == 0) {
                    ui.dirty = 0;
                    app_say("GUARDADO", omn_patch_name(g_omn.patch_idx));
                } else {
                    app_say("ERROR", "MEMORIA");
                }
            }
            ui.save_down_t = 0;
        }
    }

    /* Encoders: PRESETS, SELECT, ALGORITHM, KNOB 1..4 */
    if ((e = plat_enc(EN_PRESET)) != 0) {
        int next = (int)g_omn.patch_idx + (e > 0 ? 1 : -1);
        omn_load_patch(next);
        ui.mat_out = g_omn.routing[ui.mat_in];
        ui.dirty = 1;
        app_say("PARCHE", omn_patch_name(g_omn.patch_idx));
    }

    if ((e = plat_enc(EN_SELECT)) != 0) {
        if (ui.page == PG_FIO) {
            ui.fio_cursor = (uint8_t)clamp((int32_t)ui.fio_cursor + (e > 0 ? 1 : -1), 0, 8);
        } else if (ui.page == PG_SEQ) {
            ui.seq_cursor = (uint8_t)((ui.seq_cursor + 10 + (e > 0 ? 1 : -1)) % 10);
        } else if (ui.page == PG_MAT) {
            ui.mat_in = (uint8_t)((ui.mat_in + NUM_IN_PINS + (e > 0 ? 1 : -1)) % NUM_IN_PINS);
            ui.mat_out = g_omn.routing[ui.mat_in];
        } else {
            ui.page = (uint8_t)((ui.page + NPAGES + (e > 0 ? 1 : -1)) % NPAGES);
        }
    }

    if ((e = plat_enc(EN_ALGO)) != 0) {
        if (ui.page == PG_OSC) {
            ui.osc_sel ^= 1u;
            app_say("MODULO", ui.osc_sel ? "OSCILADOR 2" : "OSCILADOR 1");
        } else if (ui.page == PG_ENV) {
            g_omn.int_auto ^= 1u;
            ui.dirty = 1;
        } else if (ui.page == PG_CRT) {
            g_omn.scope_xy ^= 1u;
        } else if (ui.page == PG_SEQ) {
            uint8_t s = ui.seq_cursor % 10u;
            g_omn.seq_sw_mask ^= (uint16_t)(1u << s);
            ui.dirty = 1;
        } else if (ui.page == PG_MAT) {
            ui.mat_out = (uint8_t)((ui.mat_out + NUM_OUT_PINS + (e > 0 ? 1 : -1)) % NUM_OUT_PINS);
        } else if (ui.page == PG_FIO) {
            ui.fio_cursor = (uint8_t)clamp((int32_t)ui.fio_cursor + (e > 0 ? 2 : -2), 0, 8);
        }
    }

    for (k = 0; k < 4; k++) {
        if ((e = plat_enc(EN_K1 + (int)k)) != 0)
            adjust_page_knob((int)k, e);
    }

    ui.btn_prev = btn;
    ui.keys_prev = keys;

    /* Physical Panel & Key LEDs (Active page = bright, Live modular activity = dim pulse!) */
    {
        uint32_t bl = 1u << PAGE_BTN[ui.page];
        uint32_t dbl = 0;
        uint32_t kl = keys;
        if (g_omn.pul_running && g_tel.pul_high) bl |= (1u << B_PLAY);
        if (ui.dirty) bl |= (1u << B_SAVE);

        /* Subtle dim-LED modular heartbeat on physical module buttons! */
        if (g_tel.in_level[IN_OSC1_FREC] > 18u || g_tel.in_level[IN_OSC1_MOD] > 18u ||
            g_tel.in_level[IN_OSC2_FREC] > 18u || g_tel.in_level[IN_OSC2_MOD] > 18u)
            dbl |= (1u << B_SEL);
        if (g_tel.env_pct > 12u || g_tel.in_level[IN_INT_PULSO] > 20u)
            dbl |= (1u << B_ENV);
        if (g_tel.in_level[IN_FIV_MOD] > 14u || g_tel.in_level[IN_FIV_CONTROL] > 14u ||
            g_tel.in_level[IN_FIV_ENTRADA] > 22u)
            dbl |= (1u << B_LFO);
        if (g_tel.in_level[IN_FIO_ENTRADA] > 18u)
            dbl |= (1u << B_ARP);
        if (g_tel.in_level[IN_ANI_A] > 18u || g_tel.in_level[IN_REV_E1] > 18u || g_tel.in_level[IN_REV_E2] > 18u)
            dbl |= (1u << B_FX);
        if (g_omn.pul_running && g_tel.pul_high)
            dbl |= (1u << B_SEQ);
        dbl &= ~bl;

        if (ui.page == PG_SEQ) {
            /* Light the first 10 white keys with the 10-step pattern & playhead! */
            int s;
            kl = 0;
            for (s = 0; s < 10; s++) {
                if (((g_omn.seq_sw_mask >> s) & 1u) || g_tel.seq_step == (uint8_t)s)
                    kl |= (1u << WK[s]);
            }
        }
        plat_lights(bl, kl, dbl, 0, 1);
    }
}

/* ── 240x240 Screen Renderers */
static void draw_header(uint32_t now) {
    char buf[24];
    cv_begin(240, HDR_H, C_WALNUT);
    cv_rect(0, HDR_H - 2, 240, 2, C_WALNUT_HI);

    if (now < ui.toast_until) {
        int32_t x = cv_text(8, 5, &FONT_B, ui.toast_a, C_AMBER_HI);
        cv_text(x + 6, 5, &FONT_S, ui.toast_b, C_PLATE);
    } else {
        /* Page badge + Current Patch Name */
        int32_t pw = text_w(&FONT_XS, PAGE_SHORT[ui.page]) + 10;
        cv_round_box(5, 4, pw, 17, 4, C_AMBER);
        cv_text(10, 5, &FONT_XS, PAGE_SHORT[ui.page], C_INK);

        cv_text(9 + pw, 5, &FONT_B, omn_patch_name(g_omn.patch_idx), C_PLATE);

        /* Right indicator: active MIDI note or transport pulse LED */
        if (g_tel.active_note >= 0) {
            fmt_note(g_tel.active_note, buf);
            cv_text(234 - text_w(&FONT_XS, buf), 6, &FONT_XS, buf, C_CRT_TRACE);
        } else {
            aa_disc(228.0f, 12.5f, 4.2f, (g_omn.pul_running && g_tel.pul_high) ? C_CRT_TRACE : C_RED_DIM);
        }
    }
    cv_blit(0, 0);
}

static void draw_plate_frame(const char *title, const char *sub) {
    cv_begin(240, MAIN_H, C_WALNUT);
    cv_round_box(4, 3, 232, MAIN_H - 6, 5, C_PLATE);
    cv_rect(12, 22, 216, 1, C_PLATE_RULE);
    draw_screw(10, 9);
    draw_screw(229, 9);
    draw_screw(10, MAIN_H - 10);
    draw_screw(229, MAIN_H - 10);
    cv_text(18, 6, &FONT_B, title, C_INK);
    if (sub && sub[0])
        cv_text(222 - text_w(&FONT_XS, sub), 7, &FONT_XS, sub, C_INK_SOFT);
}

/* Page 0 (HOME): Green Phosphor CRT Oscilloscope / Icofón Lissajous + 10-Step Red LED Rail */
static void draw_page_crt(void) {
    int32_t i, trig = 0;
    uint32_t wr = g_tel.scope_wr;
    char info[24];

    cv_begin(240, MAIN_H, C_WALNUT);
    /* Brushed aluminum bezel around CRT */
    cv_round_box(4, 3, 232, MAIN_H - 6, 5, C_PLATE_DARK);
    draw_screw(10, 9);
    draw_screw(229, 9);
    draw_screw(10, MAIN_H - 10);
    draw_screw(229, MAIN_H - 10);

    cv_text(18, 5, &FONT_XS, g_omn.scope_xy ? "ICOFON 1976 / X-Y" : "OMNIFON / MONITOR CRT", C_INK);
    info[0] = 0;
    fmt_i32(g_tel.cable_count, info);
    str_cat(info, " CBL");
    cv_text(222 - text_w(&FONT_XS, info), 5, &FONT_XS, info, C_INK_SOFT);

    /* CRT Phosphor Screen (216 x 98) */
    cv_round_box(12, 21, 216, 98, 4, C_CRT_BG);
    /* Graticule lines */
    for (i = 1; i < 6; i++)
        cv_rect(12 + i * 36, 23, 1, 94, C_CRT_GRID);
    cv_rect(14, 70, 212, 1, C_CRT_GRID);
    cv_rect(14, 45, 212, 1, RGB(15, 36, 23));
    cv_rect(14, 95, 212, 1, RGB(15, 36, 23));

    if (g_omn.scope_xy) {
        /* 3-Tone Phosphor Persistence Lissajous X-Y Mode (Tribute to Raúl Pavón's 1976 Icofón!) */
        int32_t px0 = 114, py0 = 70;
        for (i = 0; i < 192; i++) {
            uint32_t idx = (wr + (uint32_t)i) & (OMN_SCOPE_LEN - 1u);
            int32_t x = 114 + ((int32_t)g_tel.scope_l[idx] * 70) / 64;
            int32_t y = 70 - ((int32_t)g_tel.scope_r[idx] * 42) / 64;
            uint16_t tc = (i > 148) ? C_CRT_XY
                        : (i > 88)  ? C_CRT_TRACE
                        : RGB(34, 118, 62);
            x = clamp(x, 15, 212);
            y = clamp(y, 24, 115);
            if (i > 0)
                cv_line(px0, py0, x, y, tc);
            px0 = x;
            py0 = y;
        }
    } else {
        /* Zero-crossing triggered Time Waveform */
        for (i = 8; i < 110; i++) {
            uint32_t a = (wr + (uint32_t)i) & (OMN_SCOPE_LEN - 1u);
            uint32_t b = (wr + (uint32_t)i + 1u) & (OMN_SCOPE_LEN - 1u);
            if (g_tel.scope_l[a] <= 0 && g_tel.scope_l[b] > 0) {
                trig = i;
                break;
            }
        }
        {
            int32_t y_prev = 70;
            for (i = 0; i < 198; i++) {
                uint32_t idx = (wr + (uint32_t)trig + (uint32_t)((i * 120) / 198)) & (OMN_SCOPE_LEN - 1u);
                int32_t s = ((int32_t)g_tel.scope_l[idx] + (int32_t)g_tel.scope_r[idx]) / 2;
                int32_t y = clamp(70 - (s * 43) / 64, 24, 116);
                if (i > 0)
                    cv_line(15 + i, y_prev, 16 + i, y, C_CRT_TRACE);
                y_prev = y;
            }
        }
    }

    /* Compact Stereo VU Meter (L / R) inside right edge of CRT */
    {
        int32_t hl = (int32_t)g_tel.vu_l * 84 / 100;
        int32_t hr = (int32_t)g_tel.vu_r * 84 / 100;
        cv_rect(217, 28, 3, 84, RGB(18, 38, 25));
        cv_rect(222, 28, 3, 84, RGB(18, 38, 25));
        if (hl > 0) cv_rect(217, 112 - hl, 3, hl, g_tel.vu_l > 88 ? C_RED_LED : (g_tel.vu_l > 68 ? C_AMBER_HI : C_CRT_TRACE));
        if (hr > 0) cv_rect(222, 112 - hr, 3, hr, g_tel.vu_r > 88 ? C_RED_LED : (g_tel.vu_r > 68 ? C_AMBER_HI : C_CRT_TRACE));
    }

    /* Bottom 10-Step Red LED Sequencer Rail on Plate */
    for (i = 0; i < 10; i++) {
        int32_t lx = 23 + i * 21;
        int is_cur = (g_tel.seq_step == (uint8_t)i) && g_omn.pul_running;
        int is_on = (g_omn.seq_sw_mask >> i) & 1u;
        aa_disc((float)lx, 131.0f, is_cur ? 4.4f : 3.2f,
                is_cur ? C_RED_LED : (is_on ? RGB(130, 58, 48) : RGB(172, 165, 150)));
    }
    cv_blit(0, MAIN_Y);
}

/* Page 1 (SEL): Dual VCO (Oscilador 1 & 2, 5 Hz - 20 kHz, 4 Simultaneous Waves, dir./rec.) */
static void draw_page_osc(void) {
    uint8_t rec = ui.osc_sel ? g_omn.osc2_rec : g_omn.osc1_rec;
    float pw = ui.osc_sel ? g_omn.osc2_ancho : g_omn.osc1_ancho;
    float freq = ui.osc_sel ? g_omn.osc2_freq : g_omn.osc1_freq;
    char hz_str[20];
    int32_t i;

    draw_plate_frame(ui.osc_sel ? "OSCILADOR 2" : "OSCILADOR 1",
                     rec ? "FM: RECTIF." : "FM: DIRECTA");

    /* Big Frequency Readout Card + Live Pitch/FM Modular LEDs */
    cv_round_box(14, 29, 112, 52, 4, C_PLATE_CARD);
    cv_text(20, 32, &FONT_XS, "RANGO 5Hz-20kHz", C_INK_SOFT);
    draw_mod_led(116, 38, ui.osc_sel ? IN_OSC2_FREC : IN_OSC1_FREC, 0);
    draw_mod_led(116, 48, ui.osc_sel ? IN_OSC2_MOD : IN_OSC1_MOD, 0);
    fmt_hz(freq, hz_str);
    str_cat(hz_str, " Hz");
    cv_text(20, 50, &FONT_M, hz_str, C_INK);

    /* OSC 1 / OSC 2 Switch Pills */
    cv_round_box(134, 29, 44, 23, 4, !ui.osc_sel ? C_WALNUT : C_PLATE_DARK);
    text_center(156, 33, &FONT_XS, "OSC 1", !ui.osc_sel ? C_PLATE : C_INK_SOFT);
    cv_round_box(182, 29, 44, 23, 4, ui.osc_sel ? C_WALNUT : C_PLATE_DARK);
    text_center(204, 33, &FONT_XS, "OSC 2", ui.osc_sel ? C_PLATE : C_INK_SOFT);

    cv_round_box(134, 57, 92, 24, 4, rec ? C_AMBER : C_PLATE_DARK);
    text_center(180, 62, &FONT_XS, rec ? "REC: MEDIA ONDA" : "DIR: BIPOLAR", rec ? C_INK : C_INK_SOFT);

    /* 4 Simultaneous Waveform Output Mini-Monitors (SEN, TRI, RMP, CUA with live PWM width!) */
    cv_round_box(14, 88, 212, 48, 4, C_CRT_BG);
    for (i = 0; i < 4; i++) {
        static const char *const WN[4] = {"SEN", "TRI", "RMP", "PUL"};
        int32_t bx = 20 + i * 52, x, yp = 116;
        cv_text(bx + 12, 91, &FONT_T, WN[i], C_AMBER_HI);
        for (x = 0; x < 42; x++) {
            float p = (float)x * (1.0f / 42.0f);
            float v = (i == 0) ? fm_sin_turns(p)
                    : (i == 1) ? (1.0f - 4.0f * fm_fabsf(p - 0.5f))
                    : (i == 2) ? (2.0f * p - 1.0f)
                    : (p < pw ? 1.0f : -1.0f);
            int32_t y = 117 - (int32_t)(v * 11.0f);
            if (x > 0) cv_line(bx + x - 1, yp, bx + x, y, C_CRT_TRACE);
            yp = y;
        }
    }
    cv_blit(0, MAIN_Y);
}

/* Page 2 (ENV): Integrador Envolv. (Exponential Trapezoid Attack-Duration-Decay) */
static void draw_page_env(void) {
    int32_t wa, wd, wr, x0 = 22, y_bot = 114, y_top = 42, i;
    float na = log_to_norm(g_omn.int_ataque, 0.005f, 5.0f);
    float nd = log_to_norm(g_omn.int_duracion, 0.005f, 5.0f);
    float nr = log_to_norm(g_omn.int_decaimiento, 0.005f, 5.0f);
    float tot = na + nd + nr + 0.15f;

    draw_plate_frame("INTEGRADOR ENV.", g_omn.int_auto ? "CICLO: INT." : "DISP: EXT.");

    cv_round_box(14, 30, 212, 96, 4, C_CRT_BG);
    cv_rect(18, y_bot, 204, 1, C_CRT_GRID);

    wa = 14 + (int32_t)((na / tot) * 150.0f);
    wd = 12 + (int32_t)((nd / tot) * 150.0f);
    wr = 18 + (int32_t)((nr / tot) * 150.0f);
    if (x0 + wa + wd + wr > 218) wr = 218 - (x0 + wa + wd);

    /* Exponential Attack curve */
    {
        int32_t yp = y_bot;
        for (i = 1; i <= wa; i++) {
            float t = (float)i / (float)wa;
            float e = 1.0f - fm_expf(-3.2f * t);
            int32_t y = y_bot - (int32_t)(e * (float)(y_bot - y_top));
            cv_line(x0 + i - 1, yp, x0 + i, y, C_CRT_TRACE);
            yp = y;
        }
        /* Sustain / Duration plateau */
        cv_line(x0 + wa, y_top, x0 + wa + wd, y_top, C_CRT_XY);
        /* Exponential Decay curve */
        yp = y_top;
        for (i = 1; i <= wr; i++) {
            float t = (float)i / (float)wr;
            float e = fm_expf(-4.2f * t);
            int32_t y = y_bot - (int32_t)(e * (float)(y_bot - y_top));
            cv_line(x0 + wa + wd + i - 1, yp, x0 + wa + wd + i, y, C_CRT_TRACE);
            yp = y;
        }
    }

    /* Live Envelope Level Bar + Trigger Pulse LED */
    draw_mod_led(18, 135, IN_INT_PULSO, 1);
    cv_text(25, 129, &FONT_XS, "ENV:", C_INK_SOFT);
    cv_round_box(56, 131, 164, 9, 3, C_PLATE_DARK);
    if (g_tel.env_pct > 0)
        cv_round_box(56, 131, (int32_t)g_tel.env_pct * 164 / 100, 9, 3, C_AMBER);

    cv_blit(0, MAIN_Y);
}

/* Page 3 (LFO): Filtro-V (ZDF State-Variable Filter) & Ruidor */
static void draw_page_fiv(void) {
    float cn = log_to_norm(g_omn.fiv_centro, 5.0f, 15000.0f);
    float eff_n = log_to_norm(g_tel.fiv_eff_hz > 5.0f ? g_tel.fiv_eff_hz : g_omn.fiv_centro, 5.0f, 15000.0f);
    int32_t cx = 24 + (int32_t)(cn * 190.0f);
    int32_t ex = 24 + (int32_t)(eff_n * 190.0f), x, yp = 108;

    draw_plate_frame("FILTRO-V & RUIDOR", omn_out_name(g_omn.routing[IN_FIV_ENTRADA]));

    cv_round_box(14, 30, 212, 92, 4, C_CRT_BG);
    for (x = 1; x < 5; x++)
        cv_rect(14 + x * 42, 32, 1, 88, C_CRT_GRID);

    /* Resonant Filter Curve Preview driven by live modulated cutoff (ex) */
    for (x = 18; x < 222; x++) {
        float dist = ((float)(x - ex)) * 0.045f;
        float reso = (0.2f + g_omn.fiv_ancho * 0.8f) * fm_expf(-dist * dist * (2.5f + g_omn.fiv_ancho * 6.0f));
        float lp = x <= ex ? 0.55f : 0.55f * fm_expf(-dist * 1.8f);
        float h = fm_clampf(lp + reso * 0.55f, 0.02f, 1.0f);
        int32_t y = 112 - (int32_t)(h * 72.0f);
        if (x > 18) cv_line(x - 1, yp, x, y, C_CRT_TRACE);
        yp = y;
    }
    /* Base cutoff amber marker + live modulated phosphor dot */
    aa_disc((float)cx, 112.0f, 2.8f, C_AMBER_HI);
    aa_disc((float)ex, (float)clamp(112 - (int32_t)((0.55f + g_omn.fiv_ancho * 0.45f) * 72.0f), 36, 110), 3.4f, C_CRT_XY);
    draw_mod_led(216, 38, IN_FIV_ENTRADA, 0);
    draw_mod_led(206, 38, IN_FIV_MOD, 0);

    text_center(120, 127, &FONT_T, "SALIDAS: BAJ / BAN / ALT   -   RUIDOR: BLA / ROS", C_INK_SOFT);
    cv_blit(0, MAIN_Y);
}

/* Page 4 (ARP): Filtro-O (10-Band Fixed Octave Bank: 25 Hz to 13 kHz) */
static void draw_page_fio(void) {
    static const char *const HZ10[10] = {"25", "50", "100", "200", "400", "800", "1k6", "3k2", "6k5", "13k"};
    int i;

    draw_plate_frame("FILTRO-O (10 OCT)", "SEL: BANDA");

    for (i = 0; i < 10; i++) {
        int32_t bx = 15 + i * 21;
        int sel = (i == (int)ui.fio_cursor || i == (int)ui.fio_cursor + 1);
        int32_t bh = (int32_t)(fm_clampf(g_omn.fio_gains[i], 0.0f, 1.0f) * 74.0f);

        /* Fader slot */
        cv_round_box(bx, 32, 16, 78, 3, sel ? C_WALNUT : C_PLATE_DARK);
        if (bh > 2)
            cv_round_box(bx + 2, 108 - bh, 12, bh, 2, sel ? C_AMBER_HI : RGB(96, 88, 76));
        /* Fader cap */
        cv_rect(bx + 1, clamp(107 - bh, 33, 106), 14, 3, C_INK);
        text_center(bx + 8, 114, &FONT_T, HZ10[i], sel ? C_INK : C_INK_SOFT);
        if (sel)
            cv_rect(bx + 2, 126, 12, 2, C_AMBER);
    }
    cv_blit(0, MAIN_Y);
}

/* Page 5 (FX): Modulador Anular & Reverberal */
static void draw_page_mod(void) {
    char b[16];
    draw_plate_frame("ANULAR & REVERB", "CENIDIM 81");

    /* Left Card: Mod. Anular + Live Input LEDs */
    cv_round_box(14, 30, 102, 104, 4, C_PLATE_CARD);
    cv_text(20, 35, &FONT_XS, "MOD. ANULAR", C_INK);
    cv_text(20, 52, &FONT_XS, "A:", C_INK_SOFT);
    cv_text(36, 52, &FONT_XS, omn_out_name(g_omn.routing[IN_ANI_A]), C_AMBER);
    draw_mod_led(107, 58, IN_ANI_A, 1);
    cv_text(20, 68, &FONT_XS, "B:", C_INK_SOFT);
    cv_text(36, 68, &FONT_XS, omn_out_name(g_omn.routing[IN_ANI_B]), C_AMBER);
    draw_mod_led(107, 74, IN_ANI_B, 1);
    fmt_pct(g_omn.ani_nivel, b);
    cv_text(20, 92, &FONT_M, b, C_INK);

    /* Right Card: Reverberal + Live Input LEDs */
    cv_round_box(124, 30, 102, 104, 4, C_PLATE_CARD);
    cv_text(130, 35, &FONT_XS, "REVERBERAL", C_INK);
    cv_text(130, 52, &FONT_XS, "E1:", C_INK_SOFT);
    cv_text(150, 52, &FONT_XS, omn_out_name(g_omn.routing[IN_REV_E1]), C_AMBER);
    draw_mod_led(217, 58, IN_REV_E1, 1);
    cv_text(130, 68, &FONT_XS, "E2:", C_INK_SOFT);
    cv_text(150, 68, &FONT_XS, omn_out_name(g_omn.routing[IN_REV_E2]), C_AMBER);
    draw_mod_led(217, 74, IN_REV_E2, 1);
    fmt_pct(g_omn.rev_intensidad, b);
    cv_text(130, 92, &FONT_M, b, C_INK);

    cv_blit(0, MAIN_Y);
}

/* Page 6 (SEQ): Secuenciador 3x10 Polimétrico */
static void draw_page_seq(void) {
    char sub[16];
    int i;
    uint8_t rst = g_omn.routing[IN_SEQ_REINICIO];
    int cyc = (rst >= OUT_SEQ_ST1 && rst <= OUT_SEQ_ST9) ? (int)(rst - OUT_SEQ_ST0) : 10;

    sub[0] = 0;
    str_cat(sub, "PASO ");
    fmt_i32((int32_t)ui.seq_cursor + 1, sub + 5);
    str_cat(sub, " / ");
    {
        char cb[6];
        fmt_i32(cyc, cb);
        str_cat(sub, cb);
        str_cat(sub, "P");
    }
    draw_plate_frame("SECUENCIADOR 3x10", sub);

    for (i = 0; i < 10; i++) {
        int32_t bx = 15 + i * 21;
        int is_play = (g_tel.seq_step == (uint8_t)i) && g_omn.pul_running;
        int is_cur = (ui.seq_cursor == (uint8_t)i);
        int is_on = (g_omn.seq_sw_mask >> i) & 1u;
        int in_cyc = i < cyc;
        int32_t h1 = (int32_t)g_omn.seq_a[i] * 38 / 24;
        int32_t h2 = (int32_t)g_omn.seq_b[i] * 24 / 100;

        /* Red LED top */
        aa_disc((float)(bx + 8), 32.0f, is_play ? 3.8f : 2.6f,
                is_play ? C_RED_LED : (in_cyc ? C_RED_DIM : C_PLATE_RULE));

        /* Row 1 Bar (Pitch semitones) */
        cv_round_box(bx, 40, 17, 42, 2, is_cur ? C_WALNUT : (in_cyc ? C_PLATE_DARK : C_PLATE_CARD));
        if (h1 > 1)
            cv_rect(bx + 2, 80 - h1, 13, h1, is_on ? C_AMBER_HI : C_PLATE_RULE);

        /* Row 2 Bar (Modulation CV) */
        cv_round_box(bx, 86, 17, 26, 2, is_cur ? C_WALNUT : C_PLATE_DARK);
        if (h2 > 1)
            cv_rect(bx + 2, 110 - h2, 13, h2, C_CRT_TRACE);

        /* Step Gate Switch */
        cv_round_box(bx + 2, 116, 13, 12, 2, is_on ? C_WALNUT : C_PLATE_RULE);
        if (is_cur)
            cv_rect(bx, 131, 17, 3, C_AMBER);
    }
    cv_blit(0, MAIN_Y);
}

/* Page 7 (EDIT): Interactive Pin Matrix & Cable Patchbay */
static void draw_page_mat(void) {
    uint8_t cur_src = g_omn.routing[ui.mat_in];
    int connected = (cur_src == ui.mat_out) && (cur_src != OUT_NONE);
    int r;

    draw_plate_frame("ALAMBRADO", "REC: CABLE");

    /* Selected Connection Inspector Card */
    cv_round_box(14, 28, 212, 46, 4, C_WALNUT);
    cv_text(20, 32, &FONT_XS, "ORIGEN (K2)", C_AMBER_HI);
    cv_text(142, 32, &FONT_XS, "DESTINO (K1)", C_AMBER_HI);
    cv_text(20, 48, &FONT_B, omn_out_name(ui.mat_out), C_PLATE);
    cv_text(104, 48, &FONT_B, connected ? "==>" : " - ", connected ? C_CRT_TRACE : C_INK_SOFT);
    cv_text(142, 48, &FONT_B, omn_in_name(ui.mat_in), C_PLATE);

    /* Scrollable Active Routing List around ui.mat_in with Live Signal Activity LEDs! */
    for (r = 0; r < 4; r++) {
        int idx = ((int)ui.mat_in - 1 + r + NUM_IN_PINS) % NUM_IN_PINS;
        int is_sel = idx == (int)ui.mat_in;
        uint8_t src = g_omn.routing[idx];
        int32_t ry = 78 + r * 15;
        if (is_sel)
            cv_round_box(14, ry - 1, 212, 14, 3, C_PLATE_DARK);
        draw_mod_led(21, ry + 6, idx, 1);
        cv_text(29, ry, &FONT_XS, omn_in_name(idx), C_INK);
        cv_text(112, ry, &FONT_XS, "<-", src != OUT_NONE ? C_AMBER : C_PLATE_RULE);
        cv_text(134, ry, &FONT_XS, omn_out_name(src), src != OUT_NONE ? C_INK : C_INK_SOFT);
    }
    cv_blit(0, MAIN_Y);
}

/* Page 8 (GLO): Clock, MIDI Sync & Master Setup */
static void draw_page_sync(void) {
    char b[24];
    draw_plate_frame("RELOJ & SISTEMA", "EXTASIS RECORDS");

    cv_round_box(14, 30, 212, 102, 4, C_PLATE_CARD);
    cv_text(22, 36, &FONT_XS, "SINCRONIA PULSADOR:", C_INK_SOFT);
    cv_text(148, 36, &FONT_B, SYNC_NAMES[g_omn.sync_mode < 7 ? g_omn.sync_mode : 0], C_AMBER);

    cv_text(22, 56, &FONT_XS, "TEMPO / RELOJ:", C_INK_SOFT);
    if (g_omn.sync_mode > 0) {
        fmt_i32(g_omn.bpm, b);
        str_cat(b, " BPM");
    } else {
        fmt_hz(g_omn.pul_reloj, b);
        str_cat(b, " Hz");
    }
    cv_text(148, 56, &FONT_B, b, C_INK);

    cv_text(22, 76, &FONT_XS, "CATEGORIA PARCHE:", C_INK_SOFT);
    cv_text(22, 92, &FONT_B, omn_patch_cat(g_omn.patch_idx), C_INK);

    text_center(120, 113, &FONT_T, "RAUL PAVON (1960-1981) / @LAUROROBLES", C_INK_SOFT);
    cv_blit(0, MAIN_Y);
}

/* Map each KNOB 1..4 slot on the current page to its modular CV input pin & live modulated norm */
static void get_knob_mod_info(int slot, int *in_pin, float *mod_norm) {
    *in_pin = -1;
    *mod_norm = -1.0f;
    switch (ui.page) {
    case PG_CRT:
        if (slot == 0) {
            *in_pin = (g_tel.in_patched_mask & (1u << IN_FIV_MOD)) ? IN_FIV_MOD : IN_FIV_CONTROL;
            if (g_tel.in_patched_mask & ((1u << IN_FIV_MOD) | (1u << IN_FIV_CONTROL)))
                *mod_norm = log_to_norm(g_tel.fiv_eff_hz > 5.0f ? g_tel.fiv_eff_hz : g_omn.fiv_centro, 5.0f, 15000.0f);
        } else if (slot == 1) {
            *in_pin = IN_FIV_MOD;
        } else if (slot == 3) {
            *in_pin = (g_tel.in_patched_mask & (1u << IN_REV_E1)) ? IN_REV_E1 : IN_REV_E2;
        }
        break;
    case PG_OSC:
        if (slot == 0) {
            *in_pin = ui.osc_sel ? IN_OSC2_FREC : IN_OSC1_FREC;
            if (g_tel.in_patched_mask & (1u << *in_pin))
                *mod_norm = log_to_norm(ui.osc_sel ? g_tel.osc2_eff_hz : g_tel.osc1_eff_hz, 5.0f, 20000.0f);
        } else if (slot == 3) {
            *in_pin = ui.osc_sel ? IN_OSC2_MOD : IN_OSC1_MOD;
        }
        break;
    case PG_ENV:
        if (slot == 0) *in_pin = IN_INT_PULSO;
        else if (slot == 3) *in_pin = IN_ENV_CONTROL;
        break;
    case PG_FIV:
        if (slot == 0) {
            *in_pin = (g_tel.in_patched_mask & (1u << IN_FIV_MOD)) ? IN_FIV_MOD : IN_FIV_CONTROL;
            if (g_tel.in_patched_mask & ((1u << IN_FIV_MOD) | (1u << IN_FIV_CONTROL)))
                *mod_norm = log_to_norm(g_tel.fiv_eff_hz > 5.0f ? g_tel.fiv_eff_hz : g_omn.fiv_centro, 5.0f, 15000.0f);
        } else if (slot == 1) {
            *in_pin = IN_FIV_ANCHO_CV;
        } else if (slot == 2) {
            *in_pin = IN_FIV_MOD;
        } else if (slot == 3) {
            *in_pin = IN_ENV_ENTRADA;
        }
        break;
    case PG_FIO:
        if (slot == 3) *in_pin = IN_FIO_ENTRADA;
        break;
    case PG_MOD:
        if (slot == 0) *in_pin = IN_ANI_A;
        else if (slot == 1) *in_pin = (g_tel.in_patched_mask & (1u << IN_REV_E1)) ? IN_REV_E1 : IN_REV_E2;
        break;
    case PG_SEQ:
        if (slot == 2) *in_pin = IN_SEQ_REINICIO;
        else if (slot == 3) *in_pin = IN_SEQ_PULSO;
        break;
    default:
        break;
    }
}

/* Bottom 66px 4-Knob Strip (Always shows KNOB 1..4 live position, modular LED & live CV target dot) */
static void draw_knob_strip(uint32_t now) {
    int i;
    cv_begin(240, KNB_H, C_KNOB_BG);
    cv_rect(0, 0, 240, 2, C_WALNUT_HI);

    for (i = 0; i < 4; i++) {
        char lbl[16], val[16];
        float norm = 0.0f, mod_norm = -1.0f;
        int in_pin = -1;
        int32_t cx = 30 + i * 60;
        int active = (ui.touched_knob == (int8_t)i) && (now < ui.touch_until);

        if (i > 0)
            cv_rect(i * 60, 6, 1, KNB_H - 12, RGB(42, 39, 35));

        get_knob_meta(i, lbl, val, &norm);
        get_knob_mod_info(i, &in_pin, &mod_norm);
        text_center(cx, 4, &FONT_T, lbl, active ? C_AMBER_HI : RGB(176, 170, 156));
        draw_mod_led(cx + 22, 10, in_pin, 0);
        draw_omnifon_knob(cx, 31, norm, active ? C_AMBER_HI : C_AMBER, active, mod_norm);
        text_center(cx, 48, &FONT_XS, val, C_PLATE);
    }
    cv_blit(0, KNB_Y);
}

/* ── Boot Splash Screen with Extasis Records Logo (240x240) */
void app_splash(void) {
    const uint16_t bg = RGB(26, 17, 11);
    int32_t lx = (240 - EXTASIS_LOGO_W) / 2;
    int32_t ly = 16;

    lcd_fill(0, 0, 240, 240, bg);
    lcd_blit(lx, ly, EXTASIS_LOGO_W, EXTASIS_LOGO_H, EXTASIS_LOGO_PX);

    /* Bottom title & credits strip on dark walnut */
    cv_begin(240, 88, bg);
    cv_rect(28, 4, 184, 1, C_WALNUT_HI);
    text_center(120, 12, &FONT_M, "OMNIFON FM-1", C_AMBER_HI);
    text_center(120, 41, &FONT_XS, "RAUL PAVON (1960-1981)", C_PLATE);
    text_center(120, 60, &FONT_T, "EXTASIS RECORDS / @LAUROROBLES", C_INK_SOFT);
    cv_blit(0, 152);
}

/* ── fm1-base Lifecycle Entry Points */
void app_init(void) {
    omn_state_t loaded;
    omn_dsp_init();
    if (plat_store_load(OBJ_SETTINGS, &loaded, sizeof loaded) == (int)sizeof loaded &&
        loaded.magic == OMN_STATE_MAGIC && loaded.patch_idx < OMN_NUM_PATCHES) {
        g_omn = loaded;
        omn_count_cables();
        omn_seq_reset();
    }
    ui.page = PG_CRT;
    ui.touched_knob = -1;
    ui.mat_in = IN_INT_PULSO;
    ui.mat_out = g_omn.routing[ui.mat_in];
}

void app_render(int32_t *lr, uint32_t n, uint32_t master_q12) {
    poll_midi();
    omn_render_block(lr, n, master_q12);
}

void app_panic(void) {
    omn_all_notes_off();
}

void app_ui_init(void) {
    touch_on(1);
    lcd_fill(0, 0, 240, 240, C_WALNUT);
}

void app_input_only(void) {
    poll_panel();
}

void app_frame(void) {
    uint32_t now = plat_ms();
    poll_panel();
    ann_tick(now);

    /* Smooth ~30 FPS full redraw for live CRT scope & sequencer LEDs without starving input */
    if (now - ui.last_draw_ms < 32u)
        return;
    ui.last_draw_ms = now;

    draw_header(now);
    switch (ui.page) {
    case PG_CRT:  draw_page_crt(); break;
    case PG_OSC:  draw_page_osc(); break;
    case PG_ENV:  draw_page_env(); break;
    case PG_FIV:  draw_page_fiv(); break;
    case PG_FIO:  draw_page_fio(); break;
    case PG_MOD:  draw_page_mod(); break;
    case PG_SEQ:  draw_page_seq(); break;
    case PG_MAT:  draw_page_mat(); break;
    case PG_SYNC: draw_page_sync(); break;
    default:      draw_page_crt(); break;
    }
    draw_knob_strip(now);
}

#ifdef PLAT_HOST
int app_expect(const char *what, int *got) {
    if (!strcmp(what, "patch")) *got = g_omn.patch_idx;
    else if (!strcmp(what, "page")) *got = ui.page;
    else if (!strcmp(what, "cables")) *got = g_tel.cable_count;
    else if (!strcmp(what, "running")) *got = g_omn.pul_running;
    else if (!strcmp(what, "note")) *got = g_tel.active_note;
    else return 0;
    return 1;
}
#endif
