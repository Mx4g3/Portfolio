import React, {useEffect, useRef, useState} from 'react';
import {useTheme} from './ThemeContext';
export function ThemeBackground() {
  const {settings} = useTheme();
  const count = {off:0,low:8,medium:16,high:24}[settings.particles];
  return <div className="theme-background" aria-hidden="true"><div className="theme-background-style"/><div className="theme-grid-overlay"/><div className="theme-ambient"/>{Array.from({length:count},(_,i)=><i className="theme-particle" key={i} style={{left:`${(i*43+11)%100}%`,top:`${(i*29+7)%100}%`,animationDelay:`-${i*.7}s`,animationDuration:`${12+i%5*3}s`}}/>)}</div>;
}
export function ThemeCursor() {
  const {settings,reduced} = useTheme();
  const layer = useRef(null);
  useEffect(() => {
    const media=matchMedia('(hover: hover) and (pointer: fine)');
    let cleanup=()=>{};
    const setup=()=>{
      cleanup();
      if(!media.matches || reduced || (settings.cursor==='default' && settings.trail==='off')) return;
      const children=[...layer.current.children];
      const move=e=>{
        layer.current.style.opacity='1';
        children.forEach(el=>{el.style.left=`${e.clientX}px`;el.style.top=`${e.clientY}px`;});
      };
      const hide=()=>{if(layer.current)layer.current.style.opacity='0';};
      window.addEventListener('pointermove',move,{passive:true});
      document.addEventListener('pointerleave',hide);
      window.addEventListener('blur',hide);
      cleanup=()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',hide);window.removeEventListener('blur',hide);hide();};
    };
    setup();media.addEventListener('change',setup);
    return ()=>{cleanup();media.removeEventListener('change',setup);};
  },[settings.cursor,settings.trail,reduced]);
  return <div ref={layer} className="theme-cursor-layer" aria-hidden="true"><i className="theme-cursor-head"/>{settings.trail!=='off' && Array.from({length:settings.trail==='strong'?6:3},(_,i)=><i className="theme-cursor-trail" key={i} style={{transitionDuration:`${80+i*65}ms`,opacity:1-(i+1)/8}}/>)}</div>;
}
export function SectionTransitions() {
  const {settings,reduced}=useTheme();
  const [sequence,setSequence]=useState(0);
  useEffect(()=>{
    const handle=e=>{
      const link=e.target.closest('a[href^="#"]');
      if(link && !reduced && settings.pageTransition!=='none')setSequence(n=>n+1);
    };
    document.addEventListener('click',handle);
    return()=>document.removeEventListener('click',handle);
  },[settings.pageTransition,reduced]);
  return sequence>0 && !reduced && settings.pageTransition!=='none'?<div key={sequence} aria-hidden="true" className={`theme-page-transition ${settings.pageTransition}`}/>:null;
}
