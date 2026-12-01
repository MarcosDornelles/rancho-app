export const TZ = 'America/Sao_Paulo'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Dinheiro sempre em centavos (int). */
export function formatCents(cents: number): string {
  return brl.format(cents / 100)
}
