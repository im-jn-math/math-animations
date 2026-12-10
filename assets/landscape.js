(()=>{
 const drawing=document.querySelector('.lesson .panel #drawing');
 if(!drawing||!document.querySelector('#play')||location.pathname.includes('/compare/'))return;
 const media=matchMedia('(orientation: landscape) and (max-height: 600px) and (max-width: 1100px) and (any-pointer: coarse)');
 drawing.setAttribute('preserveAspectRatio','xMidYMid meet');
 const panel=drawing.closest('.panel');

 const exit=document.createElement('button');exit.type='button';exit.className='landscape-exit';exit.textContent='⛶';exit.setAttribute('aria-label','退出純動畫模式');panel.append(exit);
 const root=document.documentElement;
 let active=false, generation=0, nativeSeen=false;
 const orientation=matchMedia('(orientation: landscape)');
 const mobile=()=>navigator.maxTouchPoints>0||matchMedia('(any-pointer: coarse)').matches;
 const auto=()=>mobile()&&orientation.matches&&Math.min(innerWidth,innerHeight)<=600;
 const native=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function show(value){active=value;root.classList.toggle('animation-landscape',value);}
 function endNative(){const end=document.exitFullscreen||document.webkitExitFullscreen;if(native()&&end){try{Promise.resolve(end.call(document)).catch(()=>{});}catch(e){}}}
 function enter(user){const ticket=++generation;show(true);if(!user)return;const request=root.requestFullscreen||root.webkitRequestFullscreen;if(request&&!native()){try{Promise.resolve(request.call(root)).then(()=>{if(ticket!==generation&&!active)endNative();}).catch(()=>{});}catch(e){}}}
 function leave(){++generation;show(false);endNative();}
 panel.querySelectorAll('.panelhead button:not(#reset)').forEach(b=>{b.removeAttribute('onclick');b.onclick=null;b.type='button';b.setAttribute('aria-label','全螢幕');b.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();enter(true);},true);});
 exit.textContent='⛶';exit.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();leave();},true);
 function rotated(){if(auto())enter(false);else if(!orientation.matches&&mobile())leave();}
 if(orientation.addEventListener)orientation.addEventListener('change',rotated);else orientation.addListener(rotated);
 function nativeChanged(){if(native()){nativeSeen=true;if(!active)endNative();}else if(nativeSeen){nativeSeen=false;if(active){++generation;show(false);}}}
 document.addEventListener('fullscreenchange',nativeChanged);document.addEventListener('webkitfullscreenchange',nativeChanged);
 if(auto())enter(false);
})();
