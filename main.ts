// Pawang Hujan — Rain Shaman Flight (make.fun Best Flight Game)
document.body.style.cssText='margin:0;height:100vh;background:#0b2a4a;font-family:system-ui,sans-serif;overflow:hidden';
document.body.innerHTML=`<div id="wrap" style="max-width:480px;margin:0 auto;height:100%;position:relative">
<canvas id="c" width="480" height="800" style="width:100%;height:100%;display:block;touch-action:none"></canvas>
<div style="position:absolute;top:8px;left:10px;right:10px;color:#fff;font-weight:700;text-shadow:0 2px 4px #0008;display:flex;justify-content:space-between;font-size:15px;pointer-events:none"><span id="score">Score 0</span><span id="wind">Wind →</span><span id="lives">♥♥♥</span></div>
<div id="msg" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;background:#0006;padding:20px">
<h1 style="font-size:34px;margin:0 0 6px">🌧️ Pawang Hujan</h1>
<p>Fly the rain shaman's glider over dry villages. Drop herbal rain where the target ring glows — dead center is PERFECT.</p>
<p>Drag / arrows to fly · Tap / Space to drop rain</p>
<button id="start" style="background:#ffb020;border:0;border-radius:999px;padding:14px 34px;font-size:18px;font-weight:800;color:#3a2400;margin-top:14px;cursor:pointer">Take Off</button></div></div>`;

