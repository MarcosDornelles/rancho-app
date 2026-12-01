import { useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'

type Step = 'email' | 'code'

export function Login() {
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function sendLink(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { emailRedirectTo: window.location.origin, shouldCreateUser: true },
    })
    setBusy(false)
    if (error) setError(traduz(error.message))
    else setStep('code')
  }

  async function verifyCode(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const { error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code.trim(),
      type: 'email',
    })
    setBusy(false)
    if (error) setError(traduz(error.message))
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-6 p-6">
      <div className="text-center">
        <img src="/favicon.svg" alt="" className="mx-auto mb-3 size-16" />
        <h1 className="text-2xl font-bold">Rancho</h1>
        <p className="text-sm text-slate-500">A compra do mês, sem surpresa no caixa.</p>
      </div>

      {step === 'email' ? (
        <form onSubmit={sendLink} className="flex flex-col gap-3">
          <label className="text-sm font-medium" htmlFor="email">
            Seu e-mail
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 text-base outline-none focus:border-green-700"
            placeholder="voce@exemplo.com"
          />
          <button disabled={busy} className="btn-primary">
            {busy ? 'Enviando…' : 'Enviar link de acesso'}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} className="flex flex-col gap-3">
          <p className="text-sm text-slate-600">
            Enviamos um e-mail para <b>{email}</b>. Toque no link <b>ou</b> digite o código aqui
            (use o código se o app estiver instalado na tela inicial).
          </p>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6,10}"
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            className="rounded-xl border border-slate-300 px-4 py-3 text-center text-2xl tracking-[0.4em] outline-none focus:border-green-700"
            placeholder="000000"
          />
          <button disabled={busy} className="btn-primary">
            {busy ? 'Verificando…' : 'Entrar'}
          </button>
          <button type="button" onClick={() => setStep('email')} className="text-sm text-slate-500 underline">
            Trocar e-mail / reenviar
          </button>
        </form>
      )}

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    </main>
  )
}

function traduz(msg: string): string {
  if (/rate limit|security purposes/i.test(msg)) return 'Muitas tentativas. Aguarde um minuto e tente de novo.'
  if (/expired|invalid/i.test(msg)) return 'Código inválido ou expirado.'
  if (/fetch|network/i.test(msg)) return 'Sem conexão. Tente de novo quando tiver sinal.'
  return msg
}
