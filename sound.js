// 이 게임을 위해 새로 만든 짧은 음악과 효과음. 파일 없이 브라우저가 바로 연주한다.
function makeSound(isOn){
 let ac,out,mus,name='',step=0,next=0,timer=0;
 const ctx=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.55;out.connect(c).connect(ac.destination);mus=ac.createGain();mus.gain.value=.5;mus.connect(out);}if(ac.state!=='running')ac.resume().catch(()=>{});return ac;};
 const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const hz=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);return 440*2**((N[m[1]]+(m[2]?1:0)+12*(+m[3]+1)-69)/12);};
 function note(f,t,d,type,v,to=mus,slide){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();l.type='lowpass';l.frequency.value=type==='triangle'?1800:3200;o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(l).connect(g).connect(to);o.start(t);o.stop(t+d+.02);}
 let nb;function hiss(t,d,v,f=6000,to=mus){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}const s=ac.createBufferSource(),g=ac.createGain(),h=ac.createBiquadFilter();s.buffer=nb;h.type='highpass';h.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(h).connect(g).connect(to);s.start(t);s.stop(t+d);}
 /* 한 마디 = 8분음표 8개. 코드: 저음, 화음 셋 */
 const CH={C:['C3','E4','G4','C5'],Am:['A2','E4','A4','C5'],F:['F2','F4','A4','C5'],G:['G2','D4','G4','B4'],Em:['E2','E4','G4','B4'],D:['D3','F#4','A4','D5'],E:['E2','E4','G#4','B4'],Dm:['D3','F4','A4','D5'],Bb:['A#2','F4','A#4','D5'],Gm:['G2','D4','G4','A#4'],A:['A2','E4','A4','C#5']};
 const T={
 home:{b:104,w:'triangle',c:'C Am F G C Em F C',m:'E5 - G5 - C6 - G5 E5 | A5 - - G5 E5 - C5 - | F5 - A5 - C6 - A5 F5 | G5 - - - D5 E5 F5 - | E5 - G5 - C6 - D6 E6 | B5 - - G5 E5 - - - | A5 - G5 F5 - E5 - D5 | C5 - - - - - - -'},
 map:{b:132,w:'square',c:'G C D G Em C D G',m:'D5 - G5 - B5 - G5 - | C6 - B5 A5 G5 - E5 - | F#5 - A5 - D6 - C6 - | B5 - A5 - G5 - - - | E5 - G5 - B5 - E6 - | D6 - C6 - A5 - - - | F#5 - G5 - A5 - C6 - | B5 - G5 - G5 - - -'},
 battle:{b:152,w:'square',c:'Am F G E Am F G Am',m:'A5 - E5 A5 - B5 C6 - | C6 - A5 F5 - A5 C6 - | B5 - G5 D5 - G5 B5 - | G#5 - B5 - E6 - - - | E6 - C6 A5 - C6 E6 - | D6 - C6 - A5 - F5 - | G5 A5 B5 - D6 - B5 - | A5 - - - A5 - - -'},
 micro:{b:176,w:'square',c:'C C F G C Am D G',m:'C5 - E5 G5 - E5 C6 - | G5 - E5 - G5 A5 B5 - | A5 - F5 A5 - C6 A5 - | B5 - G5 - D5 - G5 - | C6 - G5 E5 - G5 C6 - | A5 - E5 - C5 E5 A5 - | F#5 - A5 D6 - C6 A5 - | G5 - B5 - G5 - - -'},
 boss:{b:168,w:'sawtooth',c:'Dm Bb Gm A Dm Bb A Dm',m:'D5 D5 F5 - D5 - A5 - | A#5 - A5 - F5 - D5 - | G5 G5 A#5 - G5 - D6 - | C#6 - A5 - E5 - C#5 - | D6 - C6 - A5 - F5 - | A#5 - C6 - D6 - A#5 - | A5 - G5 - E5 - C#5 - | D5 - - - - - A4 -'}};
 for(const k in T){T[k].c=T[k].c.split(' ').map(c=>CH[c].map(hz));T[k].m=T[k].m.split('|').join(' ').trim().split(/\s+/).map(n=>n==='-'?0:hz(n));}
 function pump(){if(!name||!isOn()||document.hidden)return;const k=T[name],e=30/k.b;if(next<ac.currentTime-.1)next=ac.currentTime+.05;
  while(next<ac.currentTime+.25){const i=step%k.m.length,c=k.c[i>>3],p=i%8,fast=k.b>140,t=next;
   if(k.m[i])note(k.m[i],t,e*1.7,k.w,k.w==='triangle'?.2:.075);
   if(fast?p%2===0:p%4===0)note(c[0],t,e*1.5,'triangle',.26);if(!fast&&p===6)note(c[0]*1.5,t,e,'triangle',.18);
   if(p%2)note(c[1+(p>>1)%3],t,e*.8,'triangle',.07);
   if(fast||p%2)hiss(t,.04,.03);if(name!=='home'&&p%4===2)hiss(t,.12,.08,1800);if(fast&&p%4===0)note(130,t,.12,'sine',.35,mus,45);
   next+=e;step++;}}
 const S={
 tap:t=>note(880,t,.07,'triangle',.22,out,1250),
 move:t=>{note(520,t,.08,'triangle',.22,out,780);},
 go:t=>{['G4','C5','E5','G5'].forEach((n,i)=>note(hz(n),t+i*.06,.16,'square',.09,out));},
 land:t=>{note(150,t,.25,'sine',.6,out,45);hiss(t,.15,.12,900,out);},
 boss:t=>{note(150,t,.3,'sine',.7,out,40);hiss(t,.3,.16,700,out);['D4','D4','G#4'].forEach((n,i)=>note(hz(n),t+.1+i*.13,.25,'sawtooth',.12,out));},
 ok:t=>{hiss(t,.08,.14,2500,out);note(660,t,.12,'square',.11,out);note(990,t+.08,.24,'square',.11,out);},
 crit:t=>{hiss(t,.16,.2,1500,out);note(220,t,.2,'sine',.5,out,60);['E5','G#5','B5','E6'].forEach((n,i)=>note(hz(n),t+i*.055,.26,'square',.1,out));},
 no:t=>{note(240,t,.2,'square',.12,out,150);note(170,t+.14,.35,'square',.12,out,90);},
 drum:t=>{for(let i=0;i<8;i++){hiss(t+i*.055,.05,.1+i*.012,900,out);note(130,t+i*.055,.05,'sine',.25,out,90);}},
 cut:t=>{hiss(t,.3,.22,1200,out);note(300,t,.28,'sawtooth',.1,out,1500);},
 dig:t=>{note(170,t,.1,'sine',.5,out,70);hiss(t,.07,.16,1400,out);},
 pull:t=>{note(300,t,.1,'triangle',.35,out,900);},
 snip:t=>{hiss(t,.05,.3,4000,out);hiss(t+.07,.05,.3,4500,out);},
 siren:t=>{for(let i=0;i<4;i++){note(620,t+i*.36,.2,'sawtooth',.09,out,930);note(930,t+i*.36+.18,.18,'sawtooth',.09,out,620);}},
 ko:t=>{note(500,t+.1,.7,'triangle',.25,out,2200);note(2400,t+.85,.3,'triangle',.18,out);},
 star:t=>{note(1319,t,.12,'triangle',.25,out);note(1976,t+.07,.35,'triangle',.22,out);},
 buy:t=>{note(988,t,.09,'square',.1,out);note(1319,t+.08,.35,'square',.1,out);},
 win:t=>{[['C5',0],['C5',.12],['C5',.24],['E5',.36],['G5',.54],['E5',.72],['C6',.84]].forEach(([n,d],i)=>{note(hz(n),t+d,i===6?.8:.2,'square',.1,out);note(hz(n)/2,t+d,i===6?.8:.2,'triangle',.2,out);});},
 up:t=>{['C5','E5','G5','C6','D5','F#5','A5','D6','E5','G#5','B5','E6'].forEach((n,i)=>note(hz(n),t+i*.08,i>10?.9:.16,'square',.09,out));},
 lose:t=>{['G4','F4','E4','C4'].forEach((n,i)=>note(hz(n),t+i*.22,.35,'triangle',.28,out));}};
 document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():isOn()&&ac.resume();});
 return{sfx(k,wait=0){if(!isOn())return;try{S[k](ctx().currentTime+.01+wait);}catch(e){}},
  play(n){if(n!==name){name=n;step=0;next=0;}if(!isOn()){clearInterval(timer);timer=0;return;}try{ctx();if(!timer)timer=setInterval(pump,80);}catch(e){}},
  off(){clearInterval(timer);timer=0;if(ac)ac.suspend();}};
}
