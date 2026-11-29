import React, { useEffect, useState } from "react";
import { api, loginAdmin, logoutAdmin, checkAdminSession, refreshCsrf, fromUi, toUi } from "../api";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, Trash2, Newspaper, Image as ImageIcon, Users, Trophy, Calendar, Pencil, X } from "lucide-react";

const inputCls = "w-full px-3 py-2 border-[3px] border-black bg-white outline-none focus:bg-[#fff4ec]";
const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const emptyStore = () => ({news:[],gallery:[],drivers:[],results:[],upcoming:[]});
function Field({label,children}) { return <label className="block"><div className="mono-font text-[11px] uppercase text-neutral-700 mb-1">{label}</div>{children}</label>; }
function SectionHeader({title,subtitle}) { return <div className="mb-4"><div className="mono-font text-[11px] uppercase text-neutral-600">// {subtitle}</div><h2 className="display-font text-4xl">{title}</h2></div>; }

export default function Admin() {
  const [store,setStore]=useState(emptyStore), [tab,setTab]=useState("news"), [error,setError]=useState("");
  const [authenticated,setAuthenticated]=useState(false), [checking,setChecking]=useState(true);
  const [username,setUsername]=useState(""), [password,setPassword]=useState(""), [loggingIn,setLoggingIn]=useState(false);
  const refresh=async()=>{const keys=["news","gallery","drivers","results","upcoming"];const values=await Promise.all(keys.map(k=>api(`/${k}`).then(rows=>rows.map(toUi[k]))));setStore(Object.fromEntries(keys.map((k,i)=>[k,values[i]])));};
  useEffect(()=>{(async()=>{try{await refreshCsrf();const active=await checkAdminSession();setAuthenticated(active);if(active)await refresh();}catch(e){setError(e.message);}finally{setChecking(false);}})();},[]);
  const handleLogin=async e=>{e.preventDefault();setLoggingIn(true);setError("");try{await loginAdmin(username,password);setAuthenticated(true);setPassword("");await refresh();}catch(e){setError(e.message);}finally{setLoggingIn(false);}};
  const handleLogout=async()=>{try{await logoutAdmin();setAuthenticated(false);setStore(emptyStore());}catch(e){setError(e.message);}};
  const remove=async(key,id)=>{if(!window.confirm("Hapus data ini?"))return;try{await api(`/${key}/${id}`,{method:"DELETE"});await refresh();}catch(e){setError(e.message);}};
  const save=async(key,item,id=null)=>{setError("");try{
    let saved;
    if(id){saved=await api(`/${key}/${id}`,{method:"PUT",body:JSON.stringify(fromUi[key](item))});}
    else{saved=await api(`/${key}`,{method:"POST",body:JSON.stringify(fromUi[key](item))});}
    if(item.file && ["news","gallery","drivers"].includes(key)){const fd=new FormData();fd.append("file",item.file);await api(`/media/${key}/${saved.id}`,{method:"POST",body:fd});}
    await refresh();
  }catch(e){setError(e.message);throw e;}};
  if(checking)return <div className="min-h-screen grid place-items-center mono-font">CHECKING ADMIN SESSION...</div>;
  if(!authenticated)return <div className="min-h-screen bg-[#f5f2ec] grid place-items-center p-6"><form onSubmit={handleLogin} className="w-full max-w-md border-[3px] border-black bg-white p-6 shadow-[8px_8px_0_0_#0a0a0a]"><div className="display-font text-3xl mb-1">JPRT / ADMIN</div><p className="mono-font text-xs uppercase text-neutral-500 mb-6">Restricted access</p>{error&&<div className="mb-4 p-3 border-2 border-red-600 bg-red-100 text-red-800">{error}</div>}<Field label="Username"><input autoComplete="username" required className={inputCls} value={username} onChange={e=>setUsername(e.target.value)}/></Field><div className="h-4"/><Field label="Password"><input type="password" autoComplete="current-password" required className={inputCls} value={password} onChange={e=>setPassword(e.target.value)}/></Field><button disabled={loggingIn} className="brut-btn w-full justify-center mt-6">{loggingIn?"SIGNING IN...":"SIGN IN"}</button><Link to="/" className="block text-center mono-font text-xs mt-5 underline">BACK TO PUBLIC SITE</Link></form></div>;
  const tabs=[["news","NEWS",Newspaper],["gallery","GALLERY",ImageIcon],["drivers","DRIVERS",Users],["results","RESULTS",Trophy],["upcoming","UPCOMING",Calendar]];
  const common={onSave:save,onRemove:remove};
  return <div className="min-h-screen bg-[#f5f2ec]">
    <header className="bg-black text-white border-b-[3px] border-black"><div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap gap-3 items-center justify-between"><div><div className="display-font text-2xl">JPRT / ADMIN</div><div className="mono-font text-[11px] uppercase text-neutral-400">Content control panel</div></div><div className="flex gap-3"><button onClick={handleLogout} className="brut-btn-outline !bg-white">LOG OUT</button><Link to="/" className="brut-btn-outline !bg-white"><ArrowLeft className="w-4 h-4"/> BACK TO SITE</Link></div></div></header>
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid md:grid-cols-[220px_1fr] gap-6">
      <aside className="space-y-2">{tabs.map(([id,label,Icon])=><button key={id} onClick={()=>setTab(id)} className={`w-full flex justify-between items-center px-4 py-3 border-[3px] border-black display-font ${tab===id?"bg-[#ff5b1f] shadow-[6px_6px_0_0_#0a0a0a]":"bg-white"}`}><span className="flex gap-2"><Icon className="w-4 h-4"/>{label}</span><span className="mono-font text-xs bg-black text-[#ff5b1f] px-2 py-0.5">{store[id].length}</span></button>)}</aside>
      <section>{error&&<div className="mb-4 p-3 border-[3px] border-red-600 bg-red-100 text-red-800">{error}</div>}
        {tab==="news"&&<NewsAdmin items={store.news} {...common}/>}
        {tab==="gallery"&&<GalleryAdmin items={store.gallery} {...common}/>}
        {tab==="drivers"&&<DriversAdmin items={store.drivers} {...common}/>}
        {tab==="results"&&<RaceAdmin kind="results" items={store.results} drivers={store.drivers} {...common}/>}
        {tab==="upcoming"&&<RaceAdmin kind="upcoming" items={store.upcoming} drivers={store.drivers} {...common}/>}
      </section>
    </div>
  </div>;
}

function NewsAdmin({items,onSave,onRemove}){
 const blank=()=>({title:"",body:"",category:"Race Report",image:"",file:null,date:today()});
 const [form,setForm]=useState(blank),[editId,setEditId]=useState(null),[preview,setPreview]=useState(""),[categoryOpen,setCategoryOpen]=useState(false),[newCategory,setNewCategory]=useState("");
 const categories=[...new Set(["Race Report","Partnership","Signing","Feature",...items.map(x=>x.category).filter(Boolean)])];
 const start=n=>{setEditId(n.id);setForm({...n,image:n.image||"",file:null});setPreview(n.image||"");window.scrollTo({top:0,behavior:"smooth"});};
 const reset=()=>{setEditId(null);setForm(blank());setPreview("");};
 const submit=async e=>{e.preventDefault();if(!form.title||(!form.image&&!form.file&&!editId))return;try{await onSave("news",{...form,excerpt:form.body.slice(0,220)},editId);reset();}catch{}};
 return <div><SectionHeader title="MANAGE NEWS" subtitle="Publish and edit articles"/>
 <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
 <Field label="Title"><input required className={inputCls} value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></Field>
 <Field label="Category"><div className="relative"><button type="button" className={`${inputCls} text-left flex justify-between`} onClick={()=>setCategoryOpen(!categoryOpen)}>{form.category}<span>▾</span></button>{categoryOpen&&<div className="absolute z-20 top-full left-0 right-0 bg-white border-[3px] border-black shadow-lg max-h-56 overflow-auto">{categories.map(c=><button type="button" key={c} onClick={()=>{setForm({...form,category:c});setCategoryOpen(false);}} className="block w-full text-left px-3 py-2 hover:bg-[#ff5b1f]">{c}</button>)}<div className="border-t-[3px] border-black p-2 flex gap-2"><input className={inputCls} placeholder="New category" value={newCategory} onChange={e=>setNewCategory(e.target.value)}/><button type="button" className="brut-btn" onClick={()=>{if(newCategory.trim()){setForm({...form,category:newCategory.trim()});setNewCategory("");setCategoryOpen(false);}}}><Plus className="w-4 h-4"/></button></div></div>}</div></Field>
 <Field label="Date"><input type="date" className={inputCls} value={form.date||""} onChange={e=>setForm({...form,date:e.target.value})}/></Field>
 <Field label="Image URL (optional)"><input className={inputCls} value={form.image||""} onChange={e=>{setForm({...form,image:e.target.value,file:null});setPreview(e.target.value);}}/></Field>
 <Field label="Upload image"><input className={inputCls} type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0]||null;setForm({...form,file,image:""});setPreview(file?URL.createObjectURL(file):"");}}/></Field>
 {(preview||form.image)&&<div className="md:col-span-2"><img src={preview||form.image} className="h-32 object-contain" alt="Preview"/></div>}
 <div className="md:col-span-2"><Field label="Article body"><textarea rows={6} className={inputCls} value={form.body||""} onChange={e=>setForm({...form,body:e.target.value})}/></Field></div>
 <div className="md:col-span-2 flex gap-2"><button className="brut-btn flex-1 justify-center">{editId?"SAVE CHANGES":"PUBLISH ARTICLE"}</button>{editId&&<button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}</div>
 </form>
 <div className="space-y-2">{items.map(n=><ItemRow key={n.id} title={n.title} sub={`${n.category} • ${n.date}`} image={n.image} onEdit={()=>start(n)} onDelete={()=>onRemove("news",n.id)}/>)}</div></div>;
}
function ItemRow({title,sub,image,onEdit,onDelete}){return <div className="border-[3px] border-black bg-white flex gap-3 p-3 items-center">{image&&<img src={image} className="w-16 h-16 object-cover border-2 border-black" alt=""/>}<div className="min-w-0 flex-1"><div className="display-font truncate">{title}</div><div className="mono-font text-[10px] uppercase text-neutral-600">{sub}</div></div><button onClick={onEdit} className="p-2 border-[3px] border-black bg-[#ff5b1f]"><Pencil className="w-4 h-4"/></button><button onClick={onDelete} className="p-2 border-[3px] border-black bg-red-500 text-white"><Trash2 className="w-4 h-4"/></button></div>}

