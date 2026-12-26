// 오프라인 저장과 공부 알림
const APP='sprout-app-dc79dfdc',EXT='sprout-ext-1',STATE='sprout-state';
const FILES=['./','index.html','art.js','questions.js','ink.js','sound.js','micro.js','push/key.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Jua&family=IBM+Plex+Sans+KR:wght@500;700&display=swap';
const OUT=[FONT];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
 await(await caches.open(APP)).addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
 const c=await caches.open(EXT);await Promise.allSettled(OUT.map(async u=>{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r);}));})());});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(![APP,EXT,STATE].includes(k)&&k.startsWith('sprout-'))await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const own=new URL(r.url).origin===location.origin;
 if(!own){e.respondWith(caches.open(EXT).then(async c=>{const hit=await c.match(r.url);if(hit)return hit;const n=await fetch(r);if(n.ok&&n.type==='cors')e.waitUntil(c.put(r.url,n.clone()));return n;}));return;}
 e.respondWith((async()=>{const c=await caches.open(APP),net=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n;});net.catch(()=>{});
  const slow=new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),3000));
  try{return await Promise.race([net,slow]);}catch(x){return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./'))||net;}})());});

/* 알림 문구는 기기 안의 기록을 보고 고른다. 서버에는 기록을 보내지 않는다. */
const day=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const one=a=>a[Math.floor(Math.random()*a.length)];
function words(s,now=new Date()){const done=s.lastDay===day(now),h=now.getHours(),left=s.exam?Math.ceil((new Date(s.exam+'T00:00')-now)/864e5):0,y=new Date(now);y.setDate(y.getDate()-1);const yy=day(y),alive=s.lastDay&&s.streak>0;
 if(done)return['오늘 공부 완료!',one([`${s.streak}일 연속이에요. 새싹이가 뿌듯해해요.`,'오늘 할 일은 끝! 푹 쉬어요.','새싹이가 물을 듬뿍 마셨어요.'])];
 if(alive&&s.lastDay<yy)return['새싹이가 시들고 있어요…',`오늘 안 하면 ${s.streak}일 연속 기록이 사라져요. 3문제면 돼요.`];
 if(h<12)return one([['출근길 한 판 어때요?','지금 첫 문제는 황금 문제, 15코인이에요.'],['새싹이가 역에서 기다려요',s.wrong?`어제 놓친 문제 ${s.wrong}개, 오늘 갚아 줄까요?`:'10문제면 두 정거장이에요.'],['석등깨비가 도발했어요','"오늘은 안 오나 보지?"'],...(left>0?[[`필기까지 ${left}일`,'오늘 10문제가 그날의 1점이에요.']]:[])]);
 return one([['혹시… 저 잊으신 거 아니죠?','새싹이가 안전모를 쓰고 기다리고 있어요.'],['야근 모드 3문제','1분이면 오늘 출석이 끝나요.'],['송충대장이 정원을 넘봐요',s.wrong?`틀린 문제 ${s.wrong}개를 갚으면 물러날 거예요.`:'3문제만 풀어서 쫓아내 주세요.'],...(alive?[[`${s.streak}일 연속, 여기서 멈출 거예요?`,'누워서 딱 3문제만요.']]:[])]);}
self.addEventListener('push',e=>e.waitUntil((async()=>{let s={};try{const r=await(await caches.open(STATE)).match('state.json');if(r)s=await r.json();}catch(x){}
 const[t,b]=words(s);await self.registration.showNotification(t,{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'study'});})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const w=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(w[0])return w[0].focus();return self.clients.openWindow('./');})());});
