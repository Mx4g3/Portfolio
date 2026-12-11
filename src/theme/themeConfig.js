export const STORAGE_KEY = 'brobert404_theme_settings';
const setting = (key, label, options) => ({ key, label, options: options.map(([value, label]) => ({ value, label })) });
const levels = ['Off', 'Low', 'Medium', 'High'].map(x => [x.toLowerCase(), x]);
export const categories = [
  { name: 'Appearance', controls: [
    setting('theme', 'Overall Theme', [['dark','Cyber Dark'],['oled','OLED Black'],['light','Light Mode']]),
    setting('primary', 'Primary Accent Color', [['green','Neon Green'],['blue','Cyber Blue'],['purple','Electric Purple'],['pink','Hot Pink'],['red','Blood Red'],['orange','Cyber Orange'],['yellow','Golden Yellow'],['cyan','Ice Cyan']]),
    setting('secondary', 'Secondary Accent Color', [['green','Neon Green'],['purple','Purple'],['cyan','Cyan'],['pink','Pink'],['orange','Orange'],['white','White']]),
    setting('background', 'Background Style', [['solid','Solid Background'],['gradient','Gradient Background'],['grid','Cyber Grid'],['stars','Animated Starfield']]),
    setting('backgroundIntensity', 'Background Intensity', [['off','Off'],['subtle','Subtle'],['medium','Medium'],['strong','Strong']])
  ]},
  { name: 'Effects', controls: [
    setting('grid', 'Cyber Grid Overlay', [['off','Off'],['subtle','Subtle'],['strong','Strong']]),
    setting('scanlines', 'CRT Scanlines', [['off','Off'],['subtle','Subtle'],['strong','Strong']]),
    setting('glow', 'Ambient Neon Glow', levels),
    setting('particles', 'Background Particles', levels),
    setting('cursor', 'Cursor Style', [['default','Default Cursor'],['neon','Neon Cursor'],['soft','Soft Following Glow']]),
    setting('trail', 'Cursor Trail', [['off','Off'],['subtle','Subtle'],['strong','Strong']])
  ]},
  { name: 'Animation', controls: [
    setting('animation', 'Animation Intensity', [['reduced','Reduced'],['normal','Normal'],['high','High']]),
    setting('pageTransition', 'Page Transition', [['none','None'],['fade','Smooth Fade'],['glitch','Cyber Glitch']]),
    setting('hover', 'Hover Effects', [['minimal','Minimal'],['floating','Floating'],['glow','Neon Glow'],['tilt','3D Tilt']])
  ]},
  { name: 'Type & cards', controls: [
    setting('font', 'Font Family', [['space','Space Grotesk'],['inter','Inter'],['orbitron','Orbitron']]),
    setting('heading', 'Heading Style', [['normal','Normal'],['outlined','Outlined'],['glitch','Glitch Accent']]),
    setting('cards', 'Project and Skill Card Style', [['flat','Flat'],['glass','Glassmorphism'],['neon','Neon Border']]),
    setting('radius', 'Corner Radius', [['sharp','Sharp'],['medium','Medium'],['rounded','Rounded']])
  ]},
  { name: 'Layout', controls: [
    setting('navigation', 'Navigation Bar Style', [['solid','Solid'],['glass','Glassmorphism'],['transparent','Transparent']]),
    setting('dividers', 'Section Divider Style', [['standard','Standard Line'],['neon','Neon Glow'],['hidden','Hidden']])
  ]}
];
export const defaults = { theme:'dark', primary:'green', secondary:'purple', background:'grid', backgroundIntensity:'subtle', grid:'subtle', scanlines:'subtle', glow:'low', particles:'off', cursor:'soft', trail:'off', animation:'normal', pageTransition:'none', hover:'floating', font:'space', heading:'normal', cards:'flat', radius:'sharp', navigation:'glass', dividers:'standard' };
export const presets = [
  { name:'MATRIX HACKER', values:{...defaults, theme:'oled', cards:'neon', cursor:'neon', glow:'medium'} },
  { name:'CYBERPUNK PURPLE', values:{...defaults, primary:'purple', secondary:'pink', cards:'glass', glow:'medium', background:'gradient', radius:'medium'} },
  { name:'ARCTIC FUTURE', values:{...defaults, primary:'cyan', secondary:'cyan', font:'inter', background:'solid', grid:'off', scanlines:'off', glow:'low', radius:'medium'} },
  { name:'SYNTHWAVE', values:{...defaults, primary:'pink', secondary:'purple', background:'stars', backgroundIntensity:'medium', particles:'low', cards:'glass', glow:'medium', heading:'glitch'} },
  { name:'CLEAN DEVELOPER', values:{...defaults, theme:'light', primary:'blue', secondary:'cyan', background:'solid', grid:'off', scanlines:'off', glow:'off', particles:'off', cursor:'default', trail:'off', animation:'reduced', hover:'minimal', font:'inter', radius:'medium', navigation:'solid'} }
];
export function validateSettings(raw) {
  const settings = { ...defaults };
  for (const {controls} of categories) for (const {key, options} of controls) {
    if (options.some(option => option.value === raw?.[key])) settings[key] = raw[key];
  }
  return settings;
}
export function readSaved(storage) {
  try {
    const raw = JSON.parse(storage.getItem(STORAGE_KEY));
    const settings = validateSettings(raw?.settings);
    const preset = presets.find(p => p.name === raw?.preset && Object.keys(defaults).every(k => p.values[k] === settings[k]));
    return {settings, preset: preset?.name || 'CUSTOM THEME'};
  } catch { return { settings:{...defaults}, preset:'CUSTOM THEME' }; }
}
export function randomTheme() {
  const base = presets[Math.floor(Math.random()*presets.length)];
  return { ...base.values, primary:['green','blue','purple','pink','red','orange','yellow','cyan'][Math.floor(Math.random()*8)], secondary:['purple','cyan','pink','orange'][Math.floor(Math.random()*4)], radius:['sharp','medium','rounded'][Math.floor(Math.random()*3)] };
}
export const colors = {green:['#39ff88','#08783c'],blue:['#69b7ff','#145ac8'],purple:['#bc9aff','#7036bd'],pink:['#ff80c4','#ad1765'],red:['#ff8585','#b51f35'],orange:['#ffaf73','#a34b08'],yellow:['#ffe272','#786000'],cyan:['#79e5f5','#086a80'],white:['#ffffff','#344253']};
