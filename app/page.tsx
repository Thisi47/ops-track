import { createIncident, updateIncidentStatus } from '@/src/actions/incident.actions';
import { db } from '@/src/db';
import { incidents } from '@/src/db/schema';
import { desc } from 'drizzle-orm';

// On importe notre nouveau Wrapper au lieu de la carte directement
import MapWrapper from '@/src/components/MapWrapper';

export default async function Home() {
  const allIncidents = await db.select().from(incidents).orderBy(desc(incidents.createdAt));

  return (
    <main className="min-h-screen bg-white text-neutral-900 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto">

        {/* En-tête Puriste */}
        <header className="mb-12 border-b border-neutral-200 pb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-light tracking-tighter uppercase">OpsTrack <span className="text-sm font-medium tracking-normal text-neutral-400 ml-2">v1.0</span></h1>
            <p className="text-neutral-500 mt-2 text-sm max-w-md italic">Système de commandement et de coordination d'incidents critiques.</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-light">{allIncidents.length}</span>
            <p className="text-[10px] uppercase tracking-widest text-neutral-400">Événements actifs</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* COLONNE GAUCHE (4/12) : FORMULAIRE */}
          <div className="lg:col-span-4">
            <section className="sticky top-12">
              <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-l-2 border-black pl-3">Nouveau Signalement</h2>
              <form action={createIncident} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Nature de l'incident</label>
                  <input name="title" required className="border-b border-neutral-300 py-2 focus:border-black outline-none transition-colors text-sm" placeholder="Titre concis..." />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase font-bold text-neutral-500">Détails opérationnels</label>
                  <textarea name="description" required rows={8} className="border border-neutral-200 p-3 focus:border-black outline-none transition-colors text-sm resize-none" placeholder="Description des faits..." />
                </div>

                {/* GÉOLOCALISATION : Champs simplifiés pour le prototype */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-500">Latitude</label>
                    <input name="latitude" type="text" className="border-b border-neutral-300 py-1 focus:border-black outline-none text-xs" placeholder="12.1131" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase font-bold text-neutral-500">Longitude</label>
                    <input name="longitude" type="text" className="border-b border-neutral-300 py-1 focus:border-black outline-none text-xs" placeholder="15.0491" />
                  </div>
                </div>

                <button type="submit" className="bg-black text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-all mt-4">
                  Transmettre au centre de contrôle
                </button>
              </form>
            </section>
          </div>

          {/* COLONNE DROITE (8/12) : CARTE & LOGS */}
          <div className="lg:col-span-8 flex flex-col gap-12">

            {/* LA CARTE */}
            <section>
              <h2 className="text-[10px] font-bold uppercase tracking-widest mb-4 text-neutral-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> Localisation en temps réel
              </h2>
              <MapWrapper incidents={allIncidents} />
            </section>

            {/* LE FLUX DE DONNÉES */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest mb-8 border-l-2 border-black pl-3">Registre des interventions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {allIncidents.map((incident) => (
                  <article key={incident.id} className="group border border-neutral-200 p-6 hover:border-black transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-neutral-400 font-mono">#{incident.id.toString().padStart(4, '0')}</span>
                        <h3 className="font-bold text-sm leading-tight group-hover:underline">{incident.title}</h3>
                      </div>
                      <span className={`text-[9px] font-bold px-2 py-1 border ${incident.status === 'SIGNALÉ' ? 'border-red-200 text-red-600' :
                        incident.status === 'EN_COURS' ? 'border-amber-200 text-amber-600' : 'border-green-200 text-green-600'
                        }`}>
                        {incident.status}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-500 mb-6 line-clamp-3 leading-relaxed">
                      {incident.description}
                    </p>

                    <div className="flex flex-col gap-4">
                      {incident.status !== 'RÉSOLU' && (
                        <form action={updateIncidentStatus.bind(null, incident.id, incident.status === 'SIGNALÉ' ? 'EN_COURS' : 'RÉSOLU')}>
                          <button type="submit" className="w-full border border-black py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                            {incident.status === 'SIGNALÉ' ? 'Assigner une équipe' : 'Clôturer l\'incident'}
                          </button>
                        </form>
                      )}

                      <div className="text-[9px] text-neutral-400 font-mono flex justify-between uppercase border-t border-neutral-100 pt-3 mt-1">
                        <span>OPÉRATEUR : {incident.authorId.substring(0, 8)}...</span>
                        <span>{incident.createdAt.toLocaleDateString()} | {incident.latitude}, {incident.longitude}</span>
                      </div>
                    </div>
                    <div className="text-[9px] text-neutral-400 font-mono flex justify-between uppercase border-t border-neutral-100 pt-3 mt-1">
                      <span>OPÉRATEUR : {incident.authorId.substring(0, 8)}...</span>
                      <span>{incident.createdAt.toLocaleDateString()} | {incident.latitude}, {incident.longitude}</span>
                    </div>
                    <div className="text-[9px] text-neutral-300 font-mono flex justify-between uppercase">
                      <span>{incident.createdAt.toLocaleDateString()}</span>
                      <span>{incident.latitude}, {incident.longitude}</span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

        </div>
      </div >
    </main >
  );
}