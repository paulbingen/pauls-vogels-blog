import { Post, BirdNote, Category, Comment } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Vogels spotten',
    slug: 'vogels-spotten',
    description: 'Mijn avonturen in de natuur op zoek naar bijzondere vogels',
  },
  {
    id: '2',
    name: 'Fotografie',
    slug: 'fotografie',
    description: "Tips en trucs voor vogel fotografiegrafie",
  },
  {
    id: '3',
    name: 'Natuur',
    slug: 'natuur',
    description: 'Over de Nederlandse natuur en biodiversiteit',
  },
  {
    id: '4',
    name: 'Technologie',
    slug: 'technologie',
    description: 'Over deze website en hoe hij gemaakt is',
  },
];

export const posts: Post[] = [
  {
    id: '1',
    title: 'Mijn eerste IJsvogel gespot!',
    slug: 'mijn-eerste-ijsvogel-gespot',
    excerpt:
      'Na maandenlang Searching was het eindelijk zover: mijn eerste IJsvogel! Een magisch moment aan de oevers van de河.',
    content: `
      Na maandenlang zoeken was het eindelijk zover: mijn eerste IJsvogel!

      Het was een vroege ochtend in april. Ik stond al een uur stil bij de水kant, gewapend met mijn verrekijker en camera. Plotseling schoot er een blauwbliksem voorbij - zo snel dat ik eerst dacht dat het een verkleurd blad was.

      Maar nee, het was hij echt: de IJsvogel (Alcedo atthis). Met zijn felblauwe veren en oranje borst is het een van de mooiste vogels van Nederland.

      ## Tips voor het spotten van IJsvogels

      - Ga vroeg in de ochtend of laat in de middag
      - Zoek naar slowmoving water met overdhangende takken
      - Heb geduld - ze kunnen lang stilzitten
      - Leer hun roep herkennen

      Heb jij ook een IJsvogel gespot? Deel je ervaring in de reacties!
    `,
    coverImage: '/images/ijsvogel.jpg',
    publishedAt: '2024-03-15T10:00:00Z',
    author: 'Paul',
    categories: ['vogels-spotten'],
    tags: ['ijsvogel', 'water', 'fotografie', 'beginner'],
    published: true,
  },
  {
    id: '2',
    title: 'De beste verrekijkers voor beginners',
    slug: 'beste-verrekijkers-voor-beginners',
    excerpt:
      'Welke verrekijker koop je als je net begint met vogels spotten? Ik test vijf modellen in verschillende prijsklassen.',
    content: `
      Als beginner in de vogelwereld kan de keuze voor een verrekijker overweldigend zijn. Er zijn honderden modellen, van €50 tot €2000.

      Na maanden onderzoek en testen, hier zijn mijn bevindingen:

      ## Budget optie: Nikon Prostaff P3 8x42 (€150)
      - Lichtgewicht
      - Heldere beeldkwaliteit voor de prijs
      - Goede keuze voor beginners

      ## Middenklasse: Zeiss Terra ED 8x42 (€450)
      - Uitstekende beeldscherpte
      - Robuust en waterdicht
      - Mijn persoonlijke favoriet

      ## Premium: Swarovski EL 8x32 (€1800)
      - Fenomenale beeldkwaliteit
      - Very licht en compact
      - Voor de serieuze vogelaar

      Wat is jouw ervaring met verrekijkers?
    `,
    coverImage: '/images/verrekijker.jpg',
    publishedAt: '2024-03-10T14:30:00Z',
    author: 'Paul',
    categories: ['vogels-spotten', 'fotografie'],
    tags: ['verrekijker', 'uitrusting', 'beginner', 'reviews'],
    published: true,
  },
  {
    id: '3',
    title: 'Waarom ik deze blog ben begonnen',
    slug: 'waarom-ik-deze-blog-ben-begonnen',
    excerpt:
      'Een persoonlijke introductie: wie ik ben, waarom ik van vogels hou, en wat je op deze blog kunt verwachten.',
    content: `
      Welkom op mijn blog!

      Mijn naam is Paul en ik ben al mijn hele leven gefascineerd door vogels. Wat begon als een Kindheit-hobby is uitgegroeid tot een passie waar ik dagelijks mee bezig ben.

      ## Waarom deze blog?

      Ik merkte dat ik mijn ervaringen en kennis graag wilde delen. Niet alleen de schöne momenten, maar ook de lessen die ik heb geleerd.

      Op deze blog vind je:
      - Mijn vogelavonturen in de Nederlandse natuur
      - Fotografie tips en trucs
      - Reviews van uitrusting
      - Mijn digitale vogelnotities (via Evernote integratie)

      ## Pauls Vogels

      Speciaal voor deze blog houd ik een digitaal notitieboek bij van alle vogels die ik spot. Deze notities vind je in het blok "Pauls Vogels" op de homepage.

      Ik hoop dat je net zoveel plezier beleeft aan het lezen als ik aan het schrijven!
    `,
    coverImage: '/images/welcome.jpg',
    publishedAt: '2024-03-01T09:00:00Z',
    author: 'Paul',
    categories: ['natuur'],
    tags: ['introductie', 'welkom', 'over-mij'],
    published: true,
  },
];

