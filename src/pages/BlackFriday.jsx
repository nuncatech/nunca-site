import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Check, ShoppingCart, Tag, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useNoIndex from '@/hooks/useNoIndex';
import { Aviso, Formulario, PixPagamento } from '@/components/checkout/CheckoutParts';
import { LABS_BF, KITS_BF, CURSOS_BF, BF_NO_AR, BF_ENCERRADA, precoCupomDe } from '@/data/blackFriday';
import {
  api, formatBRL, loadCarrinho, saveCarrinho, toggleItem, totalCarrinho, clearPendingPix, loadPendingPix,
} from '@/lib/checkout';

export const COLECAO = 'black-friday-2026';
const CUPOM_PADRAO = 'BLACKFRIDAY';
// Chave do PIX pendente do carrinho (mesma no formulário e na tela de PIX).
const SLUG_CARRINHO = 'carrinho-' + COLECAO;

function Card({ item, selecionado, onToggle }) {
  return (
    <li className={`rounded-lg border overflow-hidden flex flex-col transition-colors ${selecionado
      ? 'border-primary dark:border-primary-dark ring-2 ring-primary/30 dark:ring-primary-dark/30' : 'border-foreground/10 dark:border-foreground-dark/15'}`}>
      {item.capa && (
        <img src={item.capa} alt="" loading="lazy" className="w-full aspect-[3/1] object-cover bg-muted dark:bg-muted-dark" />
      )}
      <div className="p-4 flex-1">
        <p className="text-xs uppercase tracking-wide text-foreground/70 dark:text-foreground-dark/70">{item.nome}</p>
        <h3 className="mt-1 font-serif font-bold leading-snug text-foreground dark:text-foreground-dark">{item.tema || item.nome}</h3>
        {item.palestrante && <p className="mt-1 text-sm text-foreground/80 dark:text-foreground-dark/80">com {item.palestrante}</p>}
        <p className="mt-2 text-xs text-foreground/70 dark:text-foreground-dark/70">{item.descricao}</p>
        <p className="mt-3 text-sm">
          <span className="line-through text-foreground/60 dark:text-foreground-dark/60">{formatBRL(item.precoCents)}</span>{' '}
          <span className="font-semibold text-primary dark:text-primary-dark">{formatBRL(precoCupomDe(item.slug))}</span>
        </p>
      </div>
      <div className="p-4 pt-0">
        <Button type="button" variant={selecionado ? 'outline' : 'default'} className="w-full h-auto py-2.5"
          onClick={() => onToggle(item.slug)} aria-pressed={selecionado}>
          {selecionado ? <><Check className="h-4 w-4" /> No carrinho · remover</> : <><ShoppingCart className="h-4 w-4" /> Adicionar</>}
        </Button>
      </div>
    </li>
  );
}
Card.propTypes = { item: PropTypes.object.isRequired, selecionado: PropTypes.bool, onToggle: PropTypes.func };

