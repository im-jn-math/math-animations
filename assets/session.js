import './admin-config.js';
const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
export const client=createClient(ADMIN_CONFIG.url,ADMIN_CONFIG.publishableKey);
export async function verifyAdmin(){const {data,error}=await client.auth.getSession();if(error)throw error;if(!data.session)return false;const u=await client.auth.getUser();if(u.error)throw u.error;const a=await client.from('admin_users').select('user_id').eq('user_id',u.data.user.id).maybeSingle();if(a.error)throw a.error;return !!a.data;}
export const adminReady=verifyAdmin().then(ok=>{return ok}).catch(e=>{throw e});

export function refreshPublicCatalog(){return client.rpc("get_public_catalog").then(({data,error})=>{if(error)throw error;const rows=data||[];try{sessionStorage.setItem("math-public-catalog",JSON.stringify(rows))}catch{}window.dispatchEvent(new CustomEvent("catalog-updated",{detail:rows}));return rows});}
export const catalogReady=refreshPublicCatalog();
catalogReady.catch(()=>{});

adminReady.catch(()=>{});
