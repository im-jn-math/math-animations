/* Shared triangle presets and camera; independent of proof step. */
window.TriangleGeometry = (() => {
 const presets={acute:[[320,35],[55,295],[480,295]],right:[[55,35],[55,295],[480,295]],obtuse:[[320,125],[55,295],[480,295]]};
 const initial=name=>presets[name].map(p=>p.slice());
 const vertexRadius=6, hitRadius=32;
 const base=[0,-32,540,390];
 function frame(P,extra=[]){
   const pts=[...P,...extra].filter(p=>p&&p.every(Number.isFinite));
   const x=Math.min(base[0],...pts.map(p=>p[0]-38)), y=Math.min(base[1],...pts.map(p=>p[1]-38));
   return [x,y,Math.max(base[0]+base[2],...pts.map(p=>p[0]+38))-x,Math.max(base[1]+base[3],...pts.map(p=>p[1]+38))-y];
 }
 function circleBounds(p,r){return [[p[0]-r,p[1]-r],[p[0]+r,p[1]+r]];}
 function vertexDot(p,color='#344054',opacity=1){return `<circle cx="${p[0]}" cy="${p[1]}" r="${vertexRadius}" fill="${color}" opacity="${opacity}"/>`;}
 const cameras=new WeakMap();
 function camera(svg,target,hold=false){
   let state=cameras.get(svg);
   if(!state){state={current:target.slice(),target:target.slice(),raf:0};cameras.set(svg,state);svg.setAttribute('viewBox',target.join(' '));}
   if(hold){if(state.raf)cancelAnimationFrame(state.raf);state.raf=0;return state.current.slice();}
   state.target=target.slice();
   if(!state.raf){const tick=()=>{state.raf=0;const delta=Math.max(...state.current.map((v,i)=>Math.abs(v-state.target[i])));state.current=delta<.15?state.target.slice():state.current.map((v,i)=>v+(state.target[i]-v)*.22);svg.setAttribute('viewBox',state.current.join(' '));if(delta>=.15)state.raf=requestAnimationFrame(tick);};state.raf=requestAnimationFrame(tick);}
   return state.current.slice();
 }
 function vertexLabel(P,i){const p=P[i],a=P[(i+1)%3],b=P[(i+2)%3];const unit=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};const u=unit([p[0]-a[0],p[1]-a[1]]),v=unit([p[0]-b[0],p[1]-b[1]]),w=unit([u[0]+v[0],u[1]+v[1]]);return [p[0]+26*w[0],p[1]+26*w[1]];}
 function vertexText(P,i,color='#344054',opacity=1){const [x,y]=vertexLabel(P,i);return `<text x="${x}" y="${y}" fill="${color}" opacity="${opacity}" text-anchor="middle" dominant-baseline="central" font-family="var(--diagram-font, system-ui, sans-serif)" style="font-size:24px;font-weight:600;paint-order:stroke;stroke:white;stroke-width:3px" pointer-events="none">${'ABC'[i]}</text>`;}
 return {presets,initial,frame,camera,circleBounds,vertexRadius,hitRadius,vertexDot,vertexLabel,vertexText};
})();
