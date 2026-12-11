# Theme control center

Open **Customize Experience** using the palette button at the bottom right. Select a preset or choose a category. Every change is applied immediately and automatically saved on that visitor's device under `brobert404_theme_settings`. No login or backend is used. If storage is blocked, settings work for the current session and the panel says so.

## The 20 settings

| # | Setting | Effect |
|---|---|---|
| 1 | Overall Theme | Cyber Dark, OLED Black, or contrast-adjusted Light Mode |
| 2 | Primary Accent Color | Buttons, links, icons, borders and primary effects |
| 3 | Secondary Accent Color | Terminal syntax, project symbols and secondary effects |
| 4 | Background Style | Solid, gradient, grid or drifting starfield; starfield also has a gradient |
| 5 | Background Intensity | Opacity of the selected decorative background (solid has no decoration) |
| 6 | Cyber Grid Overlay | Independent full-page grid overlay |
| 7 | CRT Scanlines | Existing scanline overlay opacity |
| 8 | Ambient Neon Glow | Ambient background lighting and component shadows |
| 9 | Background Particles | 0, 8, 16 or 24 CSS-animated points |
| 10 | Cursor Style | Native pointer, neon ring, or following glow |
| 11 | Cursor Trail | No trail, three points, or six points |
| 12 | Animation Intensity | Reduced motion, normal motion, or stronger hover/pulse and scrolling behavior |
| 13 | Page Transition | None, fade or glitch when following internal section links |
| 14 | Hover Effects | Minimal, floating, neon glow or perspective tilt |
| 15 | Font Family | Space Grotesk, Inter or Orbitron; code retains monospace |
| 16 | Heading Style | Original, outlined or colored glitch accents |
| 17 | Card Style | Flat, translucent glass or neon borders on projects and skills |
| 18 | Corner Radius | Sharp, 12px or 24px corners on cards and components |
| 19 | Navigation Bar Style | Solid, translucent glass or transparent |
| 20 | Section Divider Style | Standard, neon or hidden section separators |

Presets: Matrix Hacker, Cyberpunk Purple, Arctic Future, Synthwave and Clean Developer. Manual changes show **CUSTOM THEME**. Randomize chooses a compatible preset foundation and contrast-safe colors. Reset asks for confirmation and restores the original cyberpunk defaults.

Device reduced-motion preferences override animation settings. Mouse effects are suppressed on coarse/touch pointers and under reduced motion. Background layers never capture pointer input. The modal traps keyboard focus, supports Escape, closes on outside click and restores launcher focus. The boot sequence, terminal, existing sections, featured GEOFIN360 and automatic GitHub list are preserved.

## Files

- `src/theme/themeConfig.js`: schemas, defaults, presets, validation, randomization and palettes.
- `src/theme/ThemeContext.jsx`: shared state, persistence and CSS variables.
- `src/theme/ThemeCustomizer.jsx`: accessible panel and controls.
- `src/theme/ThemeEffects.jsx`: backgrounds, cursor/trail and section transitions.
- `src/theme/theme.css`: theme-aware styles and responsive panel.
- `src/theme/themeConfig.test.js`: configuration, storage and contrast tests.
- `src/main.jsx`, `src/styles.css`, `index.html`: integration, existing accent conversion and font loading.

## Test

1. Run `npm ci` and `npm run dev`; open the local URL.
2. Open the palette panel. Try every category, preset, randomize and reset (both Cancel and Confirm).
3. Change a setting, reload, and check that the selection and appearance persist.
4. Set malformed JSON in the storage key and reload; defaults should restore safely.
5. Use Tab, Shift+Tab and Escape. Check the panel at 320px, tablet and desktop widths.
6. Emulate reduced motion and a touch device. Decorative motion and custom cursors should be disabled respectively.
7. Choose fade/glitch and follow an internal section link. Test card hover options with a mouse.
8. Run `node --test src/theme/themeConfig.test.js` and `npm run build`.

No new npm dependencies. Additional font families use the existing Google Fonts stylesheet; system fallbacks remain available if fonts cannot load. Theme preferences only affect the visitor's browser, not source files or other visitors.
