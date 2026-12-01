# Rancho App
App para planejar a compra mensal: estoque de casa, lista do mês, modo mercado (total no carrinho vs. orçamento), scanner de código de barras, importação de NFC-e e histórico de preços. Compartilhado entre pessoas da mesma casa. Usado no celular, dentro do mercado, com sinal fraco.

## Stack
React + Vite + TypeScript estrito + Tailwind (mobile-first) · PWA com vite-plugin-pwa · offline com Dexie (IndexedDB) → sync Supabase · Supabase (Postgres, Auth com magic link, Realtime, Edge Functions) · @zxing/browser para EAN-13 e QR · deploy na Vercel.

## Schema
households(id, name, created_at)
household_members(household_id, user_id, role owner|member)
stores(id, household_id, name, city)
products(id, household_id, name, brand, ean, category, unit, default_qty)
stock(product_id PK, qty numeric, min_qty numeric, updated_at)
shopping_lists(id, household_id, ref_month date, budget_cents int, status planejando|comprando|fechada, store_id, closed_at)
list_items(id, list_id, product_id, qty numeric, unit_price_cents int, in_cart bool, note)
price_history(id, product_id, store_id, price_cents int, paid_at date, source manual|nfce)
receipts(id, household_id, store_id, access_key char(44) UNIQUE, total_cents int, issued_at, raw jsonb)

## Regras
- Dinheiro sempre em centavos (int), nunca float.
- RLS em todas as tabelas: acesso só para membros do household.
- O repositório é PÚBLICO: nunca fazer commit de .env ou de segredos. No front, só VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY. Nunca usar service_role no front.
- Offline-first: grava no Dexie primeiro e sincroniza depois; em conflito, vence o updated_at mais recente.
- NFC-e só via Edge Function (CORS e parsing no servidor); a chave de 44 dígitos é única.
- pt-BR, BRL, fuso America/Sao_Paulo.
- Migrações em supabase/migrations/*.sql, sempre com RLS e policies.

## Roadmap
1. Setup (Vite, TS, Tailwind, PWA, cliente Supabase, login por magic link)
2. Schema + RLS + household com convite
3. Produtos + estoque
4. Lista do mês + modo mercado (offline)
5. Scanner EAN (Open Food Facts como fallback de nome)
6. Importação de NFC-e (Edge Function, começando pela minha UF)
7. Histórico e gráficos

## Como trabalhar comigo
- Ultra-direto, sem enrolação. Explique só o indispensável para segurança ou funcionamento.
- Edite os arquivos você mesmo; rode build e lint e corrija os erros antes de enviar.
- Commit e push a cada feature pronta, com mensagem curta em pt-BR.
- Ao terminar: o que mudou em 1 linha + o que eu testo no celular + o que preciso fazer em painel externo (Supabase/Vercel), passo a passo.
- Só me pergunte o que é decisão minha (visual, regra de negócio). Detalhe técnico, decida.
