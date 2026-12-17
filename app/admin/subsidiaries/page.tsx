// app/admin/subsidiaries/page.tsx
'use client';

import Link from 'next/link';

const subsidiaries = [
  { name: 'Ayiikos Eng.', href: '/admin/ayiikos', desc: 'Engineering & Construction', icon: 'fas fa-hard-hat' },
  { name: 'Hiba Trading', href: '/admin/hiba', desc: 'Trade & Logistics', icon: 'fas fa-store' },
  { name: 'Mocha Ent.', href: '/admin/mocha', desc: 'Marine & Transport', icon: 'fas fa-ship' },
  { name: 'Rabbai Agro', href: '/admin/rabbai', desc: 'Agriculture', icon: 'fas fa-seedling' },
  { name: 'Alubol Mining', href: '/admin/alubol', desc: 'Responsible Mining', icon: 'fas fa-gem' },
];

export default function SubsidiariesPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Subsidiaries</h1>
        <p className="mt-1 text-sm text-gray-500">
          Overview and management of all RAHAM Group subsidiaries.
        </p>
      </div>
      
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subsidiaries.map((sub) => (
          <Link
            key={sub.name}
            href={sub.href}
            className="group flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <i className={`${sub.icon} text-lg`} aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-gray-900 group-hover:text-primary">
              {sub.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">{sub.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}