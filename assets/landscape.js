(()=>{
 const drawing=document.querySelector('.lesson .panel #drawing');
 if(!drawing||!document.querySelector('#play')||location.pathname.includes('/compare/'))return;
 const media=matchMedia('(orientation: landscape) and (max-height: 600px) and (max-width: 1100px) and (any-pointer: coarse)');
 drawing.setAttribute('preserveAspectRatio','xMidYMid meet');
 const panel=drawing.closest('.panel');
 const style=document.createElement('style');
 style.textContent=`html.animation-landscape,html.animation-landscape body{overflow:hidden!important;margin:0!important;width:100%!important;height:100%!important;background:#FFFFFF!important}html.animation-landscape aside,html.animation-landscape .lesson>:not(.panel),html.animation-landscape .lesson .panel>:not(#drawing):not(.landscape-exit){display:none!important}html.animation-landscape .lesson{position:fixed!important;inset:0!important;margin:0!important;padding:0!important;width:100%!important;height:100vh!important;height:100dvh!important;z-index:2147483000!important;max-width:none!important;display:block!important;overflow:hidden!important}html.animation-landscape .lesson .panel{position:absolute!important;inset:0!important;display:flex!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:max(4px,env(safe-area-inset-top)) max(4px,env(safe-area-inset-right)) max(4px,env(safe-area-inset-bottom)) max(4px,env(safe-area-inset-left))!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important}html.animation-landscape .lesson .panel #drawing{display:block!important;flex:none!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-height:0!important;border-radius:0!important}.landscape-exit{display:none!important}html.animation-landscape .landscape-exit{display:block!important;position:absolute!important;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));z-index:10;background:#FFFFFFDF!important;color:#174C3D!important;border:1px solid #287A655C!important;border-radius:8px!important;width:38px;height:38px;padding:0!important;font-size:22px!important;line-height:1!important}`;
 style.textContent+=`@media (orientation:portrait){html.animation-landscape .lesson{inset:auto!important;left:50%!important;top:50%!important;width:100dvh!important;height:100vw!important;transform:translate(-50%,-50%) rotate(90deg)!important;transform-origin:center!important}} @media (orientation:landscape) and (max-height:600px) and (any-pointer:coarse){html:not(.animation-landscape) .lesson{display:flex!important;flex-direction:column!important;height:auto!important;overflow:visible!important;max-width:600px!important;margin-inline:auto!important}html:not(.animation-landscape) .lesson .panel{width:100%!important;box-sizing:border-box!important}html:not(.animation-landscape) .lesson #drawing{height:clamp(220px,65vw,420px)!important}html:not(.animation-landscape) .lesson #desc{height:auto!important;min-height:110px!important;overflow:visible!important}html:not(.animation-landscape) body{overflow-y:auto!important}html:not(.animation-landscape) aside{display:none!important}html:not(.animation-landscape) .lesson-top{display:flex!important}}`;
 document.head.append(style);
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
