'use strict';

// Separate from the app and the original combined prototype. All artwork is layered SVG.
const themes = {
  'Computer Science':'#9555d9', Mathematics:'#e04e72', Mechanics:'#ef9c24',
  'Fluid Mechanics':'#249ce3', 'Material Science':'#29b963', Electrical:'#f57534'
};
const expressions = ['Idle','Happy','Excited','Focused','Curious','Thinking','Celebrating','Surprised'];
const actions = ['Rest','Jump','Travel','Land','Loading','Completed','Unavailable','Error / Retry','Celebration'];
const descriptions = {
  Idle:'A continuous hover and breathing loop with blinking, independent cap sway and a moving shadow.',
  Happy:'Relaxed smile, a small rise and a soft tilt.', Excited:'Bright eyes and a quicker lift with a small squash on return.',
  Focused:'Lowered eyes and a slight forward lean.', Curious:'A head tilt and a question mark.', Thinking:'Closed eyes and three paced thinking dots.',
  Celebrating:'Happy eyes and a burst of colored confetti.', Surprised:'Wide eyes, raised cap and a quick recoil.',
  Rest:'A soft resting pose.', Jump:'Anticipate, stretch upward and settle back down.',
  Travel:'Sweep through a short arc and land at the center.', Land:'Compress briefly on contact, then recover.',
  Loading:'Float inside a rotating, interrupted ring.', Completed:'A smile and a check badge.',
  Unavailable:'Muted body colors and a closed-eye pose for an unavailable state.',
  'Error / Retry':'Crossed eyes, an error badge and a short shake.', Celebration:'A higher jump and a colored particle burst.'
};
const slug = text => text.toLowerCase().replace(/[^a-z]+/g,'-').replace(/-$/,'');
const art = `<svg viewBox="0 0 160 140" aria-hidden="true" focusable="false">
  <g class="lab-orbit" fill="none" stroke-width="5" stroke-dasharray="31 11"><ellipse cx="80" cy="91" rx="69" ry="23" transform="rotate(-16 80 91)"/></g>
  <g class="lab-body">
    <path fill="#17192e" d="M50 106h20v8a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9Zm37 0h20v8a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9Z"/>
    <path class="lab-underside" d="M24 73c0-18 13-31 31-31h47c20 0 34 13 34 30v13c0 18-13 28-31 28H51c-17 0-27-12-27-29Z"/>
    <path class="lab-shell" d="M23 69c0-18 14-31 32-31h48c20 0 33 13 33 30v13c0 18-13 27-31 27H51c-18 0-28-11-28-28Z"/>
    <path class="lab-highlight" d="M26 65c3-16 15-26 30-26h48c12 0 22 5 28 14-11-6-20-7-28-7H55C41 46 33 54 26 65Z"/>
    <path class="lab-flank" d="M25 76c4 17 13 24 28 24h49c15 0 24-5 32-13-5 15-15 21-29 21H51c-16 0-27-10-26-32Z"/>
    <path fill="#fff" d="m34 64 4 3v16l-4-4Zm6-4 6 5 6-5v26l-4 4V69l-2 2-2-2v21l-4-4Zm14 7 4-3v15l-4 4Zm-12-8 4-3 4 3-4 3Z"/>
    <rect x="71" y="57" width="57" height="43" rx="13" class="lab-visor-rim"/>
    <rect x="73" y="58" width="53" height="39" rx="12" fill="#161527"/>
    <g class="lab-eyes" stroke="#fff" stroke-width="3.8" stroke-linecap="round" fill="none">
      <g class="lab-eye open" fill="#fff" stroke="none"><rect x="83" y="68" width="9" height="17" rx="4.5"/><rect x="107" y="68" width="9" height="17" rx="4.5"/></g>
      <path class="lab-eye smile" d="M82 81q5-12 11 0m13 0q5-12 11 0"/>
      <path class="lab-eye keen" d="m82 81 5-8 6 8m13 0 5-8 6 8"/>
      <path class="lab-eye focus" fill="#fff" stroke="none" d="M82 73h11q-5 15-11 0Zm24 0h11q-5 15-11 0Z"/>
      <path class="lab-eye closed" d="M82 74q5 9 11 0m13 0q5 9 11 0"/>
      <path class="lab-eye crossed" d="m84 73 7 7m0-7-7 7m24-7 7 7m0-7-7 7"/>
    </g>
    <g class="lab-cap"><g transform="rotate(8 83 39)"><rect x="46" y="27" width="74" height="19" rx="9" class="lab-shell"/><ellipse cx="83" cy="30" rx="36" ry="8" class="lab-highlight"/></g></g>
  </g>
  <g class="lab-emote" fill="currentColor"><path d="m128 26 5-12q2-5 7-3t2 6l-9 11Zm8 6 13-7q5-2 6 3l-1 4-16 5Z"/></g>
  <text class="lab-question" x="128" y="34" fill="currentColor" font-size="29" font-weight="800">?</text>
  <g class="lab-dots" fill="currentColor"><circle cx="128" cy="25" r="3.4"/><circle cx="139" cy="25" r="3.4"/><circle cx="150" cy="25" r="3.4"/></g>
  <g class="lab-particles" fill="currentColor"><path d="m13 43 8-5 5 8-8 5Zm5 50 8 2-2 9-9-2Zm112 10 9-5 4 8-9 5Zm12-58 8 2-2 9-8-2Zm-45-33 8-5 5 8-8 5Z"/></g>
  <g class="lab-check"><circle cx="128" cy="107" r="14" fill="currentColor" stroke="#fff" stroke-width="3"/><path d="m121 106 5 5 8-9" fill="none" stroke="#fff" stroke-width="3"/></g>
  <g class="lab-error"><circle cx="135" cy="49" r="13" fill="#d32951" stroke="#fff" stroke-width="3"/><path d="M135 42v7m0 4v2" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></g>
</svg>`;

