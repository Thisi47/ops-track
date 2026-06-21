'use client';

import dynamic from 'next/dynamic';

// L'import dynamique avec ssr: false est maintenant en sécurité dans un Client Component
const Map = dynamic(() => import('./IncidentMap'), {
    ssr: false,
    loading: () => <div className="h-100 bg-neutral-100 animate-pulse border border-neutral-300" />
});

// On type rapidement la propriété pour rassurer TypeScript
export default function MapWrapper({ incidents }: { incidents: any[] }) {
    return <Map incidents={incidents} />;
}