const cv=document.getElementById('c'),x=cv.getContext('2d');
let W=480,H=800,run=false,score=0,combo=0,lives=3,wind=1,windT=0,frame=0,level=1,need=300;
let p={x:90,y:300,vx:0,vy:0},drops=[],birds=[],bolts=[],villages=[],clouds=[],thermals=[];
let keys={},touch=null;
for(let i=0;i<14;i++)clouds.push({x:Math.random()*W,y:Math.random()*H,s:.5+Math.random()});
function spawnVillage(){villages.push({x:W+80,r:34+Math.random()*14,done:false})}
function spawnBird(){birds.push({x:W+40,y:80+Math.random()*380,v:2+Math.random()*2+level*.3,ph:Math.random()*6})}
function spawnThermal(){thermals.push({x:W+60,y:180+Math.random()*320,r:46})}
function reset(){score=0;combo=0;lives=3;level=1;need=300;wind=1;p={x:90,y:300,vx:0,vy:0};drops=[];birds=[];bolts=[];villages=[];thermals=[];spawnVillage()}
function hud(){document.getElementById('score').textContent='Score '+score+' / '+need+'  Lv'+level+(combo>1?'  ×'+combo:'');
document.getElementById('wind').textContent='Wind '+(wind>0?'→→':'←←');
document.getElementById('lives').textContent='♥'.repeat(Math.max(0,lives))||'—'}
function drop(){if(run)drops.push({x:p.x,y:p.y+16,vy:2,vx:wind*1.2})}
function hurt(){lives--;combo=0;hud();if(lives<=0)end(false)}
function end(win){run=false;const m=document.getElementById('msg');m.style.display='flex';
m.innerHTML='<h1>'+(win?'🌈 Rain Delivered!':'☀️ The Drought Wins')+'</h1><p>Score '+score+' · Level '+level+'</p><p>'+(win?'Every village drinks tonight.':'The villages are still thirsty. Fly again, shaman.')+'</p><button onclick="location.reload()">Fly Again</button>'}
function update(){frame++;windT++;if(windT>60*7){windT=0;wind*=-1;hud()}
p.vy+=.12;p.vx*=.92;p.vy*=.94;
if(keys.ArrowLeft)p.vx-=.5;if(keys.ArrowRight)p.vx+=.5;if(keys.ArrowUp)p.vy-=.55;if(keys.ArrowDown)p.vy+=.5;
if(touch){p.vx+=(touch.x-p.x)*.01;p.vy+=(touch.y-p.y)*.01}
p.x+=p.vx+wind*.7;p.y+=p.vy;
p.x=Math.max(30,Math.min(W-30,p.x));p.y=Math.max(50,Math.min(H-190,p.y));
if(frame%170===0)spawnVillage();if(frame%130===0)spawnBird();if(frame%260===0)spawnThermal();
if(frame%300===0)bolts.push({x:60+Math.random()*(W-120),t:0});
clouds.forEach(c=>{c.x-=c.s+wind*.3;if(c.x<-90){c.x=W+90;c.y=Math.random()*H}});
villages.forEach(v=>v.x-=2.2);villages=villages.filter(v=>v.x>-90);
birds.forEach(b=>{b.x-=b.v;b.y+=Math.sin(frame*.08+b.ph)*1.6;
if(Math.hypot(b.x-p.x,b.y-p.y)<34){b.x=-99;hurt()}});birds=birds.filter(b=>b.x>-60);
thermals.forEach(t=>{t.x-=2;if(Math.hypot(t.x-p.x,t.y-p.y)<t.r)p.vy-=.5});thermals=thermals.filter(t=>t.x>-80);
bolts.forEach(b=>{b.t++;if(b.t===28&&Math.abs(b.x-p.x)<26){wind*=-1;windT=0;hud()}});bolts=bolts.filter(b=>b.t<40);
drops.forEach(d=>{d.vy+=.25;d.x+=d.vx+wind*.6;d.y+=d.vy;
if(d.y>H-120&&!d.hit){d.hit=true;let best=null,bd=1e9;
villages.forEach(v=>{let dd=Math.abs(v.x-d.x);if(dd<bd){bd=dd;best=v}});
if(best&&bd<best.r*.38){combo=Math.min(3,combo+1);score+=30*combo;best.done=true}
else if(best&&bd<best.r){combo=0;score+=10;best.done=true}
else combo=0;hud();
if(score>=need){level++;need+=300;score=0;hud();if(level>3)end(true)}}});
drops=drops.filter(d=>d.y<H-60);
if(p.y>H-205&&frame%90===0){/* mountain scrape warning */}
}
function draw(){let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7ec8f2');g.addColorStop(.65,'#cfeef7');g.addColorStop(1,'#f7d9a0');
x.fillStyle=g;x.fillRect(0,0,W,H);
x.fillStyle='#fff8';clouds.forEach(c=>{x.beginPath();x.ellipse(c.x,c.y,44*c.s,15*c.s,0,0,7);x.fill()});
thermals.forEach(t=>{x.strokeStyle='#ffd27a';x.lineWidth=4;x.beginPath();
for(let a=0;a<12;a++){let r=a*3.4,ang=a*.7+frame*.08;let px=t.x+Math.cos(ang)*r*.6,py=t.y+40-a*7;a?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()});
x.fillStyle='#8a6a4a';x.beginPath();x.moveTo(0,H-120);
for(let i=0;i<=8;i++)x.lineTo(i*60,H-120-((i*37)%70));x.lineTo(W,H);x.lineTo(0,H);x.fill();
x.fillStyle='#c98f4e';x.fillRect(0,H-92,W,92);
villages.forEach(v=>{x.strokeStyle=v.done?'#37c978':'#ffcf3f';x.lineWidth=4;
x.beginPath();x.ellipse(v.x,H-92,v.r,12,0,0,7);x.stroke();
x.fillStyle='#b98b5e';x.fillRect(v.x-24,H-128,48,36);
x.fillStyle='#a04f3c';x.beginPath();x.moveTo(v.x-30,H-126);x.lineTo(v.x,H-150);x.lineTo(v.x+30,H-126);x.fill();
x.fillStyle='#6e4326';x.fillRect(v.x-6,H-112,12,20)});
bolts.forEach(b=>{if(b.t>20){x.strokeStyle='#ffe14d';x.lineWidth=5;x.beginPath();
x.moveTo(b.x,60);x.lineTo(b.x-14,150);x.lineTo(b.x+4,150);x.lineTo(b.x-10,240);x.stroke()}});
birds.forEach(b=>{x.strokeStyle='#1f2a3a';x.lineWidth=5;x.beginPath();
let f=Math.sin(frame*.3+b.ph)*10;x.moveTo(b.x-22,b.y+f);x.quadraticCurveTo(b.x-8,b.y-14,b.x,b.y);
x.quadraticCurveTo(b.x+8,b.y-14,b.x+22,b.y+f);x.stroke();
x.fillStyle='#1f2a3a';x.beginPath();x.arc(b.x,b.y,6,0,7);x.fill()});
drops.forEach(d=>{x.fillStyle='#2f9df4';x.beginPath();x.ellipse(d.x,d.y,6,10,0,0,7);x.fill();
x.fillStyle='#bfe8ff';x.beginPath();x.arc(d.x-2,d.y-3,2,0,7);x.fill()});
x.save();x.translate(p.x,p.y);x.rotate(Math.max(-.35,Math.min(.35,p.vy*.05)));
x.fillStyle='#e4572e';x.beginPath();x.moveTo(-34,0);x.quadraticCurveTo(0,-26,38,0);x.quadraticCurveTo(0,-8,-34,0);x.fill();
x.strokeStyle='#6e4326';x.lineWidth=3;x.beginPath();x.moveTo(-24,-2);x.lineTo(-4,16);x.moveTo(24,-2);x.lineTo(6,16);x.stroke();
x.fillStyle='#8a4b2a';x.beginPath();x.arc(0,14,9,0,7);x.fill();
x.fillStyle='#2f7d4f';x.fillRect(-8,20,16,16);
x.fillStyle='#ffd23f';x.beginPath();x.moveTo(-11,8);x.lineTo(0,-4);x.lineTo(11,8);x.fill();x.restore();
}
function loop(){if(run)update();draw();requestAnimationFrame(loop)}
document.getElementById('start').onclick=()=>{document.getElementById('msg').style.display='none';reset();hud();run=true};
addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '){e.preventDefault();drop()}});
addEventListener('keyup',e=>keys[e.key]=false);
cv.addEventListener('pointerdown',e=>{let r=cv.getBoundingClientRect();
touch={x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};drop()});
cv.addEventListener('pointermove',e=>{if(touch){let r=cv.getBoundingClientRect();
touch={x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}}});
cv.addEventListener('pointerup',()=>touch=null);
hud();loop();
