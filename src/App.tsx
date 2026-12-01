import { Login } from './auth/Login'
import { useAuth } from './auth/context'
import { OfflineBanner } from './components/OfflineBanner'
import { supabase, supabaseConfigured } from './lib/supabase'

export default function App() {
  const { session, loading } = useAuth()

  if (!supabaseConfigured) {
    return (
      <main className="p-6 text-center text-red-700">
        Configuração ausente: defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.
      </main>
    )
  }

  return (
    <>
      <OfflineBanner />
      {loading ? (
        <main className="grid min-h-dvh place-items-center text-slate-500">Carregando…</main>
      ) : session ? (
        <Home email={session.user.email ?? ''} />
      ) : (
        <Login />
      )}
    </>
  )
}

function Home({ email }: { email: string }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Rancho</h1>
        <button onClick={() => supabase.auth.signOut()} className="text-sm text-slate-500 underline">
          Sair
        </button>
      </header>
      <p className="text-slate-600">
        Logado como <b>{email}</b>.
      </p>
      <p className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
        Setup ok. Próximo passo: criar a casa (household) e convidar quem mora com você.
      </p>
    </main>
  )
}
