export const SERVICES=[
{id:'document',name:'Document delivery',base:2500,perKm:180,eta:'Same day',note:'Sealed documents only in this prototype.'},
{id:'market',name:'Market shopping',base:4000,perKm:250,eta:'2-4 hours',note:'Shopping list and budget agreed before any real service.'},
{id:'pharmacy',name:'Pharmacy pickup',base:3000,perKm:200,eta:'1-3 hours',note:'No prescription advice; pickup only.'},
{id:'parcel',name:'Small parcel',base:2000,perKm:150,eta:'Same day',note:'Up to 5 kg in this prototype.'}];
export const SLOTS=['08:00','10:00','12:00','14:00','16:00'];
export const money=n=>'NGN '+Math.round(n).toLocaleString('en-NG');
export function list_services(){return{ok:true,currency:'NGN',services:SERVICES,demoOnly:true}}
export function quote_errand({service='document',distanceKm=5,urgency='standard'}={}){const s=SERVICES.find(x=>x.id===service||x.name.toLowerCase().includes(String(service).toLowerCase()))||SERVICES[0];const km=Math.min(60,Math.max(0.5,Number(distanceKm)||5));const mult=urgency==='urgent'?1.5:1;const total=(s.base+s.perKm*km)*mult;return{ok:true,service:s.name,serviceId:s.id,distanceKm:km,urgency,base:s.base,perKm:s.perKm,multiplier:mult,total:Math.round(total),totalText:money(total),demoOnly:true}}
export function check_slots({date}={}){const d=date||new Date().toISOString().slice(0,10);const seed=[...d].reduce((a,c)=>a+c.charCodeAt(0),0);return{ok:true,date:d,slots:SLOTS.map((time,i)=>({time,available:(seed+i)%4!==0})),demoOnly:true}}
const KEY='naija-errand-demo-requests';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
const save=v=>localStorage.setItem(KEY,JSON.stringify(v));
export function create_demo_request(input={}){const q=quote_errand(input);const req={code:'NE-'+Math.random().toString(36).slice(2,7).toUpperCase(),status:'demo-created',createdAt:new Date().toISOString(),name:input.name||'Guest',pickup:input.pickup||'',dropoff:input.dropoff||'',date:input.date||'',slot:input.slot||'',...q};const all=load();all.push(req);save(all);return{ok:true,request:req,warning:'Browser-local demo only. No rider dispatched and no payment taken.'}}
export function look_up_request({code}={}){const r=load().find(x=>x.code===String(code||'').toUpperCase());return r?{ok:true,request:r}:{ok:false,reason:'No demo request with that code in this browser.'}}
export function cancel_demo_request({code}={}){const all=load();const r=all.find(x=>x.code===String(code||'').toUpperCase());if(!r)return{ok:false,reason:'No demo request with that code in this browser.'};r.status='demo-cancelled';save(all);return{ok:true,request:r}}
export const TOOLS={list_services,quote_errand,check_slots,create_demo_request,look_up_request,cancel_demo_request};
