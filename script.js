const data=[
["The Boy Who Had No Time","A Slytherin tech wizard from Indore—nine-hour job, gym, sports, and endless side quests. Somehow, a little room left for chaos."],
["The Girl from Kota","A sleepyhead with a heart of gold, a cute personality, and a tiny puppy to take care of. A Gryffindor who didn't know her next adventure was about to find."],
["300 Kilometers, One Little Match","Two cities. One swipe. A connection that felt suspiciously effortless. Tinder soon gave way to WhatsApp, and two strangers began feeling a little less like strangers."],
["The Unexpected Healing Spell","Just as their story began, she revealed she had surgery the very next morning. The Slytherin boy found himself worrying about someone he had only just met. A quiet week followed, with his thoughts often wandering to Kota."],
["The Rose, Chocolates & Kurkure Spell","Slowly, conversations returned, and trust began to grow. Then one not-so-great day, a little care arrived in the form of a rose, chocolates, and Kurkure. The boy's mood was fixed. His blush, unfortunately, was beyond repair."],
["A Little Magic Across the Distance","Meeting in person wasn't quite possible yet, so a little help from a certain AI spellbook brought them together in imaginary pictures. The distance was still 300 kilometers, but the magic made it feel a little smaller."],
["The Brave Gryffindor's Next Chapter","The day came to leave home and step into the real world again. Jaipur awaited, along with a new job, new challenges, and a whole lot of courage. Even with a few unfortunate injuries, she kept going. The Slytherin boy watched from afar, quietly rooting for his Gryffindor."]
];

const HER_NAME=""; // optional: put her name here, e.g. "Riya"
const $=id=>document.getElementById(id);
if(HER_NAME)$("herName").textContent=" "+HER_NAME+",";
let i=0;const cover=$("cover"),chapter=$("chapter"),finale=$("finale");
function show(s){[cover,chapter,finale].forEach(x=>x.classList.remove("active"));s.classList.add("active")}
function fly(){const o=$("owlFly");o.classList.add("fly");setTimeout(()=>o.classList.remove("fly"),2300)}
function render(){
 $("chapterLabel").textContent=`Chapter ${i+1} of 7`;$("chapterTitle").textContent=data[i][0];$("chapterText").textContent=data[i][1];
 const im=$("sceneImage");im.style.animation="none";im.offsetHeight;im.style.animation="";im.src=`assets/scene${i+2}.jpg`;im.alt=data[i][0];
 const c=document.querySelector(".story-copy");c.classList.remove("swap");c.offsetHeight;c.classList.add("swap");
 $("meter").style.width=`${(i+1)/8*100}%`;$("back").disabled=i===0;
 $("forward").textContent=i===6?"Reveal the birthday ✨":"Turn the page →";
 $("owlFly").classList.remove("fly");$("sparkles").classList.remove("show");
}
$("open").onclick=()=>{Music.start();i=0;render();show(chapter);fly()};
$("forward").onclick=()=>{
 if(i<6){i++;render();show(chapter);if(i===2)fly();if(i===4){$("sparkles").classList.add("show");setTimeout(()=>$("sparkles").classList.remove("show"),1800)}}
 else{document.querySelectorAll(".curtain").forEach(c=>c.classList.add("open"));setTimeout(()=>{show(finale);celebrate();Music.swell()},650);setTimeout(()=>document.querySelectorAll(".curtain").forEach(c=>c.classList.remove("open")),1600)}
};
$("back").onclick=()=>{if(i>0){i--;render()}};
$("again").onclick=()=>{i=0;render();show(cover)};
document.addEventListener("keydown",e=>{if(!chapter.classList.contains("active"))return;if(e.key==="ArrowRight")$("forward").click();if(e.key==="ArrowLeft"&&i>0)$("back").click()});

// floating embers
(()=>{const e=$("embers");for(let n=0;n<26;n++){const d=document.createElement("i");d.style.cssText=`left:${Math.random()*100}%;--dx:${(Math.random()-.5)*120}px;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*18}s;transform:scale(${.6+Math.random()})`;e.appendChild(d)}})();

function celebrate(){const c=$("confetti");c.innerHTML="";for(let n=0;n<60;n++){const p=document.createElement("i");p.textContent=["✦","✧","♥","★"][n%4];p.style.cssText=`position:absolute;left:${Math.random()*100}%;top:-5%;font-style:normal;color:${["#b0802f","#c24a5c","#7a2230","#e2bb6a"][n%4]};font-size:${12+Math.random()*18}px;animation:fall ${2.5+Math.random()*3}s linear ${Math.random()}s forwards`;c.appendChild(p)}}
const st=document.createElement("style");st.textContent="@keyframes fall{to{transform:translateY(700px) rotate(360deg);opacity:0}}";document.head.appendChild(st);

