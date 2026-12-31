// Makes a 600px copy (name-s.webp) of every product picture for phones and thumbnails.
// Run after adding or changing pictures: node scripts/small-images.mjs
import fs from 'node:fs'
import sharp from 'sharp'

const dir = 'public/images/products/'
const all = fs.readdirSync(dir)
for (const f of all) if (f.endsWith('-s.webp') && !all.includes(f.replace('-s.webp', '.webp'))) fs.unlinkSync(dir + f)
const jobs = all.filter((f) => f.endsWith('.webp') && !f.endsWith('-s.webp'))
const n = jobs.length
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let f; (f = jobs.pop()); ) await sharp(dir + f).resize(600).webp({ quality: 74 }).toFile(dir + f.replace('.webp', '-s.webp'))
}))
console.log(n, 'small copies made')
