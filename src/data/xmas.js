// Xmas Sale NUNCA 2026: mesmos labs online (reprise), kits completão e cursos da Black Friday,
// menos a Nutrição de Precisão e as Lâminas de Atendimento Bariátrico (tiradas em 07/12). Preço e disponibilidade vêm do n8n (coleção `xmas-2026` na aba
// `produtos`); o desconto é o cupom XMASSALE (aba `cupons`, tipo preco_item). Aqui é só apresentação.
// A página e a faixa saem do ar sozinhas depois de `fim`; o cupom também vence no servidor (valido_ate).
import { LABS_BF, KITS_BF, CURSOS_BF } from './blackFriday.js';
import { precoCupom } from '../lib/campanha.js';

export const XMAS = {
  noAr: true,
  fim: '2026-12-25T23:59:59-03:00',
  colecao: 'xmas-2026',
  cupom: 'XMASSALE',
  rota: '/xmas',
  faixa: 'Xmas Sale NUNCA: labs a R$ 15 e kits a R$ 35 · até 25/12',
};

const pick = (obj, ok) => Object.fromEntries(Object.entries(obj).filter(([slug]) => ok(slug)));

// Só os labs online (reprise) estão à venda; os presenciais ficam inativos na planilha.
export const LABS_XMAS = pick(LABS_BF, (s) => s.startsWith('lab-online-'));
export const KITS_XMAS = { ...KITS_BF };
export const CURSOS_XMAS = pick(CURSOS_BF, (s) => s === 'imersao-nutricao-bariatrica');

// Espelha a coluna `precos` do cupom XMASSALE (labs no `valor` = R$ 15).
export const PRECOS_XMAS = {
  ...Object.fromEntries(Object.keys(KITS_XMAS).map((s) => [s, 3500])),
  'imersao-nutricao-bariatrica': 26700,
};
export const precoCupomXmas = precoCupom(PRECOS_XMAS, 1500);
