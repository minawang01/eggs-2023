// Seeds the portfolio demo with fake profiles. Safe to run on every deploy:
// it only touches the fake accounts it creates.
const { PrismaClient } = require('@prisma/client')
const CryptoJS = require('crypto-js')

const prisma = new PrismaClient()

const DEMO_UNI = 'demo'
const DEMO_PASSWORD = 'scramble2023'

const profiles = [
  { uni: 'demo', first_name: 'Demo', last_name: 'User', school: 'CC', major: 'Computer Science', minor: 'Art History', bio: 'Just here to see how this works.', quote: 'Roar, lion, roar.', zodiac: 'Libra', instagram: '' },
  { uni: 'ak4021', first_name: 'Ava', last_name: 'Kim', school: 'CC', major: 'Economics', minor: 'Philosophy', bio: 'Will debate you about the best dining hall.', quote: 'See you at Hungarian.', zodiac: 'Leo' },
  { uni: 'bt2210', first_name: 'Ben', last_name: 'Torres', school: 'SEAS', major: 'Mechanical Engineering', minor: 'Music', bio: 'Built a robot that makes toast. Badly.', quote: 'It worked on my machine.', zodiac: 'Aries' },
  { uni: 'cn3307', first_name: 'Chloe', last_name: 'Nguyen', school: 'Barnard', major: 'Neuroscience', minor: 'Dance', bio: 'Butler 6th floor regular.', quote: 'Sleep is a social construct.', zodiac: 'Virgo' },
  { uni: 'dp1188', first_name: 'Dev', last_name: 'Patel', school: 'SEAS', major: 'Operations Research', minor: 'Economics', bio: 'Optimizing my route to Westside.', quote: 'Minimize regret.', zodiac: 'Capricorn' },
  { uni: 'eo2945', first_name: 'Emma', last_name: 'Okafor', school: 'CC', major: 'English', minor: 'Creative Writing', bio: 'Currently rereading the Lit Hum syllabus for fun.', quote: 'Sing, O muse.', zodiac: 'Pisces' },
  { uni: 'fl3612', first_name: 'Felix', last_name: 'Lund', school: 'GS', major: 'Political Science', minor: 'History', bio: 'Former line cook, current thesis writer.', quote: 'Yes, chef.', zodiac: 'Taurus' },
  { uni: 'gr2077', first_name: 'Grace', last_name: 'Rivera', school: 'Barnard', major: 'Urban Studies', minor: 'Architecture', bio: 'Ask me about subway maps.', quote: 'Stand clear of the closing doors.', zodiac: 'Gemini' },
  { uni: 'hs1450', first_name: 'Henry', last_name: 'Shah', school: 'CC', major: 'Physics', minor: 'Mathematics', bio: 'Low Steps sunset enthusiast.', quote: 'Everything is relative.', zodiac: 'Aquarius' },
  { uni: 'ib3390', first_name: 'Isla', last_name: 'Brooks', school: 'CC', major: 'Art History', minor: 'French', bio: 'Will drag you to the Met.', quote: 'Art is long, life is short.', zodiac: 'Cancer' },
  { uni: 'jw2768', first_name: 'Jonah', last_name: 'Wells', school: 'SEAS', major: 'Computer Science', minor: 'Psychology', bio: 'Debugging my life one commit at a time.', quote: 'git push --force', zodiac: 'Scorpio' },
  { uni: 'km1834', first_name: 'Kai', last_name: 'Morgan', school: 'GS', major: 'Film Studies', minor: 'Sociology', bio: 'Knows every movie theater below 110th.', quote: 'Roll credits.', zodiac: 'Sagittarius' },
  { uni: 'lz2519', first_name: 'Lena', last_name: 'Zhou', school: 'Barnard', major: 'Biology', minor: 'Statistics', bio: 'Plant parent of 14.', quote: 'Photosynthesize.', zodiac: 'Libra' },
]

// [matcher, matchee, send_anyways]
const scrambles = [
  ['demo', 'ak4021', false], ['ak4021', 'demo', false],
  ['demo', 'dp1188', false], ['dp1188', 'demo', false],
  ['demo', 'ib3390', false], ['ib3390', 'demo', false],
  ['demo', 'hs1450', false],
  ['km1834', 'demo', true],
  ['bt2210', 'cn3307', false], ['cn3307', 'bt2210', false],
]

async function main() {
  if (!process.env.ENCRYPTION_KEY) throw new Error('ENCRYPTION_KEY is not set')
  const unis = profiles.map(p => p.uni)

  // Reset demo state so every deploy starts clean.
  await prisma.matches.deleteMany({ where: { OR: [{ matcherUni: { in: unis } }, { matcheeUni: { in: unis } }] } })

  for (const p of profiles) {
    const photo = `${p.uni}.svg` // served from public/demo/ via S3_BUCKET_LINK=/demo/
    const password = CryptoJS.AES.encrypt(p.uni === DEMO_UNI ? DEMO_PASSWORD : CryptoJS.lib.WordArray.random(16).toString(), process.env.ENCRYPTION_KEY).toString()
    const data = { ...p, email: `${p.uni}@demo.invalid`, password, photo, status: 'active', instagram: p.instagram ?? '' }
    await prisma.user.upsert({ where: { uni: p.uni }, update: data, create: data })
  }

  for (const [matcherUni, matcheeUni, send_anyways] of scrambles) {
    await prisma.matches.create({ data: { matcherUni, matcheeUni, send_anyways } })
  }
  console.log(`Seeded ${profiles.length} demo profiles and ${scrambles.length} scrambles`)
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())

