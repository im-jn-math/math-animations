(()=>{
const {buildGroups,authorizationNotice}=window.MathCatalog;
const root=new URL('../',document.currentScript.src), aside=document.querySelector('aside'), here=new URL(location.href), mode=here.searchParams.get('admin');
const paths={home:"M3 10L12 3l9 7v10h-6v-7H9v7H3Z",manage:"M4 6h16M4 12h16M4 18h16 M8 3v6 M16 9v6 M10 15v6",logout:"M14 4H4v16h10 M10 12h11m-4-4 4 4-4 4"};
const icon=k=>`<svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const normalized=p=>p.replace(/index\.html$/,'');
const active=u=>normalized(u.pathname)===normalized(here.pathname)&&u.searchParams.get('material')===here.searchParams.get('material')&&!mode;
const link=(path,title,cls)=>{const a=el('a',cls,title);const u=new URL(path,root);a.href=u.href;if(active(u))a.classList.add('current');return a};
const login=new URL('?admin=login',root);if(!mode)login.searchParams.set('return',here.pathname+here.search+here.hash);
function bindCredit(e){if(!e||e.dataset.creditBound)return;e.dataset.creditBound="1";let count=0,last=0;e.addEventListener('click',()=>{const now=Date.now();count=now-last<650?count+1:1;last=now;if(count===3){count=0;location.href=login.href}})}
let cached=[];try{cached=JSON.parse(sessionStorage.getItem('math-public-catalog')||'[]');if(!Array.isArray(cached))cached=[]}catch{}
let admin=false;
try{admin=sessionStorage.getItem('math-nav-admin')==='true'}catch{}
const session=import(new URL('assets/session.js?v=118',root).href);
function render(rows){
const groups=buildGroups(rows);
const old=aside.querySelector('.nav-links');const expanded=new Set([...aside.querySelectorAll('details[open]')].map(d=>d.dataset.group));
const draft=document.createElement('aside');draft.innerHTML=`<a class="brand" href="${root.href}"><svg class="brandmark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false"><rect x="3" y="3" width="26" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="var(--stroke-main)"/><rect class="brand-rotor" x="10" y="10" width="12" height="12" fill="currentColor"/></svg> 數學動態教材</a><button class="menu" aria-expanded="false" aria-controls="site-menu">☰ 選單</button><div class="nav-links" id="site-menu"></div>`;
const nav=draft.querySelector('.nav-links'), menu=draft.querySelector('.menu');
const home=link('./','教材首頁','nav-home');home.insertAdjacentHTML('afterbegin',icon('home'));nav.append(home);
for(const g of groups){const d=el('details','unit'),s=el('summary','',g.title);d.dataset.group=g.id;s.append(el('span','nav-chevron'));d.append(s);for(const child of g.children){const a=link(child.path,child.title,'sub');if(a.classList.contains('current'))d.open=true;if(child.material)a.addEventListener('click',async e=>{e.preventDefault();try{const m=await session;if(await m.adminReady){location.href=a.href;return}}catch{}authorizationNotice()});d.append(a)}if(normalized(here.pathname)===new URL(g.id+'/',root).pathname)d.open=true;if(expanded.has(g.id))d.open=true;nav.append(d)}
if(admin){const account=el('div','nav-account'),manage=link('?admin=manage','教材管理','nav-manage');manage.insertAdjacentHTML('afterbegin',icon('manage'));if(mode==='manage')manage.classList.add('current');const out=link('./','登出','');out.classList.remove('current');out.insertAdjacentHTML('afterbegin',icon('logout'));out.onclick=async e=>{e.preventDefault();if(out.dataset.busy)return;out.dataset.busy='1';try{const m=await session;const {error}=await m.client.auth.signOut();if(error)throw error;try{sessionStorage.removeItem('math-nav-admin')}catch{}location.replace(mode||here.pathname.includes('/access/')?root.href:here.href)}catch(err){delete out.dataset.busy;alert('登出失敗：'+err.message)}};account.append(manage,out);nav.append(account)}
const credit=el('span','nav-credit','怡甄老師｜數學教學'),small=el('small');small.append(credit);nav.append(small);bindCredit(credit);bindCredit(document.querySelector('.mobile-credit span'));
menu.onclick=()=>menu.setAttribute('aria-expanded',String(aside.classList.toggle('open')));
const rel=normalized(here.pathname).slice(root.pathname.length).replace(/\/$/,'');if(rel){const group=groups.find(g=>g.children.some(c=>active(new URL(c.path,root))));const parent=group?(group.children.some(c=>c.material&&active(new URL(c.path,root)))?(group.id==='advanced'?'advanced/':'./#catalog-'+encodeURIComponent(group.id)):group.id+'/'):['geometry','construction','triangle-centers','advanced','three-views','access'].includes(rel)?'./':rel.split('/')[0]+'/';const back=link(parent,'','header-back');back.setAttribute('aria-label','返回上一層');back.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg>';menu.before(back)}
if(!old){aside.replaceChildren(...draft.childNodes)}else{
const existing=[...old.children], desired=[...nav.children];
const nodes=desired.map(node=>{const match=existing.find(x=>x.tagName===node.tagName&&(node.dataset.group?x.dataset.group===node.dataset.group:x.className===node.className));return match&&match.outerHTML===node.outerHTML?match:node});
for(const [i,node] of nodes.entries())if(old.children[i]!==node)old.insertBefore(node,old.children[i]||null);
for(const x of [...old.children])if(!nodes.includes(x))x.remove();
}
document.querySelectorAll('.mobile-back,.category-back-row').forEach(e=>e.remove());
}
render(cached);
function update(rows,nextAdmin){if(JSON.stringify(rows)===JSON.stringify(cached)&&nextAdmin===admin)return;cached=rows;admin=nextAdmin;render(cached)}
window.addEventListener('catalog-updated',e=>update(e.detail,admin));
session.then(async m=>{const [a,c]=await Promise.allSettled([m.adminReady,m.catalogReady]);const ok=a.status==='fulfilled'&&a.value;try{sessionStorage.setItem('math-nav-admin',String(ok))}catch{}update(c.status==='fulfilled'?c.value:cached,ok)}).catch(()=>{try{sessionStorage.removeItem('math-nav-admin')}catch{}update(cached,false)});
})();
