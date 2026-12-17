/* Shared triangle presets and camera; independent of proof step. */
window.TriangleGeometry = (() => {
 const presets={acute:[[320,35],[55,295],[480,295]],right:[[55,35],[55,295],[480,295]],obtuse:[[320,125],[55,295],[480,295]]};
 const initial=name=>presets[name].map(p=>p.slice());
 function frame(P){const [a,b,c]=P;const d=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));const sq=p=>p[0]**2+p[1]**2;let pts=P.slice();if(Math.abs(d)>1e-6){const o=[(sq(a)*(b[1]-c[1])+sq(b)*(c[1]-a[1])+sq(c)*(a[1]-b[1]))/d,(sq(a)*(c[0]-b[0])+sq(b)*(a[0]-c[0])+sq(c)*(b[0]-a[0]))/d];const h=[a[0]+b[0]+c[0]-2*o[0],a[1]+b[1]+c[1]-2*o[1]],r=Math.hypot(a[0]-o[0],a[1]-o[1]);pts.push(h,[o[0]-r,o[1]-r],[o[0]+r,o[1]+r]);}const x=Math.min(0,...pts.map(p=>p[0]-28)),y=Math.min(-4.4117647058823195,...pts.map(p=>p[1]-28));return [x,y,Math.max(540,...pts.map(p=>p[0]+28))-x,Math.max(384.70588235294116,...pts.map(p=>p[1]+28))-y];}
 return {presets,initial,frame};
})();
