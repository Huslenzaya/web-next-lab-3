import { YellowBookInput } from '@lab-3/contract'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const rawYellowBooks = [
  {
    id: '776b3f2e-ce3a-4a0d-90a8-36d58222178a',
    title: 'A Taste of Mongolia',
    author: 'J. Bat',
    year: 2001,
    category: 'travel',
    price: 52.38,
    imageUrl: 'https://picsum.photos/seed/yellow1/400/300',
    description:
      'A culinary journey through Mongolia’s breathtaking landscapes, historical sites, and cultural landmarks.',
    location: { lat: 47.91, lng: 106.91 },
  },
  {
    id: '2b3527c8-2e1d-4bda-9b2e-8df74a65ea74',
    title: 'Feasts of the Great Khan',
    author: 'A. Tuvshin',
    year: 2002,
    category: 'fiction',
    price: 31.82,
    imageUrl: 'https://picsum.photos/seed/yellow2/400/300',
    description:
      'A historical fiction novel set during the rise of the Mongol Empire, exploring its extravagant feasts and the adventures of Genghis Khan.',
    location: { lat: 47.92, lng: 106.92 },
  },
  {
    id: 'c84bdd43-49fc-49d8-9393-56dc9e471742',
    title: 'The Gourmet Science of Ecosystems',
    author: 'N. Enkh',
    year: 2003,
    category: 'science',
    price: 12.38,
    imageUrl: 'https://picsum.photos/seed/yellow3/400/300',
    description:
      'An in-depth analysis of ecosystems through the lens of sustainability and conservation, served with a side of scientific knowledge.',
    location: { lat: 47.93, lng: 106.93 },
  },
  {
    id: '41d0aa62-7136-41b9-8a19-17575123d3c2',
    title: 'Tales from Childhood’s Kitchen',
    author: 'D. Sukhbaatar',
    year: 2004,
    category: 'kids',
    price: 47.78,
    imageUrl: 'https://picsum.photos/seed/yellow4/400/300',
    description:
      'A beautifully illustrated children’s book that explores the magic and adventure of childhood, with a recipe for imagination.',
    location: { lat: 47.94, lng: 106.94 },
  },
  {
    id: '1aeddca0-af18-4ec1-9813-939646c57334',
    title: 'History on a Plate',
    author: 'J. Bat',
    year: 2005,
    category: 'history',
    price: 92.21,
    imageUrl: 'https://picsum.photos/seed/yellow5/400/300',
    description:
      'A comprehensive exploration of Mongolia’s rich history, served with a side of ancient knowledge and modern insights.',
    location: { lat: 47.95, lng: 106.95 },
  },
  {
    id: '5649ed16-10ff-434e-aa34-992ff7747a25',
    title: 'Exploring the Steppe: A Traveler’s Menu',
    author: 'A. Tuvshin',
    year: 2006,
    category: 'travel',
    price: 44.26,
    imageUrl: 'https://picsum.photos/seed/yellow6/400/300',
    description:
      'A guide to the expansive Mongolian steppe, covering its people, wildlife, and ecosystems, with recipes from the land.',
    location: { lat: 47.96, lng: 106.96 },
  },
  {
    id: '12a3f72e-3dbb-4b8a-93f2-68f0293c3803',
    title: 'Masterpieces of Modern Art: The Art of Taste',
    author: 'K. Rahman',
    year: 2010,
    category: 'arts',
    price: 85.5,
    imageUrl: 'https://picsum.photos/seed/yellow7/400/300',
    description:
      'A collection of essays and analyses on the most iconic works of modern art, seasoned with cultural significance.',
    location: { lat: 48.12, lng: 5.84 },
  },
  {
    id: '99a6c47f-7d57-4e67-82ab-90a47f1f1eaf',
    title: 'Tech Innovations on the Menu',
    author: 'F. Chan',
    year: 2015,
    category: 'technology',
    price: 109.99,
    imageUrl: 'https://picsum.photos/seed/yellow8/400/300',
    description:
      'An exploration of transformative technological innovations, served with a side of their impacts on modern society.',
    location: { lat: 52.52, lng: 13.405 },
  },
  {
    id: 'bcb1a91d-5199-4563-b874-f2d67c342944',
    title: 'Business Strategies for a Feast',
    author: 'S. Aylward',
    year: 2018,
    category: 'business',
    price: 102.1,
    imageUrl: 'https://picsum.photos/seed/yellow9/400/300',
    description:
      'A comprehensive guide to understanding business strategies, from startups to global corporations, served in digestible courses.',
    location: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: 'c0c47b23-b48d-41e0-8a95-6479ea9d8bdb',
    title: 'Global Finance and Economy on the Plate',
    author: 'P. Morgan',
    year: 2020,
    category: 'finance',
    price: 125.0,
    imageUrl: 'https://picsum.photos/seed/yellow10/400/300',
    description:
      'An insightful analysis of the global financial landscape, with a deep dive into the economy and the key players shaping the future.',
    location: { lat: 34.0522, lng: -118.2437 },
  },
]

/** --- Жижиг utility --- */
const nz = (v, fallback = null) =>
  v === undefined || v === null || Number.isNaN(v) ? fallback : v

function normalizeBook(b: any): YellowBookInput {
  const { location, ...rest } = b || {}
  const lat = location?.lat
  const lng = location?.lng

  return {
    id: String(rest.id),
    title: String(rest.title),
    author: String(rest.author),
    year: Number(rest.year),
    category: String(rest.category).toLowerCase(),
    price: Number(rest.price),
    imageUrl: rest.imageUrl ?? null,
    description: String(rest.description),
    lat: Number(nz(lat, 0)),
    lng: Number(nz(lng, 0)),
    createdAt: new Date(),
    updatedAt: new Date(),
  }
}

async function main() {
  const books = rawYellowBooks.map(normalizeBook)
  for (const b of books) {
    await prisma.yellowBook.upsert({
      where: { id: b.id },
      create: b,
      update: {
        title: b.title,
        author: b.author,
        year: b.year,
        category: b.category,
        price: b.price,
        imageUrl: b.imageUrl,
        description: b.description,
        lat: b.lat,
        lng: b.lng,
      },
    })
  }

  console.log(`Seed finished. Inserted/updated: ${books.length}`)
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })