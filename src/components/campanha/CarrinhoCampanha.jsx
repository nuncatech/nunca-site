import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropTypes from 'prop-types';
import { Check, ShoppingCart, Tag, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Aviso, Formulario, PixPagamento } from '@/components/checkout/CheckoutParts';
import {
  api, formatBRL, loadCarrinho, saveCarrinho, toggleItem, totalCarrinho, clearPendingPix, loadPendingPix,
} from '@/lib/checkout';

// Página de campanha com carrinho (Black Friday, Xmas Sale…): vários itens de uma coleção da aba
// `produtos`, cupom aplicado sozinho e um pagamento só (PIX ou cartão). O preço e a disponibilidade
// vêm sempre do n8n; `secoes` diz como apresentar cada item e `precoCupomDe` espelha o cupom.

const TEMA_PADRAO = {
  secao: 'font-serif text-2xl font-bold text-foreground dark:text-foreground-dark',
  cardSelecionado: 'border-primary dark:border-primary-dark ring-2 ring-primary/30 dark:ring-primary-dark/30',
  preco: 'font-semibold text-primary dark:text-primary-dark',
  painel: 'rounded-lg border border-foreground/10 dark:border-foreground-dark/15 p-5 bg-muted dark:bg-muted-dark',
};

function Card({ item, selecionado, onToggle, precoCents, tema }) {
  return (
    <li className={`rounded-lg border overflow-hidden flex flex-col transition-colors bg-background dark:bg-background-dark ${selecionado
      ? tema.cardSelecionado : 'border-foreground/10 dark:border-foreground-dark/15'}`}>
      {item.capa && (
        <img src={item.capa} alt="" loading="lazy" className="w-full aspect-[3/1] object-cover bg-muted dark:bg-muted-dark" />
      )}
      <div className="p-4 flex-1">
        <p className="text-xs uppercase tracking-wide text-foreground/70 dark:text-foreground-dark/70">{item.nome}</p>
        <h3 className="mt-1 font-serif font-bold leading-snug text-foreground dark:text-foreground-dark">{item.tema || item.nome}</h3>
        {item.palestrante && <p className="mt-1 text-sm text-foreground/80 dark:text-foreground-dark/80">com {item.palestrante}</p>}
        {item.descricao && <p className="mt-2 text-xs text-foreground/70 dark:text-foreground-dark/70">{item.descricao}</p>}
        <p className="mt-3 text-sm">
          <span className="line-through text-foreground/60 dark:text-foreground-dark/60">{formatBRL(item.precoCents)}</span>{' '}
          <span className={tema.preco}>{formatBRL(precoCents)}</span>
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
Card.propTypes = {
  item: PropTypes.object.isRequired, selecionado: PropTypes.bool, onToggle: PropTypes.func, precoCents: PropTypes.number, tema: PropTypes.object,
};

function Resumo({ itens, selecionados, cupom, cupomOk, total, totalCheio, onRemover, onFinalizar, onAdicionarTodos, disabled }) {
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
        <span className="text-foreground/70 dark:text-foreground-dark/70 inline-flex items-center gap-1"><Tag className="h-4 w-4" /> Cupom {cupom}</span>
        <span className={cupomAplicado ? 'text-primary dark:text-primary-dark font-medium' : 'text-foreground/60'}>
          {cupomAplicado ? 'aplicado' : cupomOk ? 'ao escolher um item' : '—'}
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
  itens: PropTypes.array, selecionados: PropTypes.array, cupom: PropTypes.string, cupomOk: PropTypes.bool,
  total: PropTypes.number, totalCheio: PropTypes.number, onRemover: PropTypes.func, onFinalizar: PropTypes.func,
  onAdicionarTodos: PropTypes.func, disabled: PropTypes.bool,
};

export default function CarrinhoCampanha({
  colecao, cupom: cupomPadrao, precoCupomDe, secoes, encerrada, cabecalho, avisoEncerrada, avisoEmBreve, tema: temaProp,
}) {
  const tema = { ...TEMA_PADRAO, ...(temaProp || {}) };
  const slugCarrinho = 'carrinho-' + colecao; // chave do PIX pendente (formulário e tela de PIX)
  const [searchParams] = useSearchParams();
  const [itens, setItens] = useState(null);
  const [erro, setErro] = useState('');
  const [selecionados, setSelecionados] = useState(() => loadCarrinho(colecao));
  const [finalizando, setFinalizando] = useState(false);
  const [pix, setPix] = useState(() => loadPendingPix(slugCarrinho));
  const finalizarRef = useRef(null);
  const cupom = (searchParams.get('cupom') || cupomPadrao).toUpperCase();

  // Ao abrir a finalização, leva o formulário para o topo da tela (no desktop ele
  // substitui a grade de itens; a pessoa pode estar rolada lá embaixo).
  useEffect(() => {
    if (!finalizando || typeof window === 'undefined' || window.innerWidth < 1024) return;
    finalizarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [finalizando]);

  useEffect(() => {
    if (encerrada) return undefined;
    let vivo = true;
    api.colecao(colecao)
      .then((r) => {
        // Só entra o que a página sabe apresentar (ex.: um curso que ficou na coleção mas saiu da campanha).
        const conhecidos = (r.itens || []).filter((i) => secoes.some((s) => s.mapa[i.slug]));
        if (vivo) setItens(conhecidos);
      })
      .catch((e) => { if (vivo) setErro(e.message || 'Não foi possível carregar os itens.'); });
    return () => { vivo = false; };
  }, [colecao, encerrada, secoes]);

  useEffect(() => { saveCarrinho(colecao, selecionados); }, [colecao, selecionados]);

  // Remove do carrinho o que saiu da coleção (ex.: item inativado).
  useEffect(() => {
    if (!itens) return;
    const validos = new Set(itens.map((i) => i.slug));
    setSelecionados((s) => s.filter((x) => validos.has(x)));
  }, [itens]);

  const cupomOk = cupom === cupomPadrao;
  const total = useMemo(() => (itens
    ? totalCarrinho(itens, selecionados, { precoItemCents: cupomOk ? precoCupomDe : null })
    : { quantidade: 0, precoCents: 0, precoFinalCents: 0 }), [itens, selecionados, cupomOk, precoCupomDe]);
  const vazia = itens && itens.length === 0;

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
          <PixPagamento slug={slugCarrinho} produto={produto} pedido={pix}
            onNovo={() => { clearPendingPix(slugCarrinho); setPix(null); setFinalizando(false); }} />
        </div>
      </div>
    );
  }

  // Depois do `pix` acima: quem já tinha gerado um PIX ainda enxerga o próprio pagamento.
  if (encerrada) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 bg-background dark:bg-background-dark">
        <div className="max-w-2xl mx-auto">
          <h1 className="mb-6 text-3xl sm:text-4xl font-serif font-bold text-primary dark:text-primary-dark">{avisoEncerrada.nome}</h1>
          <Aviso tipo="info" titulo={avisoEncerrada.titulo}>{avisoEncerrada.texto}</Aviso>
        </div>
      </div>
    );
  }

  const pendentes = selecionados.length > 0 && !cupomOk;
  const alternar = (s) => setSelecionados((x) => toggleItem(x, s));

  return (
    <div className="min-h-screen pt-24 pb-28 lg:pb-16 px-4 sm:px-6 bg-background dark:bg-background-dark">
      <div className="max-w-6xl mx-auto">
        {cabecalho}

        {erro && <Aviso tipo="erro">{erro}</Aviso>}
        {!itens && !erro && (
          <div aria-busy="true">
            <span className="sr-only" role="status">Carregando os itens…</span>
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
        {vazia && <Aviso tipo="info" titulo={avisoEmBreve.titulo}>{avisoEmBreve.texto}</Aviso>}
        {pendentes && (
          <div className="mb-4"><Aviso tipo="info">Cupom {cupom} não está ativo. Os itens aparecem pelo preço cheio.</Aviso></div>
        )}

        {itens && itens.length > 0 && !finalizando && (
          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">
            <div className="space-y-10">
              {secoes.map((s) => {
                const lista = itens.filter((i) => s.mapa[i.slug]);
                if (!lista.length) return null;
                return (
                  <section key={s.id}>
                    <h2 className={`${s.subtitulo ? 'mb-1' : 'mb-4'} ${tema.secao}`}>{s.titulo}</h2>
                    {s.subtitulo && <p className="mb-4 text-sm text-foreground/70 dark:text-foreground-dark/70">{s.subtitulo}</p>}
                    <ul className="grid sm:grid-cols-2 gap-4">
                      {lista.map((it) => (
                        <Card key={it.slug} item={{ ...it, ...s.mapa[it.slug], descricao: s.descricao ? s.descricao(it.slug) : '' }}
                          precoCents={cupomOk ? Math.min(it.precoCents, precoCupomDe(it.slug)) : it.precoCents}
                          selecionado={selecionados.includes(it.slug)} onToggle={alternar} tema={tema} />
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>

            <aside className={`hidden lg:block sticky top-28 ${tema.painel}`}>
              <Resumo itens={itens} selecionados={selecionados} cupom={cupom} cupomOk={cupomOk} total={total.precoFinalCents} totalCheio={total.precoCents}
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
            <div className={tema.painel}>
              <Formulario slug={slugCarrinho} itens={selecionados} produto={produto} cupomInicial={cupomPadrao} onPix={setPix} />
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
          <Formulario slug={slugCarrinho} itens={selecionados} produto={produto} cupomInicial={cupomPadrao} onPix={setPix} />
        </div>
      )}
    </div>
  );
}
CarrinhoCampanha.propTypes = {
  colecao: PropTypes.string.isRequired,
  cupom: PropTypes.string.isRequired,
  precoCupomDe: PropTypes.func.isRequired,
  secoes: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string, titulo: PropTypes.string, subtitulo: PropTypes.string, mapa: PropTypes.object, descricao: PropTypes.func,
  })).isRequired,
  encerrada: PropTypes.bool,
  cabecalho: PropTypes.node,
  avisoEncerrada: PropTypes.shape({ nome: PropTypes.string, titulo: PropTypes.string, texto: PropTypes.node }),
  avisoEmBreve: PropTypes.shape({ titulo: PropTypes.string, texto: PropTypes.node }),
  tema: PropTypes.object,
};
