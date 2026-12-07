import test from 'node:test';
import assert from 'node:assert/strict';
import { campanhaNoAr, faixaAtiva } from './campanha.js';
import { totalCarrinho } from './checkout.js';
import { BF } from '../data/blackFriday.js';
import { XMAS, LABS_XMAS, KITS_XMAS, CURSOS_XMAS, precoCupomXmas } from '../data/xmas.js';

const em = (iso) => new Date(iso).getTime();

test('Xmas Sale fica no ar até 25/12 23:59 (Brasília) e sai sozinha depois', () => {
  assert.equal(campanhaNoAr(XMAS, em('2026-12-07T12:00:00-03:00')), true);
  assert.equal(campanhaNoAr(XMAS, em('2026-12-25T23:59:00-03:00')), true);
  assert.equal(campanhaNoAr(XMAS, em('2026-12-26T00:00:00-03:00')), false);
  assert.equal(campanhaNoAr({ ...XMAS, noAr: false }, em('2026-12-10T12:00:00-03:00')), false);
  assert.equal(campanhaNoAr({ ...XMAS, inicio: '2026-12-10T00:00:00-03:00' }, em('2026-12-09T23:00:00-03:00')), false);
});

test('faixa do topo: Xmas no ar, escondida na própria página e no checkout; BF não volta', () => {
  const agora = em('2026-12-10T12:00:00-03:00');
  assert.equal(faixaAtiva([BF, XMAS], '/', agora), XMAS);
  assert.equal(faixaAtiva([BF, XMAS], '/xmas', agora), null);
  assert.equal(faixaAtiva([BF, XMAS], '/checkout/antropo-360', agora), null);
  assert.equal(faixaAtiva([BF, XMAS], '/', em('2026-12-26T09:00:00-03:00')), null);
});

test('Xmas: itens da Black Friday sem Nutrição de Precisão nem labs presenciais', () => {
  assert.equal(Object.keys(LABS_XMAS).length, 8);
  assert.ok(Object.keys(LABS_XMAS).every((s) => s.startsWith('lab-online-')));
  assert.equal(Object.keys(KITS_XMAS).length, 12);
  assert.deepEqual(Object.keys(CURSOS_XMAS).sort(), ['imersao-nutricao-bariatrica', 'laminas-atendimento-bariatrico']);
  assert.equal(CURSOS_XMAS['nutricao-precisao'], undefined);
});

test('Xmas: preços com o cupom (labs R$ 15, kits R$ 35, cursos com preço próprio)', () => {
  assert.equal(precoCupomXmas('lab-online-maio'), 1500);
  assert.equal(precoCupomXmas('kit-completo-glp1'), 3500);
  assert.equal(precoCupomXmas('laminas-atendimento-bariatrico'), 8350);
  assert.equal(precoCupomXmas('imersao-nutricao-bariatrica'), 26700);
  const itens = [
    { slug: 'lab-online-maio', precoCents: 3000 },
    { slug: 'kit-completo-glp1', precoCents: 7000 },
    { slug: 'imersao-nutricao-bariatrica', precoCents: 29700 },
  ];
  assert.deepEqual(totalCarrinho(itens, itens.map((i) => i.slug), { precoItemCents: precoCupomXmas }),
    { quantidade: 3, precoCents: 39700, precoFinalCents: 31700 });
});
