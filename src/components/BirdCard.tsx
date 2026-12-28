import { BirdNote } from '@/types';

interface BirdCardProps {
  bird: BirdNote;
}

export default function BirdCard({ bird }: BirdCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{bird.species}</h3>
          <p className="text-sm text-gray-500 italic">{bird.scientificName}</p>
        </div>
        <span className="text-2xl">🐦</span>
      </div>

      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <div className="flex items-center space-x-2">
          <span>📅</span>
          <time dateTime={bird.date}>
            {new Date(bird.date).toLocaleDateString('nl-NL', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
        </div>
        <div className="flex items-center space-x-2">
          <span>📍</span>
          <span>{bird.location}</span>
        </div>
      </div>

      <p className="text-gray-700 text-sm mb-4">{bird.notes}</p>

      <div className="flex flex-wrap gap-2">
        {bird.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
