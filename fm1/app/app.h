/* SPDX-License-Identifier: MIT
 * Omnifón FM-1 Edition — fm1-base Application Contract Header
 * Original instrument & 1981 documentation: Ing. Raúl Pavón Sarrelangue (c. 1960–1981)
 * DSP architecture & virtual reconstruction: Lauro Robles (@laurorobles) · Extasis Records
 */
#pragma once
#include <stdint.h>
#include "plat.h"

#define APP_NAME "OMNIFON"
#define APP_SPLASH
#define APP_SPLASH_RGB RGB(224, 150, 72)
#define APP_BLOCK 128u                   /* 2.9 ms blocks at 44.1 kHz: snappy MIDI & UI */
#define APP_CANVAS_PX (240u * 150u)      /* 150-row main canvas in .pool SRAM */
#define APP_TOUCH                        /* Velocity & pressure from FM-1 silicone keys */

/* Persistent Flash Store (User snapshot, panel calibration, BLE) */
enum { OBJ_SETTINGS, OBJ_PANEL, OBJ_BLE, OBJ_NOBJ };
#define APP_STORE_MAP {0xFC000u, 0xDC000u, 0xDE000u}

/* Platform callbacks */
void app_splash(void);
void app_init(void);
void app_render(int32_t *lr, uint32_t n, uint32_t master_q12);
void app_panic(void);
void app_ui_init(void);
void app_frame(void);
void app_input_only(void);
void app_say(const char *a, const char *b);

/* Automated Host Simulator Checks (plat_host.c "expect") */
#define APP_HOST_EXPECT
int app_expect(const char *what, int *got);
