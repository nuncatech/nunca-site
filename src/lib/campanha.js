// Regras de data das campanhas com carrinho (Black Friday, Xmas Sale…). Puras, testadas em campanha.test.js.

// No ar = ligada no código (`noAr`) e dentro da janela [inicio, fim]. `inicio` é opcional.
export function campanhaNoAr(c, agora = Date.now()) {
  if (!c || !c.noAr) return false;
  if (c.inicio && agora < new Date(c.inicio).getTime()) return false;
  return agora <= new Date(c.fim).getTime();
}

// Faixa do topo: a primeira campanha no ar, menos na própria página e nas de checkout
// (para não competir com o carrinho). Devolve a campanha ou null.
export function faixaAtiva(campanhas, pathname, agora = Date.now()) {
  const c = campanhas.find((x) => x.faixa && campanhaNoAr(x, agora));
  if (!c) return null;
  if (pathname === c.rota || pathname.startsWith('/checkout/')) return null;
  return c;
}

// Preço de cada item com o cupom, espelhando a coluna `precos` do cupom no n8n:
// `precos` (slug → centavos) quando o item tem preço próprio, senão `padraoCents`.
export const precoCupom = (precos, padraoCents) => (slug) => precos[slug] ?? padraoCents;
