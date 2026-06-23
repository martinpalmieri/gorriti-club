import Link from 'next/link';

import { routes } from '@/lib/routes';
import { siteConfig } from '@/lib/constants';

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href={routes.home} className="text-lg font-semibold">
          {siteConfig.name}
        </Link>

        <nav>
          <Link href={routes.juntadas} className="text-sm underline-offset-4 hover:underline">
            Juntadas
          </Link>
        </nav>
      </div>
    </header>
  );
}