const scene = document.getElementById('lab-scene');
const live = document.getElementById('lab-live');
const shadow = document.getElementById('lab-shadow');
const theme = document.getElementById('lab-theme');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const controls = new Set();
let behavior = 'Idle';
let visible = true;
let blinkTimer;
let generation = 0;
live.innerHTML = art;
const figure = live.querySelector('svg');
const body = live.querySelector('.lab-body');
const eyes = live.querySelector('.lab-eyes');
const cap = live.querySelector('.lab-cap');

function animate(target, frames, options, done) {
  if (!window.Motion?.animate || reduced.matches || document.hidden || !visible) return;
  const control = window.Motion.animate(target, frames, options);
  controls.add(control);
  control.then(() => {
    if (!controls.delete(control)) return;
    done?.();
  });
}

function reset() {
  generation++;
  clearTimeout(blinkTimer);
  for (const control of controls) control.cancel();
  controls.clear();
  for (const layer of [live,figure,shadow,body,eyes,cap,live.querySelector('.lab-orbit'),live.querySelector('.lab-particles'),...live.querySelectorAll('.lab-dots circle')]) {
    layer.style.removeProperty('transform');
    layer.style.removeProperty('opacity');
  }
}

function blink() {
  blinkTimer = setTimeout(() => {
    const double = Math.random() < .22;
    animate(eyes,{scaleY:double?[1,.08,1,.08,1]:[1,.08,1]}, {duration:double?.37:.18});
    blink();
  },2100 + Math.random()*2100);
}

function idle(amplitude=9) {
  animate(body,{y:[0,-amplitude,0],scaleY:[1,1.025,1]},{duration:3.15,repeat:Infinity,ease:'easeInOut'});
  animate(cap,{y:[0,-2.5,0],rotate:[0,-5,0]},{duration:3.7,repeat:Infinity,ease:'easeInOut'});
  animate(shadow,{scale:[1,.79,1],opacity:[.9,.5,.9]},{duration:3.15,repeat:Infinity,ease:'easeInOut'});
  if(window.Motion?.animate && !reduced.matches && visible && !document.hidden)blink();
}