function Resumo({ itens, selecionados, cupomOk, cupomErr, total, totalCheio, onRemover, onFinalizar, onAdicionarTodos, disabled }) {
  const sel = itens.filter((i) => selecionados.includes(i.slug));
  const cupomAplicado = cupomOk && sel.length > 0;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-serif font-bold text-lg">Seu carrinho</h2>
        <span className="text-sm text-foreground/70 dark:text-foreground-dark/70">{sel.length} {sel.length === 1 ? 'item' : 'itens'}</span>
      </div>
      {sel.length === 0 ? (
        <p className="text-sm text-foreground/70 dark:text-foreground-dark/70">Adicione os labs e kits que quiser. Você paga tudo de uma vez.</p>
      ) : (
        <ul className="space-y-1.5 text-sm max-h-48 overflow-auto">
          {sel.map((i) => (
            <li key={i.slug} className="flex items-center justify-between gap-2">
              <span className="truncate">{i.nome}</span>
              <button type="button" onClick={() => onRemover(i.slug)} aria-label={`Remover ${i.nome}`}
                className="shrink-0 text-foreground/60 hover:text-foreground dark:text-foreground-dark/60"><X className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex items-center justify-between border-t border-foreground/10 dark:border-foreground-dark/15 pt-3 text-sm">
        <span className="text-foreground/70 dark:text-foreground-dark/70 inline-flex items-center gap-1"><Tag className="h-4 w-4" /> Cupom {CUPOM_PADRAO}</span>
        <span className={cupomAplicado ? 'text-primary dark:text-primary-dark font-medium' : 'text-foreground/60'}>
          {cupomAplicado ? 'aplicado' : cupomOk ? 'ao escolher um lab' : cupomErr || '—'}
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-foreground/70 dark:text-foreground-dark/70">Total</span>
        <span className="flex items-baseline gap-2">
          {totalCheio > total && (
            <span className="text-sm line-through text-foreground/60 dark:text-foreground-dark/60" data-testid="total-carrinho-cheio">{formatBRL(totalCheio)}</span>
          )}
          <span className="text-2xl font-semibold" data-testid="total-carrinho">{formatBRL(total)}</span>
        </span>
      </div>
      <Button type="button" variant="cta" size="lg" className="w-full" disabled={disabled || sel.length === 0} onClick={onFinalizar}>
        Finalizar compra
      </Button>
      <button type="button" onClick={onAdicionarTodos} disabled={disabled}
        className="w-full text-sm text-accent dark:text-accent-dark hover:underline disabled:opacity-50">Adicionar todos</button>
    </div>
  );
}
Resumo.propTypes = {
  itens: PropTypes.array, selecionados: PropTypes.array, cupomOk: PropTypes.bool, cupomErr: PropTypes.string,
  total: PropTypes.number, totalCheio: PropTypes.number, onRemover: PropTypes.func, onFinalizar: PropTypes.func,
  onAdicionarTodos: PropTypes.func, disabled: PropTypes.bool,
};

export default function BlackFriday() {
  useNoIndex('Black Friday | NUNCA');
  const [searchParams] = useSearchParams();
  const [itens, setItens] = useState(null);
  const [erro, setErro] = useState('');
  const [selecionados, setSelecionados] = useState(() => loadCarrinho(COLECAO));
  const [finalizando, setFinalizando] = useState(false);
  const [pix, setPix] = useState(() => loadPendingPix(SLUG_CARRINHO));
  const finalizarRef = useRef(null);
  const cupom = (searchParams.get('cupom') || CUPOM_PADRAO).toUpperCase();

  // Ao abrir a finalização, leva o formulário para o topo da tela (no desktop ele
  // substitui a grade de labs; a pessoa pode estar rolada lá embaixo).
  useEffect(() => {
    if (!finalizando || typeof window === 'undefined' || window.innerWidth < 1024) return;
    finalizarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [finalizando]);

  useEffect(() => {
    if (BF_ENCERRADA) return undefined;
    let vivo = true;
    api.colecao(COLECAO)
      .then((r) => { if (vivo) setItens(r.itens || []); })
      .catch((e) => { if (vivo) setErro(e.message || 'Não foi possível carregar os labs.'); });
    return () => { vivo = false; };
  }, []);

  useEffect(() => { saveCarrinho(COLECAO, selecionados); }, [selecionados]);

  // Remove do carrinho o que saiu da coleção (ex.: lab inativado).
  useEffect(() => {
    if (!itens) return;
    const validos = new Set(itens.map((i) => i.slug));
    setSelecionados((s) => s.filter((x) => validos.has(x)));
  }, [itens]);

  const cupomOk = cupom === CUPOM_PADRAO;
  const total = useMemo(() => (itens
    ? totalCarrinho(itens, selecionados, { precoItemCents: cupomOk ? precoCupomDe : null })
    : { quantidade: 0, precoCents: 0, precoFinalCents: 0 }), [itens, selecionados, cupomOk]);
  const encerrada = itens && itens.length === 0;
  const labs = useMemo(() => (itens || []).filter((i) => LABS_BF[i.slug]), [itens]);
  const kits = useMemo(() => (itens || []).filter((i) => KITS_BF[i.slug]), [itens]);
  const cursos = useMemo(() => (itens || []).filter((i) => CURSOS_BF[i.slug]), [itens]);

  const produto = useMemo(() => ({
    slug: 'carrinho',
    nome: `Carrinho · ${selecionados.length} ${selecionados.length === 1 ? 'item' : 'itens'}`,
    precoCents: total.precoCents,
    metodos: ['pix', 'cartao'],
    parcelas: [],
  }), [selecionados.length, total.precoCents]);

  if (pix) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-background dark:bg-background-dark">
        <div className="max-w-xl mx-auto">
          <PixPagamento slug={SLUG_CARRINHO} produto={produto} pedido={pix}
            onNovo={() => { clearPendingPix(SLUG_CARRINHO); setPix(null); setFinalizando(false); }} />
        </div>
      </div>
    );
  }

  // Depois do `pix` acima: quem já tinha gerado um PIX ainda enxerga o próprio pagamento.
  if (BF_ENCERRADA) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-background dark:bg-background-dark">
        <div className="max-w-2xl mx-auto">
          <h1 className="mb-6 text-3xl sm:text-4xl font-serif font-bold text-primary dark:text-primary-dark">Black Friday NUNCA</h1>
          <Aviso tipo="info" titulo="A Black Friday acabou">Obrigado por participar. Fique de olho nos próximos labs.</Aviso>
        </div>
      </div>
    );
  }

  const pendentes = selecionados.length > 0 && !cupomOk;

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 px-4 sm:px-6 bg-background dark:bg-background-dark">
      <div className="max-w-6xl mx-auto">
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

        {erro && <Aviso tipo="erro">{erro}</Aviso>}
        {!itens && !erro && (
          <div aria-busy="true">
            <span className="sr-only" role="status">Carregando os labs…</span>
            <ul className="grid sm:grid-cols-2 gap-4 animate-pulse">
              {[0, 1, 2, 3].map((n) => (
                <li key={n} className="rounded-lg border border-foreground/10 dark:border-foreground-dark/15 overflow-hidden">
                  <div className="w-full aspect-[3/1] bg-muted dark:bg-muted-dark" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-1/3 rounded bg-muted dark:bg-muted-dark" />
                    <div className="h-5 w-3/4 rounded bg-muted dark:bg-muted-dark" />
                    <div className="h-4 w-1/2 rounded bg-muted dark:bg-muted-dark" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
        {encerrada && !BF_NO_AR && <Aviso tipo="info" titulo="Em breve">Os labs da Black Friday ainda não estão disponíveis. Volte em instantes.</Aviso>}
        {encerrada && BF_NO_AR && <Aviso tipo="info" titulo="A Black Friday acabou">Obrigado por participar. Fique de olho nos próximos labs.</Aviso>}
        {pendentes && (
          <div className="mb-4"><Aviso tipo="info">Cupom {cupom} não está ativo. Os itens aparecem pelo preço cheio.</Aviso></div>
        )}

        {itens && itens.length > 0 && !finalizando && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
            <div className="space-y-10">
              {labs.length > 0 && (
                <section>
                  <h2 className="mb-4 font-serif text-2xl font-bold text-foreground dark:text-foreground-dark">Labs online · R$ 15 cada</h2>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {labs.map((it) => (
                      <Card key={it.slug} item={{ ...it, ...(LABS_BF[it.slug] || {}), descricao: 'Gravação + materiais por 30 dias' }}
                        selecionado={selecionados.includes(it.slug)}
                        onToggle={(s) => setSelecionados((x) => toggleItem(x, s))} />
                    ))}
                  </ul>
                </section>
              )}
              {cursos.length > 0 && (
                <section>
                  <h2 className="mb-1 font-serif text-2xl font-bold text-foreground dark:text-foreground-dark">Cursos</h2>
                  <p className="mb-4 text-sm text-foreground/70 dark:text-foreground-dark/70">Imersão e ferramentas com desconto da Black Friday.</p>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {cursos.map((it) => (
                      <Card key={it.slug} item={{ ...it, ...(CURSOS_BF[it.slug] || {}), descricao: it.slug.includes('laminas') ? '27 aulas · 8 módulos' : '' }}
                        selecionado={selecionados.includes(it.slug)}
                        onToggle={(s) => setSelecionados((x) => toggleItem(x, s))} />
                    ))}
                  </ul>
                </section>
              )}
              {kits.length > 0 && (
                <section>
                  <h2 className="mb-1 font-serif text-2xl font-bold text-foreground dark:text-foreground-dark">Kits completão · R$ 35 cada</h2>
                  <p className="mb-4 text-sm text-foreground/70 dark:text-foreground-dark/70">Materiais profissionais de cada tema: apostila, guia de consulta, mapas mentais e lâminas de atendimento.</p>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {kits.map((it) => (
                      <Card key={it.slug} item={{ ...it, ...(KITS_BF[it.slug] || {}), descricao: 'Materiais profissionais · acesso permanente' }}
                        selecionado={selecionados.includes(it.slug)}
                        onToggle={(s) => setSelecionados((x) => toggleItem(x, s))} />
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="hidden lg:block sticky top-28 rounded-lg border border-foreground/10 dark:border-foreground-dark/15 p-5 bg-muted dark:bg-muted-dark">
              <Resumo itens={itens} selecionados={selecionados} cupomOk={cupomOk} total={total.precoFinalCents} totalCheio={total.precoCents}
                onRemover={(s) => setSelecionados((x) => x.filter((y) => y !== s))}
                onFinalizar={() => setFinalizando(true)}
                onAdicionarTodos={() => setSelecionados(itens.map((i) => i.slug))} />
            </aside>
          </div>
        )}

        {/* Finalização no desktop: coluna única, para o formulário rolar com a página
            (no painel lateral o "sticky" prendia o rodapé fora da tela). */}
        {itens && itens.length > 0 && finalizando && (
          <div ref={finalizarRef} className="hidden lg:block max-w-xl scroll-mt-28">
            <button type="button" onClick={() => setFinalizando(false)} className="mb-4 text-sm text-accent dark:text-accent-dark hover:underline">
              ← Voltar ao carrinho
            </button>
            <div className="rounded-lg border border-foreground/10 dark:border-foreground-dark/15 p-5 bg-muted dark:bg-muted-dark">
              <FinalizarBox produto={produto} slugs={selecionados} onPix={setPix} />
            </div>
          </div>
        )}
      </div>

      {/* Barra inferior no celular */}
      {itens && itens.length > 0 && !finalizando && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-foreground/10 dark:border-foreground-dark/15 bg-background/95 dark:bg-background-dark/95 backdrop-blur px-4 py-3 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-foreground/70 dark:text-foreground-dark/70">{selecionados.length} {selecionados.length === 1 ? 'item' : 'itens'}</p>
            <p className="font-semibold" data-testid="total-carrinho-mobile">
              {total.precoCents > total.precoFinalCents && (
                <span className="mr-2 text-xs font-normal line-through text-foreground/60 dark:text-foreground-dark/60">{formatBRL(total.precoCents)}</span>
              )}
              {formatBRL(total.precoFinalCents)}
            </p>
          </div>
          <Button type="button" variant="cta" disabled={selecionados.length === 0} onClick={() => setFinalizando(true)}>Finalizar</Button>
        </div>
      )}
      {itens && itens.length > 0 && finalizando && (
        <div className="lg:hidden fixed inset-0 z-50 overflow-auto bg-background dark:bg-background-dark px-4 py-6">
          <button type="button" onClick={() => setFinalizando(false)} className="mb-4 text-sm text-accent dark:text-accent-dark hover:underline">← Voltar ao carrinho</button>
          <FinalizarBox produto={produto} slugs={selecionados} onPix={setPix} />
        </div>
      )}
    </div>
  );
}

// Finalização: reusa o formulário do checkout com os itens do carrinho.
function FinalizarBox({ produto, slugs, onPix }) {
  return (
    <div className="space-y-4">
      <Formulario slug={SLUG_CARRINHO} itens={slugs} produto={produto} cupomInicial={CUPOM_PADRAO} onPix={onPix} />
    </div>
  );
}
FinalizarBox.propTypes = { produto: PropTypes.object, slugs: PropTypes.array, onPix: PropTypes.func };