function GalleryAdmin({items,onSave,onRemove}){
 const blank=()=>({src:"",caption:"",event:"",mediaKind:"IMAGE",file:null});const [form,setForm]=useState(blank),[editId,setEditId]=useState(null);
 const start=g=>{setEditId(g.id);setForm({...g,file:null});window.scrollTo({top:0,behavior:"smooth"});};
 const reset=()=>{setEditId(null);setForm(blank());};
 const submit=async e=>{e.preventDefault();if(!form.src&&!form.file&&!editId)return;try{await onSave("gallery",form,editId);reset();}catch{}};
 return <div><SectionHeader title="MANAGE GALLERY" subtitle="Add and edit photos/videos"/><form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
 <Field label="Media type"><select className={inputCls} value={form.mediaKind} onChange={e=>setForm({...form,mediaKind:e.target.value,file:null})}><option value="IMAGE">Image / Photo</option><option value="VIDEO">Video</option></select></Field>
 <Field label="Caption"><input className={inputCls} value={form.caption||""} onChange={e=>setForm({...form,caption:e.target.value})}/></Field><Field label="Event"><input className={inputCls} value={form.event||""} onChange={e=>setForm({...form,event:e.target.value})}/></Field>
 <Field label="Media URL"><input className={inputCls} value={form.src||""} onChange={e=>setForm({...form,src:e.target.value,file:null})}/></Field>
 <Field label="Upload media"><input type="file" className={inputCls} accept={form.mediaKind==="VIDEO"?"video/*":"image/*"} onChange={e=>setForm({...form,file:e.target.files?.[0]||null,src:""})}/></Field>
 <div className="md:col-span-2 flex gap-2"><button className="brut-btn flex-1 justify-center">{editId?"SAVE CHANGES":"ADD TO GALLERY"}</button>{editId&&<button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}</div></form>
 <div className="grid sm:grid-cols-2 gap-3">{items.map(g=><ItemRow key={g.id} title={g.caption||"Untitled media"} sub={`${g.event} • ${g.mediaKind}`} image={g.mediaKind==="IMAGE"?g.src:""} onEdit={()=>start(g)} onDelete={()=>onRemove("gallery",g.id)}/>)}</div></div>;
}

