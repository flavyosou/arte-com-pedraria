"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

const empty = { name:"", description:"", price:"", category_id:"", is_active:true, is_featured:false, sort_order:0, image_url:"" };
export default function AdminPage() {
  const router=useRouter();
  const [session,setSession]=useState(null), [products,setProducts]=useState([]), [categories,setCategories]=useState([]);
  const [form,setForm]=useState(empty), [editing,setEditing]=useState(null), [file,setFile]=useState(null);
  const [busy,setBusy]=useState(false), [message,setMessage]=useState("");
  useEffect(()=>{ if(!supabase){setMessage("Configure as variáveis do Supabase na Vercel.");return;}
    supabase.auth.getSession().then(({data})=>{if(!data.session){router.replace("/admin/login");return;}setSession(data.session);load();});
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>{if(!s)router.replace("/admin/login");});
    return ()=>subscription.unsubscribe();
  },[]);
  async function load(){
    const [p,c]=await Promise.all([supabase.from("products").select("*,categories(id,name)").order("sort_order"),supabase.from("categories").select("*").order("name")]);
    if(p.error)setMessage("Erro ao carregar produtos: "+p.error.message);else setProducts(p.data||[]);
    if(c.error)setMessage("Erro ao carregar categorias: "+c.error.message);else setCategories(c.data||[]);
  }
  function edit(p){setEditing(p.id);setForm({name:p.name||"",description:p.description||"",price:p.price??"",category_id:p.category_id||"",is_active:p.is_active,is_featured:p.is_featured,sort_order:p.sort_order||0,image_url:p.image_url||""});setFile(null);window.scrollTo({top:0,behavior:"smooth"});}
  async function save(e){
    e.preventDefault();if(!supabase)return;setBusy(true);setMessage("");
    try{
      let image_url=form.image_url;
      if(file){const ext=file.name.split(".").pop().toLowerCase();const path=`${Date.now()}-${crypto.randomUUID()}.${ext}`;
        const up=await supabase.storage.from("produtos").upload(path,file,{upsert:false,contentType:file.type});
        if(up.error)throw up.error;
        image_url=supabase.storage.from("produtos").getPublicUrl(path).data.publicUrl;
      }
      const payload={name:form.name.trim(),description:form.description.trim(),price:form.price===""?null:Number(form.price),category_id:form.category_id||null,is_active:form.is_active,is_featured:form.is_featured,sort_order:Number(form.sort_order)||0,image_url,updated_at:new Date().toISOString()};
      const result=editing?await supabase.from("products").update(payload).eq("id",editing):await supabase.from("products").insert(payload);
      if(result.error)throw result.error;
      setMessage("Produto salvo com sucesso.");setForm(empty);setEditing(null);setFile(null);await load();
    }catch(err){setMessage("Não foi possível salvar: "+err.message);}finally{setBusy(false);}
  }
  async function remove(id){if(!confirm("Excluir este produto do catálogo?"))return;const {error}=await supabase.from("products").delete().eq("id",id);setMessage(error?"Erro ao excluir: "+error.message:"Produto excluído.");if(!error)load();}
  async function logout(){await supabase.auth.signOut();router.replace("/admin/login");}
  if(!session)return <main className="admin-page"><div className="admin-card">Verificando acesso...</div></main>;
  return <main className="admin-dashboard"><header><div><span className="admin-mark">JR</span><h1>Painel da loja</h1><p>Cadastre e atualize os produtos do catálogo.</p></div><div className="admin-head-actions"><a href="/" target="_blank">Ver loja ↗</a><button onClick={logout}>Sair</button></div></header>
    {message&&<p className="admin-message">{message}</p>}
    <form className="admin-form" onSubmit={save}><h2>{editing?"Editar produto":"Adicionar produto"}</h2>
      <label>Nome do produto<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
      <label>Descrição<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
      <div className="admin-form-row"><label>Preço (R$)<input type="number" min="0" step="0.01" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Deixe vazio para consultar"/></label>
      <label>Categoria<select value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}><option value="">Selecione</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label></div>
      <label>Foto do produto<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
      {form.image_url&&!file&&<p className="admin-current-image">Foto atual cadastrada. Selecione outra para substituir.</p>}
      <div className="admin-checks"><label><input type="checkbox" checked={form.is_active} onChange={e=>setForm({...form,is_active:e.target.checked})}/> Produto ativo</label><label><input type="checkbox" checked={form.is_featured} onChange={e=>setForm({...form,is_featured:e.target.checked})}/> Em destaque</label></div>
      <div className="admin-form-actions"><button className="admin-submit" disabled={busy}>{busy?"Salvando...":"Salvar produto"}</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setForm(empty);setFile(null);}}>Cancelar edição</button>}</div>
    </form>
    <section className="admin-products"><h2>Produtos cadastrados ({products.length})</h2>{products.map(p=><article key={p.id}><div className="admin-product-thumb">{p.image_url?<img src={p.image_url} alt=""/>:"JR"}</div><div className="admin-product-details"><b>{p.name}</b><small>{p.categories?.name||"Sem categoria"} · {p.is_active?"Ativo":"Oculto"}</small></div><button onClick={()=>edit(p)}>Editar</button><button className="admin-delete" onClick={()=>remove(p.id)}>Excluir</button></article>)}</section>
  </main>;
}