function play(name, travel=true) {
  reset();
  behavior = name;
  live.dataset.behavior = slug(name);
  document.getElementById('lab-current').textContent = name;
  document.getElementById('lab-description').textContent = descriptions[name];
  for (const button of document.querySelectorAll('[data-lab-behavior]')) button.setAttribute('aria-pressed',String(button.dataset.labBehavior===name));
  document.getElementById('lab-engine').textContent = !window.Motion?.animate ? 'Static artwork fallback' : reduced.matches ? 'Reduced motion' : 'Motion active';
  animate(figure,{opacity:[.72,1]},{duration:.2,ease:'easeOut'});
  if (name==='Idle'||name==='Rest') return idle(name==='Idle'?9:5);
  if (name==='Travel' && travel) {
    const delta = Math.min(112,scene.clientWidth*.17);
    const run = generation;
    const land = () => {
      if (run!==generation) return;
      animate(body,{scaleX:[1.17,1],scaleY:[.78,1]},{type:'spring',stiffness:290,damping:16});
    };
    animate(live,{x:[0,delta,0],y:[0,-52,0],rotate:[0,8,0]},{duration:.68,ease:'easeInOut'},land);
    animate(shadow,{x:[0,delta,0],scale:[1,.7,1]},{duration:.68,ease:'easeInOut'});
    return;
  }
  if (name==='Loading') {
    idle(5);
    animate(live.querySelector('.lab-orbit'),{rotate:[0,360]},{duration:2.1,repeat:Infinity,ease:'linear'});
  } else if (name==='Thinking') {
    idle(4);
    live.querySelectorAll('.lab-dots circle').forEach((dot,i)=>animate(dot,{opacity:[.35,1,.35]},{duration:1.15,delay:i*.14,repeat:Infinity}));
  } else if (name==='Celebration'||name==='Celebrating'||name==='Jump'||name==='Excited') {
    const height=name==='Celebration'?44:name==='Jump'?33:18;
    animate(body,{y:[0,4,-height,0],scaleY:[1,.89,1.08,1]},{duration:.62,times:[0,.16,.54,1]});
    animate(live.querySelector('.lab-particles'),{scale:[.5,1.24,1],opacity:[0,1,1]},{duration:.52});
  } else if (name==='Land') {
    animate(body,{scaleX:[1.17,1],scaleY:[.78,1]},{type:'spring',stiffness:290,damping:16});
  } else if (name==='Error / Retry') {
    animate(body,{x:[0,-5,5,-3,0],rotate:[0,-4,3,0]},{duration:.42});
  } else if (name!=='Unavailable') {
    const tilt=name==='Curious'?-9:name==='Focused'?4:name==='Surprised'?-5:4;
    animate(body,{rotate:[0,tilt,tilt*.45],y:[0,name==='Surprised'?-10:-4,0]},{duration:.42});
    if(name==='Surprised')animate(cap,{y:[0,-7,0]},{duration:.38});
  }
}

for(const [container,names] of [['lab-expressions',expressions],['lab-actions',actions]]) {
  for(const name of names){
    const button=document.createElement('button');
    button.type='button';button.textContent=name;button.dataset.labBehavior=name;
    button.addEventListener('click',()=>play(name));
    document.getElementById(container).append(button);
  }
}
for(const name of Object.keys(themes))theme.add(new Option(name));
theme.addEventListener('change',()=>document.body.style.setProperty('--lab-color',themes[theme.value]));
document.getElementById('lab-replay').addEventListener('click',()=>play(behavior));
document.addEventListener('visibilitychange',()=>play(behavior,false));
reduced.addEventListener('change',()=>play(behavior,false));
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play(behavior,false);}).observe(scene);
play('Idle');
