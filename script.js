(() => {
  'use strict';
  const $ = (sel) => document.querySelector(sel);
  const cover = $('#cover'), garden = $('#garden'), canvas = $('#petalCanvas'), ctx = canvas.getContext('2d');
  const start = $('#startBtn'), back = $('#backBtn'), replay = $('#replayBtn'), audio = $('#birthdayAudio');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=0,height=0,particles=[],active=false,raf=0,scene='cover',messageTimer=0;
  const colors=['#f5b4d0','#ec83b2','#f8d5e5','#d95b91','#fff0f7','#e7a0c2'];
  function resize(){width=window.innerWidth;height=window.innerHeight;const dpr=Math.min(window.devicePixelRatio||1,1.7);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);}
  function createPetal(fromTop=true){return {x:Math.random()*width,y:fromTop?(-25-Math.random()*height):Math.random()*height,size:3.5+Math.random()*7.5,vy:.55+Math.random()*1.55,vx:-.4+Math.random()*.8,phase:Math.random()*Math.PI*2,sway:.3+Math.random()*1.3,spin:(Math.random()-.5)*.035,rot:Math.random()*Math.PI,color:colors[Math.floor(Math.random()*colors.length)],alpha:.48+Math.random()*.45,shape:Math.random()}};
  function initParticles(){const amount= Math.min(105,Math.max(38,Math.floor(width*height/12500)));particles=Array.from({length:amount},()=>createPetal(false));}
  function drawPetal(p){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.globalAlpha=p.alpha;ctx.fillStyle=p.color;ctx.beginPath();if(p.shape<.5){ctx.ellipse(0,0,p.size*.55,p.size,0,0,Math.PI*2)}else{ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*.8,-p.size*.45,p.size*.75,p.size*.55,0,p.size);ctx.bezierCurveTo(-p.size*.75,p.size*.55,-p.size*.8,-p.size*.45,0,-p.size)}ctx.fill();ctx.restore();}
  function loop(){ctx.clearRect(0,0,width,height);if(scene==='garden'){for(const p of particles){p.phase+=.018*p.sway;p.y+=p.vy;p.x+=p.vx+Math.sin(p.phase)*p.sway;p.rot+=p.spin;if(p.y>height+25||p.x<-35||p.x>width+35){Object.assign(p,createPetal(true));p.x=Math.random()*width;}drawPetal(p)}raf=requestAnimationFrame(loop)}else{raf=0;ctx.clearRect(0,0,width,height)}}
  function startParticles(){cancelAnimationFrame(raf);active=true;scene='garden';initParticles();loop();}
  function stopParticles(){active=false;scene='cover';cancelAnimationFrame(raf);ctx.clearRect(0,0,width,height);}
  function showScene(next,old){old.classList.remove('active');window.setTimeout(()=>next.classList.add('active'),100);}
  function typeMessage(){const paragraph=$('#typedMessage');const full='Y te estoy agradecido eres una mujer espceial personas como tu ya no hay';paragraph.textContent='';let i=0;clearTimeout(messageTimer);const speed=prefersReduced?0:34;function type(){if(i<full.length){paragraph.textContent+=full.charAt(i++);messageTimer=setTimeout(type,speed)}else $('.signature').classList.add('show')}if(speed===0){paragraph.textContent=full;$('.signature').classList.add('show')}else type();}
  function enterGarden(){showScene(garden,cover);startParticles();typeMessage();if(audio){audio.play().catch(()=>{});}}
  function returnCover(){showScene(cover,garden);stopParticles();clearTimeout(messageTimer);$('.signature').classList.remove('show');if(audio&&!audio.paused){audio.pause();audio.currentTime=0}}
  function replayScene(){startParticles();typeMessage();garden.classList.remove('active');void garden.offsetWidth;garden.classList.add('active')}
  start.addEventListener('click',enterGarden);back.addEventListener('click',returnCover);replay.addEventListener('click',replayScene);
  window.addEventListener('resize',()=>{resize();if(scene==='garden')initParticles()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='garden')cancelAnimationFrame(raf);else if(!document.hidden&&scene==='garden'&&!raf)loop()});
  resize();initParticles();
})();
