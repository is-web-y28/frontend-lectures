import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { connection } from 'next/server'
import { notFound } from 'next/navigation'
import FavoriteButton from './favorite-button'

export function generateStaticParams() {
  return [{ slug: 'frontend-meetup' }, { slug: 'vue-meetup' }]
}

export default async function Page({ params }) {
  if (process.env.DEMO_EXPORT !== '1') await connection()
  const { slug } = await params
  const records = JSON.parse(await readFile(resolve('../data/events.json'), 'utf8'))
  if (!Object.hasOwn(records, slug)) notFound()
  const { title, room, description } = records[slug]
  return <article>
    <h1>{title}</h1><p>{description}</p><p>Аудитория {room}</p>
    <FavoriteButton key={slug} slug={slug} />
  </article>
}
