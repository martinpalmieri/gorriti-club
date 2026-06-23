import Link from 'next/link';

import { routes } from '@/lib/routes';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <p className="mb-3 text-sm tracking-wide text-neutral-500 uppercase">Gorriti Club</p>

      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight">
        Juntadas, talleres y actividades culturales en Málaga.
      </h1>

      <p className="mt-4 max-w-2xl text-lg text-neutral-700">
        Reservá plaza para las próximas actividades de Gorriti.
      </p>

      <Link
        href={routes.juntadas}
        className="mt-8 inline-flex rounded-md bg-black px-5 py-3 text-sm font-medium text-white"
      >
        Ver juntadas
      </Link>
    </div>
  );
}
