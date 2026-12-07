import useNoIndex from '@/hooks/useNoIndex';
import CarrinhoCampanha from '@/components/campanha/CarrinhoCampanha';
import { LABS_BF, KITS_BF, CURSOS_BF, BF_NO_AR, BF_ENCERRADA, precoCupomDe } from '@/data/blackFriday';

export const COLECAO = 'black-friday-2026';

// Fora do componente: o carrinho recarrega a coleção quando `secoes` muda.
const SECOES = [
  { id: 'labs', titulo: 'Labs online · R$ 15 cada', mapa: LABS_BF, descricao: () => 'Gravação + materiais por 30 dias' },
  {
    id: 'cursos', titulo: 'Cursos', subtitulo: 'Imersão e ferramentas com desconto da Black Friday.', mapa: CURSOS_BF,
    descricao: (slug) => (slug.includes('laminas') ? '27 aulas · 8 módulos' : ''),
  },
  {
    id: 'kits', titulo: 'Kits completão · R$ 35 cada', mapa: KITS_BF, descricao: () => 'Materiais profissionais · acesso permanente',
    subtitulo: 'Materiais profissionais de cada tema: apostila, guia de consulta, mapas mentais e lâminas de atendimento.',
  },
];

const ACABOU = { nome: 'Black Friday NUNCA', titulo: 'A Black Friday acabou', texto: 'Obrigado por participar. Fique de olho nos próximos labs.' };
const EM_BREVE = BF_NO_AR ? { titulo: ACABOU.titulo, texto: ACABOU.texto }
  : { titulo: 'Em breve', texto: 'Os labs da Black Friday ainda não estão disponíveis. Volte em instantes.' };

const CABECALHO = (
  <header className="mb-8 max-w-2xl">
    <p className="text-xs uppercase tracking-wide text-accent dark:text-accent-dark">Black Friday NUNCA</p>
    <h1 className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-primary dark:text-primary-dark">
      Labs a R$ 15, kits a R$ 35 e cursos com desconto
    </h1>
    <p className="mt-3 text-foreground/80 dark:text-foreground-dark/80">
      Monte seu carrinho com o que quiser e pague tudo de uma vez, por PIX ou cartão. O cupom BLACKFRIDAY entra sozinho:
      labs online (reprise) a R$ 15, kits completão a R$ 35 e cursos com desconto. O lab online dá acesso à gravação e aos
      materiais por 30 dias; os kits completão são materiais profissionais para consultar no dia a dia.
    </p>
    <p className="mt-2 text-sm text-foreground/70 dark:text-foreground-dark/70">Promoção válida até 30/11/2026.</p>
  </header>
);

export default function BlackFriday() {
  useNoIndex('Black Friday | NUNCA');
  return (
    <CarrinhoCampanha colecao={COLECAO} cupom="BLACKFRIDAY" precoCupomDe={precoCupomDe} secoes={SECOES}
      encerrada={BF_ENCERRADA} cabecalho={CABECALHO} avisoEncerrada={ACABOU} avisoEmBreve={EM_BREVE} />
  );
}
