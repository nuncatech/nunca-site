import { useLocation } from 'react-router-dom';
import { faixaAtiva } from '@/lib/campanha';
import { BF } from '@/data/blackFriday';
import { XMAS } from '@/data/xmas';

// Faixa de campanha no topo do site, num lugar só: a primeira campanha no ar (ligada e antes do
// fim), menos na própria página e no checkout. O Header e o layout usam o mesmo hook para descer
// a altura dela (h-9 = 36px → top-9 / pt-9). Devolve a campanha ou null.
const CAMPANHAS = [XMAS, BF];

export default function useFaixaCampanha() {
  const { pathname } = useLocation();
  return faixaAtiva(CAMPANHAS, pathname);
}