function DriversAdmin({items,onSave,onRemove}){
 const blank=()=>({name:"",nickname:"",number:"",role:"Driver",country:"Indonesia",joined:new Date().getFullYear(),wins:0,podiums:0,poles:0,bio:"",image:"",file:null});
 const [form,setForm]=useState(blank),[editId,setEditId]=useState(null);
 const start=d=>{setEditId(d.id);setForm({...d,file:null});window.scrollTo({top:0,behavior:"smooth"});};
 const reset=()=>{setEditId(null);setForm(blank());};
 const submit=async e=>{e.preventDefault();if(!form.name)return;try{await onSave("drivers",form,editId);reset();}catch{}};
 const fields=["name","nickname","number","role","country","joined","wins","podiums","poles"];
 return <div><SectionHeader title="MANAGE DRIVERS" subtitle="Add and edit team roster"/><form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-3 gap-3 mb-6">
 {fields.map(k=><Field key={k} label={k}><input required={k==="name"} type={["joined","wins","podiums","poles"].includes(k)?"number":"text"} className={inputCls} value={form[k]??""} onChange={e=>setForm({...form,[k]:e.target.value})}/></Field>)}
 <Field label="Image URL"><input className={inputCls} value={form.image||""} onChange={e=>setForm({...form,image:e.target.value,file:null})}/></Field><Field label="Upload photo"><input type="file" accept="image/*" className={inputCls} onChange={e=>setForm({...form,file:e.target.files?.[0]||null,image:""})}/></Field>
 <div className="md:col-span-3"><Field label="Bio"><textarea rows={3} className={inputCls} value={form.bio||""} onChange={e=>setForm({...form,bio:e.target.value})}/></Field></div>
 <div className="md:col-span-3 flex gap-2"><button className="brut-btn flex-1 justify-center">{editId?"SAVE CHANGES":"ADD DRIVER"}</button>{editId&&<button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}</div></form>
 <div className="grid md:grid-cols-2 gap-3">{items.map(d=><ItemRow key={d.id} title={`#${d.number} • ${d.name}`} sub={`${d.role} • ${d.nickname}`} image={d.image} onEdit={()=>start(d)} onDelete={()=>onRemove("drivers",d.id)}/>)}</div></div>;
}