export const birdNotes: BirdNote[] = [
  {
    id: '1',
    species: 'IJsvogel',
    scientificName: 'Alcedo atthis',
    date: '2024-03-15',
    location: 'Oevers van de Amstel, Amsterdam',
    notes:
      'Eerste waarneming ooit! Zat stil op een tak boven het water, dook plots naar een visje. Prachtig blauw/oranje kleuren. Bleef ongeveer 10 minuten in beeld.',
    tags: ['eerste-waarneming', 'water', 'prachtig'],
  },
  {
    id: '2',
    species: 'Havik',
    scientificName: 'Accipiter gentilis',
    date: '2024-03-12',
    location: 'Amsterdamse Bos',
    notes:
      'Een imposante roofvogel hoog in de lucht cirkelend boven de bomen. Duidelijk te herkennen aan de brede vleugels en lange staart. Waarschijnlijk op jacht.',
    tags: ['roofvogel', 'bos', 'jacht'],
  },
  {
    id: '3',
    species: 'Pimpelmees',
    scientificName: 'Cyanistes caeruleus',
    date: '2024-03-10',
    location: 'Vondelpark, Amsterdam',
    notes:
      'Een groepje van至少 5 pimpelmezen actief foeragerend in de bomen. Zeer acrobatisch, hingen ondersteboven aan takjes. Mooi geel met blauw petje.',
    tags: ['tuinvogels', 'acrobatisch', 'groep'],
  },
  {
    id: '4',
    species: 'Groene Specht',
    scientificName: 'Picus viridis',
    date: '2024-03-08',
    location: 'Amsterdamse Bos',
    notes:
      'De kenmerkende lach heard voordat ik hem zag. Zat op een oude eik, pikte naar insecten in de schors. Groene veren vallen minder op tussen de bladeren.',
    tags: ['specht', 'bos', 'geluid'],
  },
  {
    id: '5',
    species: 'Fuut',
    scientificName: 'Podiceps cristatus',
    date: '2024-03-05',
    location: 'Nieuwe Meer, Amsterdam',
    notes:
      'Prachtig koppel futen gezien tijdens hun baltsdans. Ze geven planten aan elkaar door en maken mooie geluiden. Elegant op het water.',
    tags: ['water', 'balts', 'koppel'],
  },
];

export const comments: Comment[] = [
  {
    id: '1',
    postId: '1',
    author: 'Anna',
    content: 'Wat een prachtig moment moet dat zijn geweest! Gefeliciteerd met je eerste IJsvogel! 🎉',
    createdAt: '2024-03-15T12:30:00Z',
    approved: true,
  },
  {
    id: '2',
    postId: '1',
    author: 'Mark',
    content: 'Ik zoek ook al maanden naar een IJsvogel. Heb je nog meer tips voor locaties?',
    createdAt: '2024-03-15T14:15:00Z',
    approved: true,
  },
  {
    id: '3',
    postId: '2',
    author: 'Sophie',
    content: 'Dank voor de review! De Zeiss Terra staat nu bovenaan mijn lijstje.',
    createdAt: '2024-03-11T09:45:00Z',
    approved: true,
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug && post.published);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return posts.filter((post) => post.categories.includes(categorySlug) && post.published);
}

export function getCommentsByPostId(postId: string): Comment[] {
  return comments.filter((comment) => comment.postId === postId && comment.approved);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
  return Array.from(tags).sort();
}
