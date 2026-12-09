"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function AdminLogin() {
  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    if (!supabase) { setError("A conexão com o Supabase não está configurada."); setLoading(false); return; }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError("E-mail ou senha inválidos. Confira o acesso cadastrado no Supabase."); setLoading(false); return; }
    router.replace("/admin"); router.refresh();
  }
  return <main className="admin-page"><form className="admin-card" onSubmit={submit}>
    <span className="admin-mark">JR</span><p className="eyebrow">ARTE COM PEDRARIA</p>
    <h1>Acesso administrativo</h1><p>Entre com o e-mail e a senha da administradora.</p>
    <label className="admin-field">E-mail<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} /></label>
    <label className="admin-field">Senha<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
    {error && <p className="admin-error">{error}</p>}
    <button className="admin-submit" disabled={loading}>{loading?"Entrando...":"Entrar"}</button>
    <a href="/">← Voltar para a loja</a>
  </form></main>;
}
