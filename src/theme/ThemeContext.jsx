import React, {createContext, useContext, useEffect, useLayoutEffect, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {colors, defaults, presets, randomTheme, readSaved, STORAGE_KEY, validateSettings} from './themeConfig';
const ThemeContext = createContext(null);
export const useTheme = () => useContext(ThemeContext);
export function ThemeProvider({children}) {
  const [state, setState] = useState(() => { try { return readSaved(window.localStorage); } catch { return {settings:defaults,preset:'CUSTOM THEME'}; } });
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [systemReduced, setSystemReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setSystemReduced(query.matches);
    query.addEventListener('change',change);
    return () => query.removeEventListener('change',change);
  }, []);
  const reduced = Boolean(systemReduced || state.settings.animation === 'reduced');
  useLayoutEffect(() => {
    const root = document.documentElement;
    const s = state.settings;
    for (const [key,value] of Object.entries(s)) root.dataset[key] = value;
    root.dataset.motion = reduced ? 'reduced' : s.animation;
    const light = s.theme === 'light';
    const primary = colors[s.primary][light ? 1 : 0];
    const secondary = colors[s.secondary][light ? 1 : 0];
    const rgb = hex => hex.slice(1).match(/../g).map(n=>parseInt(n,16)).join(',');
    const vars = {
      '--bg':light?'#f4f7fb':s.theme==='oled'?'#000000':s.primary==='cyan'?'#071522':'#090d12',
      '--panel':light?'#ffffff':s.theme==='oled'?'#080808':'#0e151d',
      '--text-primary':light?'#182535':'#e8edf2', '--text-secondary':light?'#465568':'#acb8c6',
      '--line':light?'#bac5d2':'#45515f', '--green':primary, '--purple':secondary,
      '--accent-primary':primary, '--accent-secondary':secondary, '--accent-rgb':rgb(primary), '--secondary-rgb':rgb(secondary),
      '--on-accent':light?'#ffffff':'#07110b', '--font-main':{space:'"Space Grotesk", sans-serif',inter:'"Inter", sans-serif',orbitron:'"Orbitron", sans-serif'}[s.font],
      '--card-radius':{sharp:'0px',medium:'12px',rounded:'24px'}[s.radius],
      '--glow-alpha':{off:0,low:.12,medium:.24,high:.4}[s.glow],
      '--background-opacity':{off:0,subtle:.13,medium:.26,strong:.42}[s.backgroundIntensity],
      '--grid-opacity':{off:0,subtle:.06,strong:.18}[s.grid],
      '--scan-opacity':{off:0,subtle:.05,strong:.13}[s.scanlines],
      '--motion-lift':s.animation==='high'?'10px':'4px'
    };
    for (const [key,value] of Object.entries(vars)) root.style.setProperty(key,value);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); setStorageAvailable(true); } catch { setStorageAvailable(false); }
  }, [state,reduced]);
  const update = (key,value) => setState(prev => ({settings:validateSettings({...prev.settings,[key]:value}),preset:'CUSTOM THEME'}));
  const applyPreset = name => { const p=presets.find(p=>p.name===name); if(p) setState({settings:{...p.values},preset:p.name}); };
  return <ThemeContext.Provider value={{...state,reduced,systemReduced,storageAvailable,update,applyPreset,reset:()=>setState({settings:{...defaults},preset:'CUSTOM THEME'}),randomize:()=>setState({settings:randomTheme(),preset:'CUSTOM THEME'})}}>
    <MotionConfig reducedMotion={reduced?'always':'never'}>{children}</MotionConfig>
  </ThemeContext.Provider>;
}