// ---------- Original ambient music (Web Audio, nothing to download) ----------
const Music=(()=>{
 let ctx,master,verb,on=false,started=false,muted=false,timer,step=0,nextT=0;
 const hz=m=>440*Math.pow(2,(m-69)/12);
 // gentle progression in D: Dmaj7 · Bm7 · Gmaj7 · A6/9 (MIDI notes)
 const chords=[[50,57,61,66,69],[47,54,57,62,66],[43,50,54,62,66],[45,52,59,61,66]];
 const pent=[74,76,78,81,83,86,88,90]; // D major pentatonic, bell register
 function impulse(sec){const n=ctx.sampleRate*sec,b=ctx.createBuffer(2,n,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let k=0;k<n;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/n,2.6)}return b}
 function pad(m,t,dur){
  const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;
  const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+2.4);g.gain.linearRampToValueAtTime(.0001,t+dur+1.5);
  [-6,6].forEach(det=>{const o=ctx.createOscillator();o.type="triangle";o.frequency.value=hz(m);o.detune.value=det;o.connect(lp);o.start(t);o.stop(t+dur+1.6)});
  lp.connect(g);g.connect(master);g.connect(verb);
 }
 function bell(m,t,vel){
  const g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vel,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+2.6);
  [[1,1],[2.76,.18],[5.4,.06]].forEach(([r,a])=>{const o=ctx.createOscillator(),h=ctx.createGain();o.type="sine";o.frequency.value=hz(m)*r;h.gain.value=a;o.connect(h);h.connect(g);o.start(t);o.stop(t+2.7)});
  g.connect(master);g.connect(verb);
 }
 function schedule(){
  while(nextT<ctx.currentTime+1.5){
   const bar=Math.floor(step/8)%4;
   if(step%8===0)chords[bar].forEach((m,k)=>pad(m,nextT+k*.12,7.2));
   if(Math.random()<.62){const m=pent[Math.floor(Math.random()*pent.length)];bell(m,nextT+Math.random()*.15,.05+Math.random()*.05)}
   step++;nextT+=1.0;
  }
 }
 return{
  start(){
   if(started){return}started=true;
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=new AC();window.__ctx=ctx;master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
   verb=ctx.createConvolver();verb.buffer=impulse(3.2);const vg=ctx.createGain();vg.gain.value=.7;verb.connect(vg);vg.connect(master);
   ctx.resume();on=true;nextT=ctx.currentTime+.2;schedule();timer=setInterval(()=>{if(on&&!muted)schedule()},500);
   master.gain.linearRampToValueAtTime(.9,ctx.currentTime+4);
   $("sound").hidden=false;
  },
  toggle(){if(!ctx)return;muted=!muted;$("sound").classList.toggle("off",muted);
   master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(muted?0:.9,ctx.currentTime+.6);
   if(!muted){nextT=ctx.currentTime+.2;ctx.resume()}},
  swell(){if(!ctx||muted)return;master.gain.linearRampToValueAtTime(1.15,ctx.currentTime+2)},
  duck(sec){if(!ctx||muted)return;const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.linearRampToValueAtTime(.25,t+.4);master.gain.linearRampToValueAtTime(1,t+sec)},
  get ctx(){return ctx},
  suspend(h){if(!ctx)return;h?ctx.suspend():(!muted&&(ctx.resume(),nextT=ctx.currentTime+.2))}
 };
})();
$("sound").onclick=()=>Music.toggle();
document.addEventListener("visibilitychange",()=>Music.suspend(document.hidden));

// ---------- Birthday jingle ----------
let playing=false;
$("song").onclick=async function(){
 if(playing)return;Music.start();const ctx=Music.ctx;if(!ctx)return;playing=true;this.textContent="♫ Playing…";await ctx.resume();
 const notes=[262,262,294,262,349,330,262,262,294,262,392,349,262,262,523,440,349,330,294,466,466,440,349,392,349],t=ctx.currentTime+.1,len=notes.length*.32;
 Music.duck(len+1.5);
 notes.forEach((f,n)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="triangle";o.frequency.value=f*1.0;g.gain.setValueAtTime(.001,t+n*.32);g.gain.exponentialRampToValueAtTime(.16,t+n*.32+.03);g.gain.exponentialRampToValueAtTime(.001,t+n*.32+.3);o.connect(g);g.connect(ctx.destination);o.start(t+n*.32);o.stop(t+n*.32+.32)});
 setTimeout(()=>{playing=false;this.textContent="♫ Play birthday jingle"},len*1000+500);
};