function DriverPicker({drivers,value,onChange}){
 const [open,setOpen]=useState(false),[query,setQuery]=useState("");
 const selected=Array.isArray(value)?value:[];
 const filtered=drivers.filter(d=>`${d.name} ${d.nickname} ${d.number}`.toLowerCase().includes(query.toLowerCase()));
 return <div className="relative"><div className="flex gap-2"><input readOnly className={inputCls} value={selected.join(", ")} placeholder="Select drivers..." onClick={()=>setOpen(!open)}/><button type="button" className="brut-btn" onClick={()=>setOpen(!open)}>SELECT</button></div>
 {open&&<div className="absolute z-30 top-full left-0 right-0 mt-1 bg-white border-[3px] border-black shadow-xl p-3"><div className="flex gap-2 mb-2"><input autoFocus className={inputCls} placeholder="Search driver name..." value={query} onChange={e=>setQuery(e.target.value)}/><button type="button" onClick={()=>setOpen(false)}><X/></button></div><div className="max-h-52 overflow-auto">{filtered.map(d=><label key={d.id} className="flex gap-2 items-center p-2 hover:bg-[#fff0e8]"><input type="checkbox" checked={selected.includes(d.name)} onChange={e=>onChange(e.target.checked?[...selected,d.name]:selected.filter(x=>x!==d.name))}/><span className="display-font">#{d.number} {d.name}</span></label>)}{filtered.length===0&&<p className="p-2 text-sm">Driver tidak ditemukan.</p>}</div><button type="button" className="brut-btn w-full justify-center mt-2" onClick={()=>setOpen(false)}>DONE</button></div>}</div>;
}

function RaceAdmin({kind,items,drivers,onSave,onRemove}){
 const isResult=kind==="results";const blank=()=>({date:today(),event:"",track:"",drivers:[],...(isResult?{car:"",pos:"P1",laps:0}:{series:""})});
 const [form,setForm]=useState(blank),[editId,setEditId]=useState(null);
 const start=x=>{setEditId(x.id);setForm({...x,drivers:Array.isArray(x.drivers)?x.drivers:[]});window.scrollTo({top:0,behavior:"smooth"});};
 const reset=()=>{setEditId(null);setForm(blank());};
 const submit=async e=>{e.preventDefault();if(!form.event)return;try{await onSave(kind,form,editId);reset();}catch{}};
 return <div><SectionHeader title={isResult?"MANAGE RESULTS":"MANAGE UPCOMING"} subtitle={isResult?"Log and edit race finishes":"Schedule and edit future races"}/>
 <form onSubmit={submit} className="border-[3px] border-black bg-white p-5 grid md:grid-cols-2 gap-3 mb-6">
 <Field label="Date"><input type="date" className={inputCls} value={form.date||""} onChange={e=>setForm({...form,date:e.target.value})}/></Field>
 <Field label="Event"><input required className={inputCls} value={form.event} onChange={e=>setForm({...form,event:e.target.value})}/></Field>
 <Field label="Track"><input className={inputCls} value={form.track||""} onChange={e=>setForm({...form,track:e.target.value})}/></Field>
 <Field label="Drivers"><DriverPicker drivers={drivers} value={form.drivers} onChange={v=>setForm({...form,drivers:v})}/></Field>
 {isResult?<><Field label="Car"><input className={inputCls} value={form.car||""} onChange={e=>setForm({...form,car:e.target.value})}/></Field><Field label="Position"><input className={inputCls} value={form.pos||""} onChange={e=>setForm({...form,pos:e.target.value})}/></Field><Field label="Laps"><input type="number" className={inputCls} value={form.laps??0} onChange={e=>setForm({...form,laps:e.target.value})}/></Field></>:<Field label="Series"><input className={inputCls} value={form.series||""} onChange={e=>setForm({...form,series:e.target.value})}/></Field>}
 <div className="md:col-span-2 flex gap-2"><button className="brut-btn flex-1 justify-center">{editId?"SAVE CHANGES":isResult?"LOG RESULT":"ADD RACE"}</button>{editId&&<button type="button" onClick={reset} className="brut-btn-outline">CANCEL</button>}</div></form>
 <div className="space-y-2">{items.map(x=>{const isPast=!isResult&&String(x.date||"").slice(0,10)<today();return <div key={x.id} className="border-[3px] border-black bg-white flex flex-wrap gap-3 items-center p-3"><div className="mono-font text-[11px] w-24">{x.date}</div><div className="flex-1 min-w-40"><div className="display-font">{x.event}</div><div className="mono-font text-[10px] uppercase text-neutral-600">{x.track} • {(x.drivers||[]).join(", ")}</div></div><div className="display-font">{isResult?x.pos:x.series}</div>{!isResult&&isPast&&<span className="px-2 py-1 bg-neutral-800 text-white mono-font text-[10px] uppercase">Sudah lewat</span>}<button onClick={()=>start(x)} className="p-2 border-[3px] border-black bg-[#ff5b1f]"><Pencil className="w-4 h-4"/></button><button onClick={()=>onRemove(kind,x.id)} className="p-2 border-[3px] border-black bg-red-500 text-white"><Trash2 className="w-4 h-4"/></button></div>})}</div></div>;
}
