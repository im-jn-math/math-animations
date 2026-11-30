(()=>{
 const drawing=document.querySelector('.lesson .panel #drawing');
 if(!drawing||!document.querySelector('#play')||location.pathname.includes('/compare/'))return;
 const media=matchMedia('(orientation: landscape) and (max-height: 600px) and (max-width: 1100px) and (any-pointer: coarse)');
 drawing.setAttribute('preserveAspectRatio','xMidYMid meet');
 const panel=drawing.closest('.panel');
 const style=document.createElement('style');
 style.textContent=`html.animation-landscape,html.animation-landscape body{overflow:hidden!important;margin:0!important;width:100%!important;height:100%!important;background:#fff!important}html.animation-landscape aside,html.animation-landscape .lesson>:not(.panel),html.animation-landscape .lesson .panel>:not(#drawing):not(.landscape-exit){display:none!important}html.animation-landscape .lesson{position:fixed!important;inset:0!important;margin:0!important;padding:0!important;width:100%!important;height:100vh!important;height:100dvh!important;z-index:2147483000!important;max-width:none!important;display:block!important;overflow:hidden!important}html.animation-landscape .lesson .panel{position:absolute!important;inset:0!important;display:flex!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:max(4px,env(safe-area-inset-top)) max(4px,env(safe-area-inset-right)) max(4px,env(safe-area-inset-bottom)) max(4px,env(safe-area-inset-left))!important;border:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important}html.animation-landscape .lesson .panel #drawing{display:block!important;flex:none!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;min-height:0!important;border-radius:0!important}.landscape-exit{display:none!important}html.animation-landscape .landscape-exit{display:block!important;position:absolute!important;top:max(8px,env(safe-area-inset-top));right:max(8px,env(safe-area-inset-right));z-index:10;background:#ffffffdf!important;color:#174c3d!important;border:1px solid #b5cfc5!important;border-radius:8px!important;width:38px;height:38px;padding:0!important;font-size:22px!important;line-height:1!important}`;
 document.head.append(style);
 const exit=document.createElement('button');exit.type='button';exit.className='landscape-exit';exit.textContent='⛶';exit.setAttribute('aria-label','退出純動畫模式');panel.append(exit);
 let dismissed=false, manual=false;
 const root=document.documentElement;
 function sync(){root.classList.toggle('animation-landscape',manual||(media.matches&&!dismissed));}
 function enter(){manual=true;dismissed=false;sync();const request=root.requestFullscreen||root.webkitRequestFullscreen;if(request){try{Promise.resolve(request.call(root)).catch(()=>{});}catch(e){}}}
 function leave(){manual=false;dismissed=true;sync();const end=document.exitFullscreen||document.webkitExitFullscreen;if((document.fullscreenElement||document.webkitFullscreenElement)&&end){try{Promise.resolve(end.call(document)).catch(()=>{});}catch(e){}}}
 panel.querySelectorAll('.panelhead button').forEach(b=>{b.removeAttribute('onclick');b.setAttribute('aria-label','全螢幕');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();enter();});});
 exit.addEventListener('click',e=>{e.stopPropagation();leave();});
 function rotated(){manual=false;dismissed=false;sync();if(!media.matches&&(document.fullscreenElement||document.webkitFullscreenElement)){const end=document.exitFullscreen||document.webkitExitFullscreen;try{Promise.resolve(end.call(document)).catch(()=>{});}catch(e){}}}
 if(media.addEventListener)media.addEventListener('change',rotated);else media.addListener(rotated);
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&manual){manual=false;dismissed=true;sync();}});
 sync();
})();
