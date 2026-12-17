'use client';
// components/home/RefreshOnBack.tsx
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function RefreshOnBack() {
  const router = useRouter();
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) router.refresh();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, [router]);
  return null;
}