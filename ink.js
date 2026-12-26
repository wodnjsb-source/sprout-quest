// 손그림 2D 그림판. world.js(3D)와 같은 사용법: mount, act, thumb, go, pins, on, hop, gold, wear
function makeInk(){
const N='#33211a',w=(k=4)=>`stroke="${N}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"`,I=w(4),I2=w(2.4),H='url(#h)';
const seg=(d,k=4,c=N)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`;
const at=(x,y,s,r=0,b='')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`;
// 종이 그림 만들기: 선을 살짝 떨리게, 인물에는 오려 붙인 종이 테두리를
const uri=(vb,body,seed=1,wob=5,cut=0)=>{const[x,y,W,Hh]=vb.split(' ').map(Number);return'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${W*2}" height="${Hh*2}"><defs><pattern id="h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V6" stroke="${N}" stroke-width="2.2" stroke-opacity=".34"/></pattern><filter id="f" filterUnits="userSpaceOnUse" x="${x}" y="${y}" width="${W}" height="${Hh}"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${wob}" xChannelSelector="R" yChannelSelector="G" result="d"/>${cut?`<feMorphology in="d" operator="dilate" radius="${cut}" result="o"/><feColorMatrix in="o" values="0 0 0 0 .99  0 0 0 0 .95  0 0 0 0 .84  0 0 0 3 0" result="o"/>`:''}<feMerge>${cut?'<feMergeNode in="o"/>':''}<feMergeNode in="d"/></feMerge></filter></defs><g filter="url(#f)">${body}</g></svg>`);};
const memo={},img=(key,vb,f,wob,cut)=>memo[key]||(memo[key]=(wob===4?[1]:[1,5]).map(s=>uri(vb,f(),s,wob,cut)));
const fig=(key,vb,f,c='')=>{const u=img(key,vb,f,5,3.2);return`<span class="ik ${c}"><img src="${u[0]}" alt=""><img src="${u[1]}" alt=""></span>`;};
// 표정: 0 보통, 1 맞음, 2 비웃음
const dot=(x,y,r=5)=>E(x,y,r*.82,r*1.15,N)+C(x-r*.2,y-r*.45,r*.28,'#fff');
const eye=(x,y,r,f,s=1)=>f===1?seg(`M${x-r*.8*s} ${y-r*.7}L${x+r*.6*s} ${y}L${x-r*.8*s} ${y+r*.7}`,5):f===2?seg(`M${x-r} ${y+r*.3}Q${x} ${y-r*1.1} ${x+r} ${y+r*.3}`,5):E(x,y,r,r*1.12,'#fffaf0',I)+C(x+(s>0?r*.2:-r*.05),y+r*.15,r*.34,N);
const mouth=(x,y,k,f)=>f===1?E(x,y+k*.2,k*.62,k*.8,'#7a2c2c',I)+E(x,y+k*.62,k*.34,k*.26,'#e08a7a'):f===2?P(`M${x-k*1.25} ${y-k*.35}Q${x} ${y+k*.1} ${x+k*1.25} ${y-k*.35}Q${x+k*.9} ${y+k*1.25} ${x} ${y+k*1.25}Q${x-k*.9} ${y+k*1.25} ${x-k*1.25} ${y-k*.35}Z`,'#7a2c2c',I)+P(`M${x-k*1.05} ${y-k*.2}Q${x} ${y+k*.18} ${x+k*1.05} ${y-k*.2}L${x+k*.9} ${y+k*.22}Q${x} ${y+k*.5} ${x-k*.9} ${y+k*.22}Z`,'#fffaf0',I2):'';
const arm=(d,c,k=11)=>seg(d,k+6)+seg(d,k,c);

const MOB={
1:f=>E(100,188,58,8,'#33211a','fill-opacity=".2"')
 +arm(f===2?'M62 118Q30 104 26 70':f===1?'M62 116Q28 96 40 60':'M62 118Q34 128 34 152','#8f8a7c')+arm(f===2?'M138 118Q168 104 174 70':f===1?'M138 116Q172 96 160 60':'M138 118Q160 112 152 94','#8f8a7c')
 +P('M58 186Q60 168 76 166H124Q140 168 142 186Z','#a39c8a',I)+P('M82 168Q90 150 84 138H116Q110 150 118 168Z','#b8b09b',I)
 +P('M54 138Q50 96 58 84H142Q150 96 146 138Q100 150 54 138Z','#c8bfa6',I)+P('M66 128Q64 102 70 92H130Q136 102 134 128Q100 136 66 128Z','#f5c95c',I2)+P('M124 92Q136 102 134 128Q128 131 120 131Q128 108 124 92Z',H)
 +(f?'':seg('M74 98L92 104M126 98L108 104',5))+eye(84,112,9,f,1)+eye(116,112,9,f,-1)+(f?mouth(100,122,10,f):seg('M92 125Q100 120 108 125',4))
 +P('M20 88Q46 74 64 44Q100 30 136 44Q154 74 180 88Q170 98 158 92Q100 76 42 92Q30 98 20 88Z','#8b9079',I)+P('M136 44Q154 74 180 88Q170 98 158 92Q140 86 124 84Q134 64 120 40Z',H)+seg('M78 42Q70 66 56 82M100 38V78M122 42Q130 66 144 82',2.4)
 +P('M84 38Q82 24 92 20Q88 10 100 4Q112 10 108 20Q118 24 116 38Z','#a39c8a',I)+P('M40 86Q48 74 60 76Q70 66 78 74Q70 84 58 84Q50 92 40 86Z','#7f8f4e',I2)
 +(f===2?'':P(f===1?'M172 20q14 14 0 24q-14 -10 0 -24Z':'M152 80q-9 -14 2 -26q12 12 -2 26Z',f===1?'#8fb8c8':'#e8873c',I2)),
2:f=>E(100,190,50,7,'#33211a','fill-opacity=".2"')+seg('M82 168Q80 180 78 188M118 168Q120 180 124 188',8)+P('M64 190Q70 180 84 184L84 191ZM138 190Q130 180 116 184L116 191Z','#7a3b30',I2)
 +arm(f?'M54 96Q24 84 22 48':'M54 98Q26 106 40 130','#e9d3a0',9)+arm(f?'M146 96Q176 84 180 50':'M146 98Q174 92 178 66','#e9d3a0',9)
 +P('M52 38Q58 100 48 162H152Q142 100 148 38Z','#f1dfb2',I)+P('M128 38H148Q142 100 152 162H130Q138 96 128 38Z',H)
 +P('M42 40Q34 18 54 20H146Q166 18 158 40Q160 46 146 46H54Q40 46 42 40Z','#e2c583',I)+P('M42 164Q34 148 54 150H146Q166 148 158 170Q156 178 146 176H54Q42 178 42 164Z','#e2c583',I)+C(34,33,8,'#a3503c',I)+C(166,33,8,'#a3503c',I)+C(35,164,8,'#a3503c',I)+C(165,164,8,'#a3503c',I)
 +(f?'':P('M60 62Q76 54 92 68L90 74Q74 64 62 70ZM140 62Q124 54 108 68L110 74Q126 64 138 70Z',N))+eye(78,82,11,f,1)+eye(122,82,11,f,-1)+E(100,92,6,9,'#d9b67c',I2)
 +P('M100 104Q84 94 66 106Q56 114 50 106Q56 124 78 118Q92 116 100 110Q108 116 122 118Q144 124 150 106Q144 114 134 106Q116 94 100 104Z','#6a4632',I)+(f?mouth(100,122,11,f):'')
 +(f?'':at(178,56,1,18,R(-8,-26,16,22,'#a3503c','rx="5" '+I)+R(-14,-6,28,10,'#7a3b30','rx="3" '+I)))+`<g transform="rotate(-12 124 138)">${R(112,128,22,20,'none','rx="3" stroke="#b3402f" stroke-width="3"')}${seg('M117 134H129M117 141H129M123 131V145',2.4,'#b3402f')}</g>`,
3:f=>E(100,190,54,7,'#33211a','fill-opacity=".2"')+seg('M72 158L60 188M128 158L142 188',7)+P('M44 191Q48 180 64 184L66 191ZM158 191Q154 180 138 184L136 191Z','#a3503c',I2)
 +arm(f?'M56 118Q24 108 24 72':'M56 120Q28 124 30 148','#5f8f8a',8)+arm(f?'M144 118Q176 108 178 76':'M144 118Q168 108 172 82','#5f8f8a',8)
 +`<path fill-rule="evenodd" d="M98 10Q102 6 106 12L176 156Q178 164 168 164H30Q22 164 26 154ZM100 58L62 138H140Z" fill="#7fb0a8" ${I}/>`+P('M106 12L176 156Q178 164 168 164H140L148 150Q124 90 100 34Z',H)+P('M100 58L62 138H140Z','#f4e6bf',I2)
 +[0,1,2,3,4,5,6,7,8].map(i=>seg(`M${42+i*14} 164V${i%2?157:152}`,2.4)).join('')
 +eye(88,112,10,f,1)+eye(114,112,10,f,-1)+(f?'':C(114,112,16,'none',I2)+seg('M130 116Q136 126 134 138',2)+seg('M78 96L94 100M124 94L110 100',4))+(f?mouth(101,125,7,f):seg('M94 128Q102 124 110 128',4))
 +P('M84 24Q92 2 112 6Q126 10 122 26Q104 20 84 24Z','#a3503c',I)+seg('M106 8Q110 0 116 0',4)
 +(f?'':at(176,66,1,14,P('M-7 22V-20L0 -36L7 -20V22Z','#e3b04b',I)+P('M-7 -20L0 -36L7 -20Z','#f4e2c0',I2)+P('M-3 -28L0 -36L3 -28Z',N)+R(-7,16,14,8,'#c9786a',I2))),
4:f=>E(100,190,56,8,'#33211a','fill-opacity=".2"')+seg('M82 150Q84 170 70 188M118 150Q116 170 132 188M100 154V184',10)+seg('M82 150Q84 170 70 188M118 150Q116 170 132 188M100 154V184',5,'#7f6a3e')
 +arm(f?'M44 104Q14 86 24 46':'M44 106Q14 112 20 146','#6d8048',7)+arm(f?'M156 104Q188 86 176 46':'M156 106Q186 108 182 140','#6d8048',7)
 +P('M58 144Q34 146 36 124Q16 112 30 92Q20 70 44 62Q46 38 72 42Q84 18 106 28Q132 18 140 42Q166 44 160 68Q182 80 170 100Q180 122 158 130Q152 152 128 146Q112 160 96 150Q74 162 58 144Z','#8a9a52',I)
 +P('M140 42Q166 44 160 68Q182 80 170 100Q180 122 158 130Q152 152 128 146Q112 160 96 150Q150 120 140 42Z',H)+[[36,92,-60],[50,58,-30],[104,26,5],[162,66,50],[172,102,80],[42,128,-110],[74,42,-15],[140,40,30]].map(([x,y,a])=>at(x,y,1,a,P('M-6 2Q0 -4 2 -20Q6 -6 7 2Z','#f1e3bd',I2))).join('')
 +(f?'':P('M56 74Q74 66 90 84L86 90Q72 78 58 82ZM144 74Q126 66 110 84L114 90Q128 78 142 82Z',N))+eye(76,96,12,f,1)+eye(124,96,12,f,-1)
 +(f?mouth(100,114,14,f):P('M74 118Q100 108 126 118Q120 138 100 138Q80 138 74 118Z','#6d2b2b',I)+P('M80 116L85 126L91 114L97 125L103 114L109 125L115 114L120 124L122 117Z','#fffaf0',I2))
 +[[56,52,11],[148,60,12],[44,118,9],[150,128,10],[112,40,9]].map(([x,y,r])=>[0,1,2,3,4].map(i=>C(x+Math.cos(i*1.257)*r*.7,y+Math.sin(i*1.257)*r*.7,r*.52,'#c65f6a',I2)).join('')+C(x,y,r*.38,'#f0c85a',I2)).join(''),
5:f=>E(100,190,66,8,'#33211a','fill-opacity=".2"')+P('M58 150H92V186H50Q50 166 58 150ZM108 150H142Q150 166 150 186H108Z','#9b8f80',I)
 +(f===2?P('M34 90Q12 70 18 34L44 36Q42 66 56 84ZM166 90Q188 70 182 34L156 36Q158 66 144 84Z','#a89c8b',I):P('M36 84Q12 104 14 146Q28 158 42 146Q42 116 58 104ZM164 84Q188 104 186 146Q172 158 158 146Q158 116 142 104Z','#a89c8b',I))
 +P('M34 76Q40 60 60 60H140Q160 60 166 76L158 150Q156 160 144 160H56Q44 160 42 150Z','#b9ac99',I)+P('M132 60H140Q160 60 166 76L158 150Q156 160 144 160H124Q146 110 132 60Z',H)
 +P('M42 96L58 102L52 116L62 126M160 130L144 124L148 112','none',I2)+[[60,146],[74,140],[132,146],[142,138],[88,150]].map(([x,y])=>C(x,y,2.6,'#7d7264')).join('')
 +(f?'':P('M58 80L92 92L90 100L56 90ZM142 80L108 92L110 100L144 90Z',N))+eye(78,102,9,f,1)+eye(122,102,9,f,-1)+(f?mouth(100,118,15,f):R(72,118,56,20,'#fffaf0','rx="6" '+I)+seg('M83 118V138M94 118V138M106 118V138M117 118V138M72 128H128',2.4))
 +P('M44 62Q46 14 100 14Q154 14 156 62Z','#e0a93c',I)+P('M126 20Q154 28 156 62H132Q138 40 126 20Z',H)+P('M90 14Q88 40 90 60H110Q112 40 110 14Z','#efc566',I2)+P('M30 62Q100 48 170 62Q174 74 160 72Q100 62 40 72Q26 74 30 62Z','#e0a93c',I),
6:f=>E(108,190,72,8,'#33211a','fill-opacity=".2"')+[[172,160,19],[148,152,23],[120,150,26]].map(([x,y,r],i)=>seg(`M${x-6} ${y+r-2}V188M${x+8} ${y+r-2}V188`,6)+C(x,y,r,i%2?'#a9b356':'#c2c66a',I)+P(`M${x+r*.2} ${y-r*.97}A${r} ${r} 0 0 1 ${x+r*.2} ${y+r*.97}Q${x+r*.75} ${y} ${x+r*.2} ${y-r*.97}Z`,H)+[-.5,0,.5].map(a=>seg(`M${x+Math.sin(a)*r} ${y-Math.cos(a)*r}L${x+Math.sin(a)*(r+11)} ${y-Math.cos(a)*(r+11)}`,2.4)).join('')).join('')
 +arm(f?'M56 142Q26 134 22 100':'M56 142Q34 152 38 170','#a9b356',6)
 +P('M28 100Q24 56 76 54Q130 54 128 106Q126 152 78 154Q34 152 28 100Z','#b7c05c',I)+P('M112 68Q130 82 128 106Q126 152 78 154Q124 128 112 68Z',H)
 +(f?'':P('M42 80Q56 74 70 88L67 94Q54 84 44 88ZM112 80Q98 74 86 88L89 94Q100 84 110 88Z',N))+eye(58,102,13,f,1)+eye(98,102,13,f,-1)+E(40,122,7,4.5,'#d98a62')+E(116,122,7,4.5,'#d98a62')
 +(f?mouth(78,126,14,f):P('M56 124Q78 138 102 122Q98 146 80 146Q62 144 56 124Z','#6d2b2b',I)+P('M64 128L69 138L75 131ZM84 131L90 137L94 126Z','#fffaf0',I2))
 +P('M46 58Q40 34 60 30Q80 20 104 32Q120 38 112 60Q80 46 46 58Z','#8c3d33',I)+P('M44 60Q78 44 114 62Q116 72 108 70Q78 56 50 68Q40 68 44 60Z',N)+C(80,40,7,'#e8b93e',I2)+seg('M56 32Q46 14 34 16M100 30Q106 12 120 14',4)+C(33,16,5,'#b5654a',I2)+C(121,14,5,'#b5654a',I2),
};
const CROWN=(x,y)=>at(x,y,1,-6,P('M-28 12L-34 -18L-15 -4L0 -26L15 -4L34 -18L28 12Q0 18 -28 12Z','#e8b93e',I)+C(0,2,5,'#b3402f',I2)+C(-18,4,3.4,'#5f8f8a',I2)+C(18,4,3.4,'#5f8f8a',I2));
const CY={1:[100,4],2:[100,18],3:[104,8],4:[104,22],5:[100,12],6:[80,24]};
const mobF=(z,b,f)=>()=>MOB[z](f)+(b?CROWN(...CY[z]):'');

// 새싹이: 양파 같은 얼굴에 가는 팔다리. 표정 0 보통 1 아픔 2 공격 3 만세
const HAT={
'':()=>P('M34 62Q34 20 82 18Q130 20 130 62Z','#e8b93e',I)+P('M108 24Q130 34 130 62H114Q120 42 108 24Z',H)+P('M74 18Q70 38 72 60H92Q94 38 90 18Z','#f3d27a',I2)+P('M22 62Q82 46 142 62Q146 73 134 71Q82 60 30 71Q18 73 22 62Z','#e8b93e',I),
straw:()=>P('M46 58Q44 24 82 22Q120 24 118 58Z','#ddb969',I)+P('M45 50Q82 38 119 50V60Q82 48 45 60Z','#b3503c',I2)+P('M8 62Q82 38 156 62Q160 74 144 74Q82 58 20 74Q4 74 8 62Z','#ddb969',I)+seg('M30 66L42 60M60 60L70 55M100 56L108 61M128 62L138 68',2),
cap:()=>P('M36 62Q36 22 82 20Q128 22 128 62Z','#5f8f8a',I)+seg('M82 20V60M58 28Q50 44 52 62M106 28Q114 44 112 62',2)+P('M34 60Q82 48 130 60Q160 70 152 78Q124 66 82 66Q50 66 36 72Z','#3f6d6a',I)+C(82,42,8,'#f3e2b8',I2),
cat:()=>P('M34 70Q28 30 36 8L62 24Q82 18 102 24L128 8Q136 30 130 70Q82 54 34 70Z','#d9914a',I)+P('M40 18L56 28L42 38ZM124 18L108 28L122 38Z','#e8b3a0',I2)+seg('M72 26V42M82 24V46M92 26V42',4),
frog:()=>P('M34 68Q34 26 82 24Q130 26 130 68Q82 52 34 68Z','#8a9a52',I)+C(56,24,15,'#8a9a52',I)+C(108,24,15,'#8a9a52',I)+C(56,23,8,'#fffaf0',I2)+C(108,23,8,'#fffaf0',I2)+C(58,24,3.5,N)+C(106,24,3.5,N)+seg('M62 50Q82 58 102 50',3),
mush:()=>P('M14 62Q18 8 82 6Q146 8 150 62Q82 44 14 62Z','#a3503c',I)+[[46,36,10],[86,22,9],[122,40,11],[74,44,6]].map(a=>C(...a,'#f3e2b8',I2)).join('')+P('M16 62Q82 44 148 62Q82 74 16 62Z','#f3e2b8',I2),
pump:()=>P('M30 66Q22 22 58 22Q82 12 106 22Q142 22 134 66Q82 50 30 66Z','#cf7a35',I)+seg('M58 22Q46 40 50 60M82 18V54M106 22Q118 40 114 60',2.6)+P('M76 18Q74 4 88 0L92 8Q84 10 88 18Z','#6d8048',I2),
ninja:()=>P('M32 72Q30 24 82 22Q134 24 132 72Q82 56 32 72Z','#4b4a72',I)+P('M32 52Q82 36 132 52V64Q82 48 32 64Z','#a3503c',I2)+P('M66 42H98V56Q82 52 66 56Z','#d8d3c4',I2)+P('M132 54Q152 46 158 58L146 60L154 72Q140 72 132 62Z','#a3503c',I2),
pirate:()=>P('M14 62Q30 16 82 12Q134 16 150 62Q134 58 120 60Q82 46 44 60Q30 58 14 62Z','#3b3550',I)+seg('M22 58Q40 24 82 20Q124 24 142 58',2.4,'#e8b93e')+C(82,34,9,'#f3e2b8',I2)+C(79,34,2,N)+C(85,34,2,N)+seg('M70 48L94 42M70 42L94 48',3,'#f3e2b8'),
chef:()=>P('M42 60Q38 44 28 40Q14 22 38 14Q48 -4 70 6Q92 -8 106 8Q134 2 136 24Q142 40 124 44L122 60Q82 48 42 60Z','#fbf4e2',I)+P('M42 46Q82 34 123 46L122 62Q82 50 42 62Z','#fbf4e2',I)+seg('M62 38Q60 28 64 20M96 36Q100 26 96 18',2.4),
wizard:()=>P('M44 60Q64 30 70 -6Q88 -14 104 2Q90 2 94 12Q104 40 122 60Q82 48 44 60Z','#5d4a80',I)+P('M12 62Q82 40 152 62Q154 74 140 74Q82 58 24 74Q8 74 12 62Z','#5d4a80',I)+P('M46 54Q82 42 120 54L122 62Q82 50 44 62Z','#e8b93e',I2)+at(80,28,.8,0,P('M0 -11L3 -3L11 -3L5 3L7 11L0 6L-7 11L-5 3L-11 -3L-3 -3Z','#e8b93e',I2)),
crown:()=>P('M36 66Q38 42 82 40Q126 42 128 66Q82 52 36 66Z','#7a4a2f',I)+P('M42 52L34 10L58 28L82 2L106 28L130 10L122 52Q82 40 42 52Z','#e8b93e',I)+C(82,34,6,'#b3402f',I2)+C(58,40,4,'#5f8f8a',I2)+C(106,40,4,'#5f8f8a',I2),
space:()=>P('M36 62Q40 34 82 32Q124 34 128 62Q82 50 36 62Z','#7a4a2f',I)+C(82,76,66,'#cfe3e0','fill-opacity=".28" '+I)+seg('M38 52Q48 28 70 22',6,'#fffaf0')+C(16,80,9,'#cf7a35',I2)+C(148,80,9,'#cf7a35',I2),
};
let hat='';
const LEAF=()=>P('M82 20Q80 4 84 -8','none',I)+P('M83 -6Q58 4 46 -14Q68 -30 83 -6Z','#8a9a52',I)+P('M84 -8Q96 -34 122 -26Q116 -2 84 -8Z','#a3b364',I)+seg('M56 -13Q70 -13 80 -7M112 -22Q96 -18 88 -9',2);
const LY={straw:4,cap:0,cat:2,frog:4,mush:-14,pump:-18,ninja:2,pirate:-8,chef:-16,wizard:-28,crown:14,space:-6};
const heroF=(h,f)=>()=>E(82,206,42,7,'#33211a','fill-opacity=".2"')
 +(f===2?seg('M74 170L52 202M92 170L118 198',8):seg('M72 172Q70 188 68 202M92 172Q94 188 96 202',8))+P(f===2?'M38 205Q42 194 58 198L58 207ZM132 205Q128 192 112 194L110 206Z':'M52 207Q54 196 74 199L74 208ZM112 207Q110 196 90 199L90 208Z','#6a4632',I)
 +(f===3?arm('M60 134Q34 118 36 88','#cf7a35',8)+C(36,84,8,'#fbf4e2',I2):arm('M60 134Q40 142 42 162','#cf7a35',8)+C(42,164,8,'#fbf4e2',I2))
 +P('M58 124Q54 152 54 176Q82 184 110 176Q110 152 106 124Z','#cf7a35',I)+P('M56 148H108Q110 162 110 176Q82 184 54 176Q54 162 56 148Z','#466a7c',I)+P('M66 126V150M98 126V150','none',w(5))+P('M96 126H106Q110 152 110 176Q100 180 92 180Q104 150 96 126Z',H)
 +P('M28 88Q30 48 82 46Q134 48 136 88Q136 130 82 132Q28 130 28 88Z','#f4d9ae',I)+P('M122 60Q136 72 136 88Q136 130 82 132Q134 112 122 60Z',H)
 +(f===1?eye(62,92,9,1,1)+eye(102,92,9,1,-1)+E(82,112,8,10,'#7a2c2c',I):f===2?seg('M48 78L72 86M116 78L92 86',5)+dot(62,94,6)+dot(102,94,6)+mouth(82,108,9,2):f===3?eye(62,92,9,2)+eye(102,92,9,2)+mouth(82,106,11,2):dot(62,92,6)+dot(102,92,6)+seg('M50 78Q58 73 66 77M98 77Q106 73 114 78',3)+seg('M70 109Q82 119 95 108',4))
 +E(46,107,8,5,'#dd9270')+E(118,107,8,5,'#dd9270')+seg('M82 97Q88 101 82 104',3)
 +at(0,LY[h]||0,1,0,h==='wizard'||h==='crown'||h==='pirate'?'':LEAF())+HAT[h]()
 +(f===2?arm('M106 134Q126 128 134 114','#cf7a35',8)+at(140,106,1,58,PEN()):f===3?arm('M106 134Q132 118 130 88','#cf7a35',8)+at(130,82,1,16,PEN()):arm('M106 134Q126 142 124 156','#cf7a35',8)+at(126,156,1,14,PEN()));
const PEN=()=>P('M-6 14V-44L0 -60L6 -44V14Z','#b3503c',I)+P('M-6 -44L0 -60L6 -44Q0 -40 -6 -44Z','#f3e2b8',I2)+P('M-2.4 -53L0 -60L2.4 -53Z',N)+R(-6,8,12,8,'#d8a9a0',I2)+C(0,0,8,'#fbf4e2',I2);
const HV='-10 -52 184 266';

/* 배경 */
const tr=(x,y,k=1,c='#8a9a52')=>at(x,y,k,0,seg('M0 0Q-5 -20 1 -44',9)+seg('M0 0Q-5 -20 1 -44',4,'#7f6a3e')+P('M-24 -34Q-36 -50 -22 -62Q-20 -84 0 -84Q20 -86 24 -64Q38 -52 26 -36Q8 -26 -24 -34Z',c,I)+P('M10 -82Q24 -80 24 -64Q38 -52 26 -36Q14 -30 4 -31Q22 -52 10 -82Z',H));
const cyp=(x,y,k=1,c='#5f7a52')=>at(x,y,k,0,seg('M0 0V-14',6)+P('M0 -96Q24 -40 14 -10Q0 -4 -14 -10Q-22 -44 0 -96Z',c,I)+P('M2 -92Q24 -40 14 -10Q8 -7 2 -7Q14 -50 2 -92Z',H));
const cl=(x,y,k=1,c='#fbf0d2')=>at(x,y,k,0,P('M-44 10Q-60 -4 -40 -14Q-34 -34 -10 -26Q8 -44 28 -24Q52 -26 48 -6Q58 10 38 12Z',c,I2)+seg('M-22 -2Q-10 -14 4 -4',2));
const house=(x,y,k,wc,rc,t=0)=>at(x,y,k,t,P('M-26 0L-30 -54H28L26 0Z',wc,I)+P('M12 -54H28L26 0H14Z',H)+P('M-38 -50Q-10 -74 -4 -104Q6 -72 38 -52Q0 -44 -38 -50Z',rc,I)+R(-19,-42,14,16,'#f5c95c',I2)+seg('M-12 -42V-26M-19 -34H-5',1.8)+P('M4 0V-24Q12 -34 20 -24V0Z','#6a4632',I2));
const gr=(y,c,W=400,b=240)=>P(`M-10 ${y}Q${W*.25} ${y-14} ${W*.55} ${y+2}T${W+10} ${y-6}V${b+10}H-10Z`,c,I)+[...Array(16)].map((_,i)=>seg(`M${(i*67)%W} ${y+16+(i*29)%(b-y-14)}q3 -8 5 0q4 -9 6 1`,1.8)).join('');
const PALS={day:['#b9d3cc','#f4e6bf','#9aa85e'],eve:['#c98a72','#f3cf95','#8b8f55'],night:['#4b4a72','#8e7f9c','#5f7358']};
const tod=()=>{const h=new Date().getHours();return h>=19||h<6?'night':h>=17?'eve':'day';};
const sky=(a,b,W,Hh)=>`<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".75" stop-color="${b}"/></linearGradient></defs>`+R(-10,-10,W+20,Hh+20,'url(#g)');
const lum=(t,x,y)=>t==='night'?C(x,y,26,'#f3e2b8',I)+C(x-8,y-6,5,'#dcc692')+C(x+9,y+7,4,'#dcc692')+[...Array(14)].map((_,i)=>at((i*83)%380,10+(i*37)%95,.3+(i%3)*.16,i*20,P('M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z','#f3e2b8'))).join(''):C(x,y,24,t==='eve'?'#d9784f':'#eec25a',I)+[...Array(10)].map((_,i)=>seg(`M${x+Math.cos(i*.628)*32} ${y+Math.sin(i*.628)*32}L${x+Math.cos(i*.628)*42} ${y+Math.sin(i*.628)*42}`,3)).join('');
const DK=k=>DECO[k][2]().replaceAll(K,N).replaceAll('#ee4b86','#c65f6a').replaceAll('#5cb8e6','#8fb8c8').replaceAll('#4fae62','#8a9a52').replaceAll('#2f8a52','#5f7a52').replaceAll('#ffd93b','#e8b93e').replaceAll('#c65b45','#a3503c');
// 내 정원: 360x350
const homeBg=(deco,t)=>()=>{const[a,b,g]=PALS[t],on=deco.filter(k=>DECO[k]).sort((x,y)=>SLOT[x][1]-SLOT[y][1]);return sky(a,b,360,350)+lum(t,300,110)+cl(76,112,.8,t==='night'?'#8e8aa8':'#fbf0d2')+cl(210,86,.55,t==='night'?'#8e8aa8':'#fbf0d2')
 +P('M-10 196Q50 150 110 176T230 168T370 150V260H-10Z',t==='night'?'#56637a':'#a9b98a',I2)+house(60,190,.62,'#ead3a2','#a3503c',-5)+house(98,186,.8,'#e3c492','#5f8f8a',3)+house(134,186,.58,'#ead3a2','#8c5a3c',-3)+cyp(168,190,.6)+cyp(186,186,.45)+house(222,180,.5,'#ead3a2','#a3503c',5)+tr(270,186,.7)+cyp(322,182,.75)
 +gr(202,g,360,350)+P('M150 206Q186 236 150 262Q110 300 128 360H226Q200 300 214 266Q226 232 178 204Z','#e8d3a0',I2)
 +[...Array(9)].map((_,i)=>P(`M${i*42-6} 214V190L${i*42} 183L${i*42+6} 190V214Z`,'#f3e2b8',I2)).filter((_,i)=>i!==4).join('')+seg('M-10 201H146M190 201H370',3)
 +on.map(k=>{const[x,y]=SLOT[k];return at(x,y+18,k==='pavilion'?1:1.12,0,E(0,0,24,4,N,'fill-opacity=".16"')+DK(k));}).join('');};
// 첫 화면: 세로로 긴 마을
const titleBg=t=>()=>{const[a,b,g]=PALS[t];return sky(a,b,390,780)+lum(t,322,250)+cl(70,300,1,t==='night'?'#8e8aa8':'#fbf0d2')+cl(300,340,.8,t==='night'?'#8e8aa8':'#fbf0d2')
 +P('M-10 500Q90 380 200 410T400 440V800H-10Z',t==='night'?'#56637a':'#a9b98a',I)+[[60,470,1,'#ead3a2','#a3503c',-7],[122,434,1.25,'#e3c492','#5f8f8a',4],[186,420,1.05,'#ead3a2','#8c5a3c',-3],[250,424,1.3,'#e8cf9e','#a3503c',5],[318,448,1.05,'#e3c492','#5d4a80',-5]].map(a=>house(...a)).join('')+cyp(24,500,1.2)+cyp(364,480,1.3)+tr(90,506,.9)+tr(290,496,.8,'#a3b364')
 +gr(520,g,390,780)+P('M160 520Q230 570 170 620Q90 690 110 800H290Q300 690 246 622Q214 570 200 520Z','#e8d3a0',I)
 +tr(26,640,1.7,'#7f8f4e')+tr(372,650,1.8)+[[60,720],[330,730],[352,700],[36,752]].map(([x,y],i)=>at(x,y,1.5,0,DK('flower'))).join('');};
/* 모험 지도: 낡은 종이 지도. 화면 크기에 맞춰 그린다 */
const ND=[null,[.27,.81],[.73,.7],[.28,.56],[.73,.43],[.28,.29],[.72,.16]],TINT=['','#b9a3c4','#a9c2c4','#8fa9b8','#d8a9a0','#dcb88a','#c8cc88'];
const mapBg=(W,Hh,done)=>()=>{const n=i=>[ND[i][0]*W,ND[i][1]*Hh],k=Math.min(1,Hh/520);
 let o=R(-10,-10,W+20,Hh+20,'#8fb3ae')+[...Array(26)].map((_,i)=>seg(`M${(i*97)%W} ${(i*61)%Hh}q7 -7 14 0t14 0`,2,'#5f8f8a')).join('')+P(`M${W*.12} ${Hh*.06}Q${W*.5} ${-Hh*.02} ${W*.9} ${Hh*.05}Q${W*1.02} ${Hh*.3} ${W*.93} ${Hh*.5}Q${W*1.02} ${Hh*.75} ${W*.88} ${Hh*.93}Q${W*.5} ${Hh*1.02} ${W*.12} ${Hh*.95}Q${-W*.03} ${Hh*.7} ${W*.07} ${Hh*.48}Q${-W*.02} ${Hh*.25} ${W*.12} ${Hh*.06}Z`,'#e9d5a1',w(5));
 for(let i=1;i<6;i++){const[a,b]=n(i),[c,d]=n(i+1),m=(a+c)/2;o+=`<path d="M${a} ${b}C${m} ${b} ${m} ${d} ${c} ${d}" fill="none" stroke="#a3503c" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 13"/>`;}
 for(let i=1;i<7;i++){const[x,y]=n(i);o+=E(x,y+4,W*.15,W*.075,TINT[i],I)+E(x,y+1,W*.115,W*.052,'#f7ebc8',I2);if(done[i-1])o+=at(x+W*.15,y-2,k,6,seg('M0 0V-46',5)+P('M1 -46Q16 -54 32 -44L28 -26Q14 -34 1 -26Z','#b3402f',I2));}
 const q=(f,x,y,s,...a)=>f(x*W,y*Hh,s*k,...a);
 o+=q(cyp,.56,.88,.42)+q(cyp,.62,.9,.34)+at(.1*W,.76*Hh,k*.8,0,DK('lantern'))+q(house,.5,.7,.4,'#ead3a2','#a3503c',-5)+q(house,.93,.66,.36,'#ead3a2','#5f8f8a',5)+at(.52*W,.53*Hh,k*.8,-14,PEN())+at(.09*W,.5*Hh,k*.6,20,PEN())+q(tr,.91,.42,.4)+q(tr,.52,.39,.36,'#a3b364')+q(tr,.56,.35,.3)
  +at(.52*W,.24*Hh,k,0,R(-20,-14,40,14,'#b5654a',I2)+seg('M-20 -7H20M-6 -14V-7M6 -7V0',1.8)+R(-14,-27,30,13,'#c98662',I2))+at(.08*W,.24*Hh,k*.8,0,P('M-9 0L0 -30L9 0Z','#cf7a35',I2)+seg('M-6 -11H6',4,'#fbf4e2'))+q(tr,.92,.1,.38)+q(cyp,.5,.1,.36)+q(tr,.42,.09,.3,'#a3b364')
  +at(.13*W,.13*Hh,k*.8,0,C(0,0,27,'#f7ebc8',I2)+P('M0 -24L6 0L0 24L-6 0Z','#b3402f',I2)+P('M-24 0L0 -5L24 0L0 5Z','#e8b93e',I2));
 return o;};
const endBg=(win,z)=>()=>win?R(-10,-10,380,260,'#eec25a')+[...Array(14)].map((_,i)=>P(`M180 150L${180+Math.cos(i*.4488)*400} ${150+Math.sin(i*.4488)*400}L${180+Math.cos(i*.4488+.2244)*400} ${150+Math.sin(i*.4488+.2244)*400}Z`,'#f7dd96')).join('')+P('M70 232Q74 208 100 206H260Q286 208 290 232Q180 250 70 232Z','#f7ebc8',I)+P('M40 262Q44 236 76 234Q180 250 284 234Q316 236 320 262Z','#a3503c',I):(BG[z]||BG[4])();
const pav=(x,y,k)=>at(x,y,k,0,R(-52,-10,104,12,'#a39c8a',I)+[-42,-16,12,38].map(a=>R(a,-52,7,42,'#a3503c',I2)).join('')+P('M-76 -46Q-46 -58 -34 -92H34Q46 -58 76 -46Q60 -40 0 -46Q-60 -40 -76 -46Z','#5f6b62',I)+P('M12 -92H34Q46 -58 76 -46Q60 -40 30 -44Q34 -70 12 -92Z',H)+R(-38,-98,76,8,'#4d574f','rx="4" '+I2)+[-24,-8,8,24].map(a=>seg(`M${a*.9} -90Q${a*1.2} -66 ${a*1.9} -47`,1.8)).join(''));
const stones=(y,c='#b8b09b')=>[...Array(12)].map((_,i)=>P(`M${i*36-10} ${y}l4 -17q14 -6 27 0l4 17Z`,i%3?c:'#c9bfa6',I2)).join('');
const BG={
1:()=>sky('#7d5f7e','#efb489',400,240)+lum('eve',306,60)+cl(90,46,.7,'#d9a79a')+P('M-10 150Q60 90 130 134T270 120T410 140V200H-10Z','#8d7486',I2)+pav(120,164,.95)+pav(300,160,.6)+cyp(212,164,.8,'#55684f')+cyp(238,166,.6,'#55684f')+cyp(20,168,1,'#55684f')+tr(380,172,1.05,'#7f8f4e')+stones(172)+gr(172,'#8b8a56')+E(200,206,190,24,'#d9bd84',I2),
2:()=>sky('#b9d3cc','#f4e6bf',400,240)+cl(60,42,.8)+cl(300,34,.9)+P('M-10 160Q90 80 200 104T410 120V200H-10Z','#a9b98a',I)+house(52,152,.8,'#ead3a2','#a3503c',-7)+house(104,130,1,'#e3c492','#5f8f8a',4)+house(152,122,.75,'#ead3a2','#8c5a3c',-4)+house(204,122,1.1,'#e8cf9e','#a3503c',5)+house(258,122,.8,'#ead3a2','#5d4a80',-5)+house(306,134,1,'#e3c492','#5f8f8a',6)+house(358,150,.85,'#ead3a2','#a3503c',-4)+gr(166,'#9aa85e')+P('M184 166Q230 186 170 206Q120 222 130 246H276Q270 216 240 202Q214 184 208 166Z','#e8d3a0',I2)+at(24,196,1,-4,seg('M0 0V-46',7)+P('M-20 -46H16L26 -38L16 -30H-20Z','#e0b768',I2)+P('M20 -27H-12L-22 -20L-12 -12H20Z','#e8cf9e',I2))+tr(386,190,.8),
3:()=>R(-10,-10,420,260,'#6d8c8f')+[...Array(11)].map((_,i)=>seg(`M${i*40} 0V170M0 ${i*20}H400`,1,'#a9c2c4')).join('')+at(110,30,1,-3,R(-50,-14,100,86,'#f3e2b8',I)+seg('M-36 54H36M-26 54V20L0 2L26 20V54M-8 54V34H8V54',2.4)+C(-44,-9,3,'#a3503c',I2)+C(44,-9,3,'#a3503c',I2))
 +[[14,92,20,'#a3503c',-3],[36,84,18,'#5f8f8a',2],[56,100,22,'#d9a94f',0]].map(([x,h,b,c,r])=>`<g transform="rotate(${r} ${x} 170)">${R(x-6,170-h,b,h,c,I)+R(x-6,170-h+12,b,8,'#f3e2b8',I2)}</g>`).join('')+at(206,170,1,0,R(-19,-44,38,44,'#a9764c','rx="4" '+I)+[[-10,-14,'#b3503c'],[0,3,'#e3b04b'],[10,16,'#5f8f8a']].map(([a,r,c])=>`<g transform="translate(${a} -44) rotate(${r})">${P('M-4 0V-26L0 -38L4 -26V0Z',c,I2)}</g>`).join('')+R(-19,-44,38,30,'#a9764c','rx="4" '+I))
 +P('M330 60L300 146H372Z','#fbe8ae','opacity=".55"')+at(366,170,1,0,R(-26,-10,52,10,'#a3503c','rx="5" '+I)+seg('M0 -10L18 -66L-26 -108',6)+P('M-52 -104Q-40 -132 -14 -122L-8 -96Q-30 -92 -52 -104Z','#a3503c',I))+gr(170,'#c89a5e')+P('M70 186L330 182L372 232L34 236Z','#f3e2b8',I2)+[...Array(12)].map((_,i)=>seg(`M${92+i*19} 185v${i%4?5:10}`,1.8)).join(''),
4:()=>sky('#a9c4b0','#f0e3b4',400,240)+P('M-10 156Q100 96 210 130T410 124V200H-10Z','#93a878',I2)+at(206,164,1,0,P('M-66 0V-44Q-60 -92 0 -98Q60 -92 66 -44V0Z','#cfe3d6',I)+seg('M-33 0V-84M0 0V-98M33 0V-84M-66 -44H66M-62 -66H62',2)+P('M-46 0Q-52 -26 -40 -34Q-28 -22 -32 0ZM20 0Q14 -30 30 -40Q46 -26 40 0Z','#7f8f4e',I2)+P('M-10 0V-30Q0 -38 10 -30V0Z','#a3503c',I2))
 +[[34,186,1.35,1],[362,186,1.4,-1]].map(([x,y,k,d])=>`<g transform="translate(${x} ${y}) scale(${k*d} ${k})">${P('M-16 0Q-6 -30 -14 -58Q-16 -76 -30 -86L-22 -90Q-10 -82 -4 -72Q4 -92 22 -96L26 -90Q10 -82 6 -58Q2 -26 18 0Z','#8c6f4a',I)+P('M-52 -84Q-56 -108 -32 -112Q-20 -136 4 -124Q32 -130 40 -106Q54 -92 38 -80Q16 -72 0 -82Q-28 -70 -52 -84Z','#6d8048',I)+P('M20 -124Q38 -118 40 -106Q54 -92 38 -80Q24 -76 14 -78Q34 -100 20 -124Z',H)+seg('M-6 -40Q0 -34 -4 -26',2)}</g>`).join('')+cyp(92,166,.8)+cyp(318,166,.7)+gr(168,'#8a9a52')+E(200,208,180,22,'#cdbb78',I2)+[[90,186],[300,184],[330,212]].map(([x,y])=>at(x,y,.9,0,DK('flower'))).join(''),
5:()=>sky('#c9b48e','#f6e3b2',400,240)+cl(210,38,.8)+P('M-10 160Q120 120 220 138T410 130V200H-10Z','#c7a873',I2)+at(310,170,1,0,P('M-9 0L-6 -128H6L9 0Z','#e0a93c',I)+seg('M-8 -14L7 -34L-7 -54L6 -74L-6 -94L6 -114',2)+P('M-118 -132H60V-120H-118Z','#e0a93c',I)+seg('M-118 -120L0 -152L60 -120',2.4)+R(-14,-134,28,20,'#a3503c',I)+R(40,-120,22,20,'#8f8a7c',I)+seg('M-96 -120V-84',2.4)+P('M-114 -84H-78L-82 -66H-110Z','#b5654a',I2))
 +[0,1,2,3,4].flatMap(r=>[0,1,2,3,4,5].filter(c=>c<6-r*(r>2?1.4:.4)).map(c=>R(8+c*25+(r%2)*9,152-r*15,25,15,(r+c)%3?'#b5654a':'#c98662',I2))).join('')+seg('M12 170V58M70 170V58M128 170V58',7)+seg('M12 170V58M70 170V58M128 170V58',3,'#d9a94f')+R(-4,92,148,8,'#c89a5e',I2)+seg('M12 92L70 170M128 92L70 170',2)+gr(168,'#c8a468')+[[372,178],[24,212]].map(([x,y])=>at(x,y,1,0,P('M-18 4H18L14 -2H-14ZM-12 -2L0 -42L12 -2Z','#cf7a35',I2)+seg('M-7 -18H7',5,'#fbf4e2'))).join(''),
6:()=>sky('#a9c9b4','#f6e6ae',400,240)+lum('day',210,48)+P('M-10 158Q100 110 200 134T410 126V200H-10Z','#a9b970',I2)+house(330,168,1.25,'#d9b98a','#a3503c',3)+at(276,170,1,0,P('M-36 0Q-38 -46 0 -54Q38 -46 36 0Z','#e0b95c',I)+seg('M-22 -6Q-18 -30 -8 -40M0 -4V-34M20 -8Q18 -28 8 -40',2))+at(90,176,1,-4,seg('M0 0V-84M-36 -62H36',7)+seg('M0 0V-84M-36 -62H36',3,'#a9764c')+P('M-30 -70H30L24 -54H16L20 -22H-20L-16 -54H-24Z','#5f8f8a',I)+R(-14,-42,12,12,'#d9a94f',I2)+C(0,-84,16,'#ecd9a6',I)+dot(-5,-85,2.6)+dot(6,-85,2.6)+seg('M-6 -77Q0 -73 7 -77',2)+P('M-26 -92Q-12 -98 -10 -118H12Q12 -98 28 -92Q0 -84 -26 -92Z','#8c5a3c',I))+tr(22,172,.95)+gr(168,'#9aa85e')+[...Array(11)].map((_,i)=>P(`M${i*39-4} 186V160l6 -7l6 7V186Z`,'#f3e2b8',I2)).filter((_,i)=>i<2||i>7).join('')+E(200,210,170,20,'#c9b878',I2)};


/* 화면에 올리기 */
const css=document.createElement('style');css.textContent=`.gl{overflow:hidden;touch-action:manipulation}.gl>.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}.ik{position:absolute;inset:0;display:block;transform-origin:50% 96%}.ik img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
.ik img{animation:boil .62s steps(1) infinite}.ik img+img{animation-delay:-.31s}@keyframes boil{0%{opacity:1}50%,100%{opacity:0}}
.ac{position:absolute;bottom:3%;transform-origin:50% 96%}.ac>.ik{inset:0;visibility:hidden}.ac[data-f="0"]>.f0,.ac[data-f="1"]>.f1,.ac[data-f="2"]>.f2,.ac[data-f="3"]>.f3{visibility:visible}.ac .bob{position:absolute;inset:0;transform-origin:50% 96%;animation:bob 1.7s ease-in-out infinite}.ac .bob .ik{inset:0;visibility:hidden}.ac[data-f="0"] .f0,.ac[data-f="1"] .f1,.ac[data-f="2"] .f2,.ac[data-f="3"] .f3{visibility:visible}@keyframes bob{50%{transform:scale(1.035,.95)}}
.ac.hop{animation:ihop .6s}@keyframes ihop{20%{transform:scale(1.15,.8)}55%{transform:translateY(-26%) scale(.92,1.1) rotate(-6deg)}85%{transform:scale(1.12,.86)}}
.ac.in1{animation:in1 .55s .1s cubic-bezier(.3,1.5,.5,1) both}.ac.in2{animation:in2 .6s .35s cubic-bezier(.3,1.6,.5,1) both}@keyframes in1{from{transform:translateX(-160%)}}@keyframes in2{from{transform:translateY(-170%) rotate(18deg)}}
.ac.hit1{animation:ih1 .85s}@keyframes ih1{16%{transform:translateX(-12%) scale(1.1,.88)}40%,56%{transform:translateX(92%) scale(1.12,.94) rotate(10deg)}}
.ac.hurt{animation:ihu .75s .36s}@keyframes ihu{12%{transform:translateX(16%) scale(.62,1.3) rotate(12deg)}35%{transform:scale(1.35,.6)}55%{transform:scale(.88,1.14)}75%{transform:scale(1.07,.94)}}
.ac.ko{animation:iko .95s .36s cubic-bezier(.3,.1,.7,.5) forwards}@keyframes iko{12%{transform:translateX(12%) scale(.6,1.3)}100%{transform:translate(120%,-230%) rotate(900deg) scale(.25)}}
.ac.atk{animation:iat .8s}@keyframes iat{20%{transform:translateX(12%) scale(1.16,.84)}36%,52%{transform:translateX(-86%) scale(1.25) rotate(-9deg)}}
.ac.ouch{animation:iou .7s .27s}@keyframes iou{15%{transform:translateX(-22%) rotate(-20deg) scale(.84,1.12)}40%{transform:translateX(-10%) scale(1.3,.62)}70%{transform:scale(.93,1.08)}}
.bam{position:absolute;pointer-events:none;animation:ibam .5s both}@keyframes ibam{0%{transform:scale(.1) rotate(-40deg)}35%{transform:scale(1.15)}75%{transform:scale(1);opacity:1}100%{transform:scale(1.2);opacity:0}}
.spd{position:absolute;inset:0;pointer-events:none;background:repeating-conic-gradient(from 0deg at 72% 60%,#33211ad0 0 1.6deg,#0000 1.6deg 9deg);-webkit-mask:radial-gradient(circle at 72% 60%,#0000 34%,#000 62%);mask:radial-gradient(circle at 72% 60%,#0000 34%,#000 62%);animation:ispd .42s steps(3) both}@keyframes ispd{from{transform:scale(1.4)}to{transform:scale(1.05);opacity:.5}}
.halo{position:absolute;right:-14%;bottom:-32%;width:78%;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#f7dd96 0 12deg,#f7dd9600 12deg 24deg);-webkit-mask:radial-gradient(#000 30%,#0000 68%);mask:radial-gradient(#000 30%,#0000 68%);animation:ihal 14s linear infinite}@keyframes ihal{to{transform:rotate(1turn)}}
.cf{position:absolute;top:-8%;width:9px;height:14px;animation:icf 2.6s linear infinite}@keyframes icf{to{transform:translateY(330px) rotate(700deg)}}
.tok{position:absolute;transform:translate(-50%,-100%)}.tok .bob{position:absolute;inset:0}.walk{position:absolute;transform:translate(-50%,-100%);z-index:1}
@media(prefers-reduced-motion:reduce){.ik img+img{display:none}}`;document.head.append(css);
let host=null,mode='',key='',O={},el={},on={},walkAt=1,mv=null,tm=[];
const later=(f,ms)=>tm.push(setTimeout(f,ms));
const bgImg=(k,vb,f)=>`<img class="bg" src="${img('bg'+k,vb,f,4)[0]}" alt="">`;
const heroFig=fs=>fs.map(f=>fig('h'+hat+f,HV,heroF(hat,f),'f'+f)).join(''),mobFig=(z,b,fs)=>fs.map(f=>fig('m'+z+(b?'b':'')+f,'-4 -24 208 222',mobF(z,b,f),'f'+f)).join('');
const actor=(id,st,figs,f=0,c='')=>`<div class="ac ${c}" id="${id}" data-f="${f}" style="${st}"><div class="bob">${figs}</div></div>`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function mount(h,m,o){const k=JSON.stringify([m,o,hat,tod()]),same=k===key&&host&&(m==='battle');tm.forEach(clearTimeout);tm=[];host=h;mode=m;O=o;key=k;let s='';
 const A='aspect-ratio:184/266;';
 if(m==='battle')s=bgImg(o.zone,'0 0 400 240',BG[o.zone])+actor('ih',A+'left:7%;height:78%',heroFig([0,1,2]),0,same?'':'in1')+actor('im',`aspect-ratio:208/222;right:5%;height:${o.boss?88:78}%`,mobFig(o.zone,o.boss,[0,1,2]),0,same?'':'in2');
 else if(m==='home')s=o.title?bgImg('t'+tod(),'0 0 390 780',titleBg(tod()))+actor('ih',A+'left:50%;margin-left:-104px;width:208px;bottom:17%',heroFig([0,3])):bgImg('h'+tod()+o.deco.join(),'0 0 360 350',homeBg(o.deco,tod()))+actor('ih',A+'left:31%;height:42%;bottom:27%',heroFig([0,3]));
 else if(m==='end')s=bgImg('e'+(o.win?'w':o.zone),o.win?'0 0 360 260':'0 0 400 240',endBg(o.win,o.zone))+(o.win?actor('ih',A+'left:50%;margin-left:-68px;height:73%;bottom:12%',heroFig([3]),3)+(calm?'':[...Array(22)].map((_,i)=>`<i class="cf" style="left:${(i*37)%100}%;background:${['#b3402f','#5f8f8a','#fbf4e2','#7f8f4e'][i%4]};animation-delay:${-(i*.37)%2.6}s"></i>`).join('')):actor('im','aspect-ratio:208/222;right:12%;height:80%',mobFig(o.zone,o.boss,[2]),2)+actor('ih',A+'left:9%;height:58%;transform:rotate(-14deg)',heroFig([1]),1));
 else{const W=h.clientWidth||360,Q=h.clientHeight||380,z=Math.min(W*.27,Q*.19);for(const x in memo)if(x.startsWith('bgm'))delete memo[x];s=bgImg('m'+[W,Q,o.done],`0 0 ${W} ${Q}`,mapBg(W,Q,o.done))+ND.slice(1).map(([x,y],i)=>`<div class="tok" data-f="0" style="left:${x*W+z*.16}px;top:${y*Q+z*.1}px;width:${z}px;height:${z}px"><div class="bob" style="animation:bob ${1.5+i*.13}s infinite">${fig('m'+(i+1)+'0','-4 -24 208 222',mobF(i+1,false,0))}</div></div>`).join('')+`<div class="walk ac" id="iw" data-f="0" style="bottom:auto;width:${z*.66}px;height:${z*.95}px"><div class="bob">${heroFig([0])}</div></div>`;}
 h.innerHTML=s;if(m==='battle'&&halo)gold(true);if(m==='map')place(walkAt);}
function place(i){const e=host.querySelector('#iw');if(!e)return;const[x,y]=ND[i];e.style.left=x*host.clientWidth-host.clientWidth*.115+'px';e.style.top=y*host.clientHeight+host.clientHeight*.022+'px';}
function go(i,now){if(mode!=='map')return;const e=host.querySelector('#iw');if(!e)return;if(mv)clearInterval(mv);mv=null;if(now||calm){walkAt=i;e.style.transition='none';place(i);return;}e.style.transition='left .3s linear,top .3s linear';const st=()=>{if(walkAt===i||mode!=='map'||!host.isConnected){clearInterval(mv);mv=null;return;}walkAt+=Math.sign(i-walkAt);place(walkAt);};place(walkAt);st();mv=setInterval(st,300);}
const pins=()=>ND.slice(1).map(([x,y])=>[x*host.clientWidth,y*host.clientHeight+Math.min(15,host.clientHeight*.03)]);
const cls=(e,c)=>{if(!e)return;e.classList.remove('in1','in2','hop','hit1','hurt','ko','atk','ouch');void e.offsetWidth;if(c)e.classList.add(c);};
function bam(side,big,c){const u=img('bam'+c,'0 0 200 200',()=>P('M100 10L120 58L166 26L150 76L194 88L152 112L180 158L128 144L116 192L94 146L50 180L58 130L8 128L50 100L14 58L68 62L70 16L94 56Z',c,w(6))+P('M100 52L112 80L140 66L130 92L154 100L128 112L142 138L114 128L104 152L92 126L66 138L74 112L48 104L74 92L62 68L90 80Z','#fffaf0',I2)),i=new Image();i.className='bam';i.src=u[0];i.alt='';i.style.cssText=side+`;bottom:20%;height:${big?92:66}%`;host.append(i);setTimeout(()=>i.remove(),520);}
function act(ok,crit,ko){if(mode!=='battle'||calm||!host)return;const h=host.querySelector('#ih'),m=host.querySelector('#im'),here=host;if(!h||!m)return;if(ok){h.dataset.f=2;cls(h,'hit1');cls(m,ko?'ko':'hurt');later(()=>{if(host!==here)return;m.dataset.f=1;bam('right:12%',crit||ko,'#e8b93e');if(crit||ko){const s=document.createElement('i');s.className='spd';host.append(s);setTimeout(()=>s.remove(),430);}},350);later(()=>{h.dataset.f=0;cls(h);if(!ko){m.dataset.f=0;cls(m);}else m.style.visibility='hidden';},1250);}
 else{m.dataset.f=2;cls(m,'atk');cls(h,'ouch');later(()=>{if(host!==here)return;h.dataset.f=1;bam('left:10%',false,'#d9784f');},270);later(()=>{h.dataset.f=0;cls(h);cls(m);},1350);}}
let halo=false;function gold(v){halo=!!v;if(!host||mode!=='battle')return;const e=host.querySelector('.halo');if(e)e.remove();if(v){const d=document.createElement('div');d.className='halo';host.querySelector('.bg').after(d);}}
const hop=()=>{const h=host&&host.querySelector('#ih');if(!h||calm)return;cls(h,'hop');h.dataset.f=3;later(()=>{h.dataset.f=0;cls(h);},700);};
document.addEventListener('click',e=>{if(!host||!host.contains(e.target))return;if(mode==='home'&&!O.title){hop();on.tap&&on.tap();}else if(mode==='map'){const b=host.getBoundingClientRect(),d=pins().map(([x,y])=>Math.hypot(x-e.clientX+b.left,y-24-e.clientY+b.top)),i=d.indexOf(Math.min(...d));if(d[i]<70&&on.pin)on.pin(i+1);}});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(mode==='map'&&host&&host.isConnected){mount(host,'map',O);on.size&&on.size();}},120);});
const thumb=(kind,k,b)=>kind==='mob'?img('t'+k+(b?'b':''),b?'-4 -30 208 226':'-4 -4 208 208',mobF(k,b,0))[0]:kind==='hat'?img('th'+k,k==='wizard'?'-14 -40 192 180':'-10 -48 184 184',()=>`<svg x="-20" y="-60" width="204" height="194" viewBox="-20 -60 204 194">${heroF(k,0)()}</svg>`)[0]:img('td'+k,'-52 -90 104 100',()=>DK(k),3)[0];
return{gold,wear(k){hat=k||'';key='';},mount,act,thumb,go,pins,on,hop};
}
