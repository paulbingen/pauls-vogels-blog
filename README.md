# 🐦 Pauls Vogels

Een persoonlijke blog over vogels spotten, fotografie en de Nederlandse natuur.

## Over dit project

Deze website is gebouwd met:
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Features

- 📝 **Blog** - Schrijf en beheer blogposts over vogelavonturen
- 🐦 **Pauls Vogels** - Persoonlijke vogelnotities (gepland: Evernote integratie)
- 💬 **Reacties** - Bezoekers kunnen reageren op blogposts
- 🏷️ **Categorieën & Tags** - Organiseer content
- 🎛️ **Admin Dashboard** - Beheer alle content op één plek

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## Project structuur

```
src/
├── app/           # Next.js App Router pagina's
│   ├── admin/     # Admin dashboard
│   ├── blog/      # Blog overzicht en detail
│   ├── vogels/    # Pauls Vogels pagina
│   └── over/      # Over mij pagina
├── components/    # Herbruikbare React componenten
├── data/          # Voorbeeld data (straks: database/Evernote)
└── types/         # TypeScript definities
```

## Toekomstige plannen

- [ ] Evernote integratie voor vogelnotities
- [ ] Database voor persistente opslag
- [ ] Authenticatie voor admin
- [ ] Afbeelding upload voor vogels
- [ ] Deployment naar Vercel

---

Gemaakt met ❤️ door Paul
