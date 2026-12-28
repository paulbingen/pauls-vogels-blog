import BirdCard from '@/components/BirdCard';
import { birdNotes } from '@/data/sample-data';

export default function VogelsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🐦 Pauls Vogels</h1>
        <p className="text-gray-600">
          Mijn persoonlijke vogelnotities - bijgehouden uit mijn Evernote notitieboek
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
        <p className="text-blue-800 text-sm">
          💡 <strong>Info:</strong> Deze notities worden normaal gesproken automatisch gesynchroniseerd
          vanuit mijn Evernote notitieboek. Voor deze demo gebruiken we voorbeeld data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {birdNotes.map((bird) => (
          <BirdCard key={bird.id} bird={bird} />
        ))}
      </div>
    </div>
  );
}
