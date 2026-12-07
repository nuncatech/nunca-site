import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';
import useFaixaCampanha from '@/hooks/useFaixaCampanha';

// Faixa da campanha no topo do site (Black Friday, Xmas Sale…). Some sozinha no fim da campanha
// e não aparece na página da campanha nem no checkout. A regra fica em useFaixaCampanha.
export default function BannerCampanha() {
  const c = useFaixaCampanha();
  if (!c) return null;
  return (
    <div className="fixed top-0 inset-x-0 z-[60] h-9 flex items-center bg-cta text-cta-foreground text-sm">
      <Link to={c.rota} className="flex w-full items-center justify-center gap-2 px-4 font-medium hover:underline">
        <Tag className="h-4 w-4" aria-hidden="true" /> {c.faixa}
      </Link>
    </div>
  );
}
