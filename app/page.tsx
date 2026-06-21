import { createIncident, updateIncidentStatus } from '@/src/actions/incident.actions';
import { db } from '@/src/db';
import { incidents } from '@/src/db/schema';
import { desc } from 'drizzle-orm';

export default async function Home() {
  // On interroge la base de données directement ici.
  // On trie par date de création décroissante (le plus récent en premier).
  const allIncidents = await db.select().from(incidents).orderBy(desc(incidents.createdAt));

  return (
    <main className="min-h-screen bg-white text-neutral-900 p-8 md:p-24 font-sans">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Colonne de Gauche : Le Formulaire */}
        <div>
          <header className="mb-12 border-b border-neutral-200 pb-6">
            <h1 className="text-3xl font-light tracking-tight">OpsTrack</h1>
            <p className="text-neutral-500 mt-2 text-sm">Système de signalement d'incidents</p>
          </header>

          <section>
            <h2 className="text-lg font-medium mb-6">Déclarer une nouvelle crise</h2>
            <form action={createIncident} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="title" className="text-sm font-medium text-neutral-700">Titre de l'incident</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  className="border border-neutral-300 rounded-none px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                  placeholder="Ex: Panne serveur de production"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="description" className="text-sm font-medium text-neutral-700">Description détaillée</label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={4}
                  className="border border-neutral-300 rounded-none px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition-colors resize-none"
                  placeholder="Décrivez les symptômes et l'impact..."
                />
              </div>

              <button
                type="submit"
                className="bg-black text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors self-start"
              >
                Soumettre le rapport
              </button>
            </form>
          </section>
        </div>

        {/* Colonne de Droite : Le Registre (Log) des Incidents */}
        <div>
          <header className="mb-12 border-b border-neutral-200 pb-6 md:mt-0 mt-12">
            <h2 className="text-xl font-light tracking-tight">Registre des opérations</h2>
            <p className="text-neutral-500 mt-2 text-sm">{allIncidents.length} incident(s) enregistré(s)</p>
          </header>

          <div className="flex flex-col gap-4">
            {allIncidents.length === 0 ? (
              <p className="text-sm text-neutral-500 italic">Aucun incident à signaler.</p>
            ) : (
              allIncidents.map((incident) => (
                <article key={incident.id} className="border border-neutral-200 p-5 flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-base">{incident.title}</h3>
                    <span className={`text-xs font-medium border px-2 py-1 uppercase tracking-wider ${incident.status === 'SIGNALÉ' ? 'border-red-300 text-red-700 bg-red-50' :
                      incident.status === 'EN_COURS' ? 'border-amber-300 text-amber-700 bg-amber-50' :
                        'border-green-300 text-green-700 bg-green-50'
                      }`}>
                      {incident.status}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {incident.description}
                  </p>
                  <div className="mt-4 flex gap-3 border-t border-neutral-100 pt-4">
                    {incident.status === 'SIGNALÉ' && (
                      <form action={updateIncidentStatus.bind(null, incident.id, 'EN_COURS')}>
                        <button type='submit' className='text-xs border border-neutral-800 px-4 py-2 hover:bg-neutral-800 hover:text-white transition-colors'>
                          Prendre en charge
                        </button>
                      </form>
                    )}

                    {incident.status === 'EN_COURS' && (
                      <form action={updateIncidentStatus.bind(null, incident.id, 'RÉSOLU')}>
                        <button type='submit' className='text-xs border border-neutral-800 px-4 py-2 hover:bg-neutral-800 hover:text-white transition-colors'>
                          Marquer comme résolu
                        </button>
                      </form>
                    )}
                  </div>
                  <footer className="text-xs text-neutral-400 mt-2">
                    Signalé le {incident.createdAt.toLocaleDateString('fr-FR')} à {incident.createdAt.toLocaleTimeString('fr-FR')}
                  </footer>
                </article>
              ))
            )}
          </div>
        </div>

      </div>
    </main>
  );
}