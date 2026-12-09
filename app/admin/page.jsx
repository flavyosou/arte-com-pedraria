import Link from "next/link";

export const metadata = { title: "Administração | Arte com Pedraria" };

export default function AdminPage() {
  return <main className="admin-page">
    <div className="admin-card">
      <span className="admin-mark">JR</span>
      <p className="eyebrow">ÁREA DA LOJA</p>
      <h1>Painel administrativo</h1>
      <p>Esta área será conectada ao acesso exclusivo da administradora e ao cadastro de produtos.</p>
      <div className="admin-status">Próxima etapa: configurar Supabase (banco de dados, fotos e autenticação).</div>
      <Link href="/">← Voltar para a loja</Link>
    </div>
  </main>;
}
