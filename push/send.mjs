// 정해진 시간에 GitHub Actions가 실행한다. 내용 없는 신호만 보내고, 문구는 휴대폰이 고른다.
import crypto from 'node:crypto';
import {readFileSync} from 'node:fs';
const need=n=>{const v=(process.env[n]||'').trim();if(!v){console.log(n+' 값이 아직 등록되지 않아 건너뛰어요.');process.exit(0);}return v;};
const d=need('VAPID_PRIVATE'),sub=JSON.parse(need('PUSH_SUBSCRIPTION')),pub=/'([\w-]+)'/.exec(readFileSync(new URL('key.js',import.meta.url),'utf8'))[1];
const raw=Buffer.from(pub,'base64url'),key=crypto.createPrivateKey({format:'jwk',key:{kty:'EC',crv:'P-256',d,x:raw.subarray(1,33).toString('base64url'),y:raw.subarray(33).toString('base64url')}});
const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const head=b({typ:'JWT',alg:'ES256'})+'.'+b({aud:new URL(sub.endpoint).origin,exp:Math.floor(Date.now()/1000)+43200,sub:process.env.SITE||'https://github.com'});
const jwt=head+'.'+crypto.sign('sha256',Buffer.from(head),{key,dsaEncoding:'ieee-p1363'}).toString('base64url');
if(process.env.DRY){console.log('서명 확인',crypto.verify('sha256',Buffer.from(head),{key:crypto.createPublicKey(key),dsaEncoding:'ieee-p1363'},Buffer.from(jwt.split('.')[2],'base64url')));process.exit(0);}
const r=await fetch(sub.endpoint,{method:'POST',headers:{TTL:'7200',Urgency:'normal',Authorization:`vapid t=${jwt}, k=${pub}`}});
console.log('알림 보내기',r.status);if(!r.ok){console.log(r.status===404||r.status===410?'알림 등록이 만료됐어요. 앱에서 다시 켜고 코드를 새로 등록해 주세요.':await r.text());process.exit(1);}
