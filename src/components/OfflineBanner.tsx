import { useOnline } from '../lib/useOnline'

export function OfflineBanner() {
  const online = useOnline()
  if (online) return null
  return (
    <div className="sticky top-0 z-50 bg-amber-500 px-4 py-1 text-center text-sm font-medium text-white">
      Sem sinal — usando dados salvos no aparelho
    </div>
  )
}
