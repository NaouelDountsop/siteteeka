import KitCard from '../components/KitCard';
import { useKits } from '../hooks/useKits';

export default function Kits() {
  const { kits, error } = useKits();
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Nos kits solaires</h1>
      <p className="mt-3 max-w-2xl text-night/75">Chaque kit contient les panneaux, les batteries et l’onduleur. Dites-nous ce que vous voulez alimenter, nous vous orientons.</p>
      {error && <p role="alert" className="mt-6 text-red-700">Les kits ne se chargent pas. Vérifiez que l’API est lancée.</p>}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {kits?.map((k, index) => <KitCard key={k.id} kit={k} index={index} />)}
      </div>
    </section>
  );
}
