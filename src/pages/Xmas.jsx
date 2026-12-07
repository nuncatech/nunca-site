import { Gift, Sparkles } from 'lucide-react';
import useNoIndex from '@/hooks/useNoIndex';
import CarrinhoCampanha from '@/components/campanha/CarrinhoCampanha';
import { campanhaNoAr } from '@/lib/campanha';
import { XMAS, LABS_XMAS, KITS_XMAS, CURSOS_XMAS, precoCupomXmas } from '@/data/xmas';

// Xmas Sale NUNCA (até 25/12/2026): mesmo carrinho da Black Friday, com a arte de Natal.
// Cores da arte: papel #ecebe6, tinta #1d1d1b e vermelho #c8352b.

// Fora do componente: o carrinho recarrega a coleção quando `secoes` muda.
const SECOES = [
  { id: 'labs', titulo: 'Labs online · R$ 15 cada', mapa: LABS_XMAS, descricao: () => 'Gravação + materiais por 30 dias' },
  {
    id: 'cursos', titulo: 'Cursos', subtitulo: 'Imersão e ferramentas com desconto de Natal.', mapa: CURSOS_XMAS,
    descricao: (slug) => (slug.includes('laminas') ? '27 aulas · 8 módulos' : ''),
  },
  {
    id: 'kits', titulo: 'Kits completão · R$ 35 cada', mapa: KITS_XMAS, descricao: () => 'Materiais profissionais · acesso permanente',
    subtitulo: 'Materiais profissionais de cada tema: apostila, guia de consulta, mapas mentais e lâminas de atendimento.',
  },
];

const TEMA = {
  secao: 'font-serif text-2xl font-bold text-foreground dark:text-foreground-dark underline decoration-[#c8352b] decoration-4 underline-offset-8',
  cardSelecionado: 'border-[#c8352b] ring-2 ring-[#c8352b]/30',
  preco: 'font-semibold text-[#c8352b] dark:text-[#ff7b6e]',
};

const ACABOU = { nome: 'Xmas Sale NUNCA', titulo: 'A Xmas Sale acabou', texto: 'Obrigado por participar. Boas festas e fique de olho nos próximos labs.' };
const EM_BREVE = { titulo: 'Em breve', texto: 'Os itens da Xmas Sale ainda não estão disponíveis. Volte em instantes.' };

// Quadriculado vermelho dos cantos da arte.
const xadrez = {
  backgroundColor: '#c8352b',
  backgroundImage: 'linear-gradient(rgba(255,255,255,.55) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,.55) 1.5px, transparent 1.5px)',
  backgroundSize: '22px 22px',
};

const CABECALHO = (
  <header className="relative mb-10 overflow-hidden rounded-2xl bg-[#ecebe6] text-[#1d1d1b] ring-1 ring-black/5 shadow-sm">
    <div aria-hidden="true" className="absolute -left-12 -top-12 h-24 w-36 -rotate-12 opacity-90" style={xadrez} />
    <div aria-hidden="true" className="absolute -right-12 -bottom-10 h-24 w-52 rotate-6 opacity-90 hidden lg:block" style={xadrez} />
    <div className="relative grid lg:grid-cols-[1fr_320px] items-center">
      <picture className="lg:order-2 block">
        <source srcSet="/images/xmas-sale.webp" type="image/webp" />
        <img src="/images/xmas-sale.jpg" width="720" height="1280"
          alt="Xmas Sale: Papai Noel de óculos escuros e gorro vermelho"
          className="w-full aspect-[9/7] lg:aspect-[9/14] object-cover object-[50%_6%] lg:object-center" />
      </picture>
      <div className="p-6 sm:p-10">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#c8352b]">
          <Sparkles className="h-4 w-4" aria-hidden="true" /> Xmas Sale NUNCA
        </p>
        <h1 className="mt-3 text-3xl sm:text-5xl font-serif font-bold leading-tight text-[#1d1d1b] dark:text-[#1d1d1b]">
          Labs a R$ 15, kits a R$ 35 e cursos com desconto
        </h1>
        <p className="mt-4 max-w-xl text-[#1d1d1b]/80">
          Um presente de Natal para a sua prática: monte o carrinho com o que quiser e pague tudo de uma vez, por PIX ou
          cartão. O cupom XMASSALE entra sozinho: labs online (reprise) a R$ 15, kits completão a R$ 35 e cursos com desconto.
          O lab online dá acesso à gravação e aos materiais por 30 dias; os kits completão são materiais profissionais para
          consultar no dia a dia.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c8352b] px-4 py-1.5 font-semibold text-white">
            <Gift className="h-4 w-4" aria-hidden="true" /> Até 25/12/2026
          </span>
          <span className="rounded-full border border-[#1d1d1b]/20 px-4 py-1.5 text-[#1d1d1b]/80">Cupom XMASSALE aplicado sozinho</span>
        </div>
      </div>
    </div>
  </header>
);

export default function Xmas() {
  useNoIndex('Xmas Sale | NUNCA');
  return (
    <CarrinhoCampanha colecao={XMAS.colecao} cupom={XMAS.cupom} precoCupomDe={precoCupomXmas} secoes={SECOES}
      encerrada={!campanhaNoAr(XMAS)} cabecalho={CABECALHO} avisoEncerrada={ACABOU} avisoEmBreve={EM_BREVE} tema={TEMA} />
  );
}
