import React, {useEffect, useRef, useState} from 'react';
import {motion} from 'framer-motion';
import {Palette, X, Shuffle, RotateCcw, Check} from 'lucide-react';
import {categories, presets} from './themeConfig';
import {useTheme} from './ThemeContext';
export default function ThemeCustomizer() {
  const {settings,preset,update,applyPreset,reset,randomize,reduced,systemReduced,storageAvailable} = useTheme();
  const [open,setOpen] = useState(false);
  const [closing,setClosing] = useState(false);
  const closeTimer = useRef(null);
  const closePanel = () => {
    setClosing(true);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {setOpen(false);setClosing(false);}, reduced ? 0 : 180);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  const [category,setCategory] = useState(0);
  const [confirm,setConfirm] = useState(false);
  const panel = useRef(null), trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    const shell = document.querySelector('.app-shell');
    shell.inert = true;
    panel.current?.querySelector('button')?.focus();
    const handleKey = event => {
      if (event.key==='Escape') { event.preventDefault(); closePanel(); }
      if (event.key==='Tab') {
        const items = [...panel.current.querySelectorAll('button,select,[tabindex="0"]')].filter(el=>!el.disabled);
        const first=items[0],last=items[items.length-1];
        if(event.shiftKey && document.activeElement===first) {event.preventDefault();last.focus();}
        else if(!event.shiftKey && document.activeElement===last) {event.preventDefault();first.focus();}
      }
    };
    document.addEventListener('keydown',handleKey);
    return () => {shell.inert=false;document.removeEventListener('keydown',handleKey);trigger.current?.focus();setConfirm(false);};
  },[open]);
  return <>
    <motion.button ref={trigger} className="theme-trigger" title="Customize Experience" aria-label="Customize Experience" aria-expanded={open} aria-controls="theme-panel" onClick={()=>setOpen(!open)} whileHover={reduced?{}:{scale:1.06}} whileTap={reduced?{}:{scale:.95}}><Palette size={23}/><span>Customize Experience</span></motion.button>
    {open && <motion.div key="theme-modal" className="theme-modal-layer" initial={{opacity:0}} animate={{opacity:closing?0:1}} transition={{duration:reduced?0:.18}}>
      <div className="theme-backdrop" onClick={closePanel}/>
      <motion.aside ref={panel} id="theme-panel" role="dialog" aria-modal="true" aria-labelledby="theme-title" className="theme-panel" data-lenis-prevent initial={{opacity:0,y:reduced?0:16}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.2}}>
        <header className="theme-panel-header"><div><h2 id="theme-title">SYSTEM CONFIGURATION</h2><p>Customize your experience. Your interface, your rules.</p></div><button aria-label="Close customization" onClick={closePanel}><X size={21}/></button></header>
        <div className="theme-panel-scroll" data-lenis-prevent>
          <div className="theme-current"><span>{preset}</span><small>{storageAvailable?'AUTO-SAVED ON THIS DEVICE':'SESSION ONLY · STORAGE UNAVAILABLE'}</small></div>
          <div className="theme-presets" aria-label="Theme presets">{presets.map(p=><motion.button key={p.name} className={preset===p.name?'selected':''} aria-pressed={preset===p.name} onClick={()=>applyPreset(p.name)} whileTap={reduced?{}:{scale:.97}}>{preset===p.name && <Check size={13}/>} {p.name}</motion.button>)}</div>
          <div className="theme-categories" aria-label="Customization categories">{categories.map((c,i)=><button key={c.name} aria-pressed={category===i} onClick={()=>setCategory(i)}>{c.name}{category===i && <motion.i layoutId="category-indicator" transition={{duration:reduced?0:.18}}/>}</button>)}</div>
          <motion.div key={category} className="theme-controls" initial={{opacity:reduced?1:.5}} animate={{opacity:1}} transition={{duration:.15}}>
            <h3>{categories[category].name}</h3>
            {categories[category].controls.map(({key,label,options})=><label className="theme-control" key={key} htmlFor={`theme-${key}`}><span>{label}</span><select id={`theme-${key}`} value={settings[key]} onChange={e=>update(key,e.target.value)}>{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select></label>)}
          </motion.div>
          <p className="theme-hint">{systemReduced?'Your device requests reduced motion. Animated effects stay paused.':'Changes are live. Page transitions play when you follow a section link.'} Cursor effects are available on mouse devices.</p>
        </div>
        <footer className="theme-panel-footer">{confirm?<div className="theme-reset-confirm"><p>Restore the original configuration?</p><button onClick={()=>{reset();setConfirm(false);}}>Confirm reset</button><button onClick={()=>setConfirm(false)}>Cancel</button></div>:<><button onClick={randomize}><Shuffle size={15}/> RANDOMIZE</button><button onClick={()=>setConfirm(true)}><RotateCcw size={15}/> RESET TO DEFAULT</button></>}</footer>
      </motion.aside>
    </motion.div>}
  </>;
}
