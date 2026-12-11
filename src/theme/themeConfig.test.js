import test from 'node:test';
import assert from 'node:assert/strict';
import {categories, defaults, presets, validateSettings, readSaved, randomTheme, colors} from './themeConfig.js';
test('exactly 20 unique controls and complete valid presets',()=>{
  const keys=categories.flatMap(c=>c.controls.map(c=>c.key));
  assert.equal(keys.length,20);assert.equal(new Set(keys).size,20);
  assert.deepEqual(keys.sort(),Object.keys(defaults).sort());
  assert.equal(presets.length,5);
  for(const p of presets)assert.deepEqual(validateSettings(p.values),p.values);
});
test('untrusted storage cannot introduce invalid values or false preset labels',()=>{
  assert.deepEqual(validateSettings({primary:'url(evil)',theme:'light',unknown:true}),{...defaults,theme:'light'});
  for(const value of ['invalid','null','[]','42'])assert.deepEqual(readSaved({getItem:()=>value}).settings,defaults);
  assert.deepEqual(readSaved({getItem:()=>{throw Error('denied');}}).settings,defaults);
  assert.equal(readSaved({getItem:()=>JSON.stringify({settings:defaults,preset:'CLEAN DEVELOPER'})}).preset,'CUSTOM THEME');
  const p=presets[2];assert.equal(readSaved({getItem:()=>JSON.stringify({settings:p.values,preset:p.name})}).preset,p.name);
});
test('randomization always returns a complete supported configuration',()=>{
  for(let i=0;i<100;i++){const s=randomTheme();assert.deepEqual(validateSettings(s),s);}
});
const luminance=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
test('every selectable accent is readable on its theme surface and button',()=>{
  for(const [name,[dark,light]] of Object.entries(colors)){
    assert.ok(contrast(dark,'#0e151d')>=4.5,name+' dark');
    assert.ok(contrast(light,'#f4f7fb')>=4.5,name+' light');
    assert.ok(contrast(light,'#ffffff')>=4.5,name+' button');
  }
});
